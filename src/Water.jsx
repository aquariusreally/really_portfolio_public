import { marineLife } from './MarineLife'
import { useEffect, useRef } from 'react'

const random = (lo, hi) => lo + Math.random() * (hi - lo)
const clamp = value => Math.max(0, Math.min(1, value))
const tau = 2 * Math.PI

// Cache the glassy rim and reflected highlights for each particle.
function bubbleSprite() {
  const sprite = document.createElement('canvas')
  sprite.width = sprite.height = 72
  const c = sprite.getContext('2d')
  c.translate(36, 36)
  const rim = c.createRadialGradient(0, 0, 12, 0, 0, 32)
  rim.addColorStop(0, '#004c8100')
  rim.addColorStop(.7, '#38c8ed26')
  rim.addColorStop(.95, '#9ef2ff99')
  rim.addColorStop(1, '#dbffffea')
  c.fillStyle = rim
  c.beginPath()
  c.arc(0, 0, 32, 0, tau)
  c.fill()
  c.lineCap = 'round'
  for (const [start, end, width] of [[3.65, 4.4, 5], [4.7, 4.8, 3], [.62, 1.6, 2]]) {
    c.beginPath()
    c.arc(0, 0, 26, start, end)
    c.lineWidth = width
    c.strokeStyle = '#edffff'
    c.stroke()
  }
  return sprite
}

function animate(canvas) {
  const c = canvas.getContext('2d')
  const surface = document.getElementById('surface')
  const illustrated = document.documentElement.dataset.iceberg === 'simple'
  // Trace the exposed ice in iceberg-simple.png's original coordinates.
  const ridge = new Path2D(
    'M585 580 L629 501 651 484 773 447 824 343 869 330 899 279 '+
    '988 217 1036 214 1106 166 1155 54 1220 116 1354 169 1483 152 1585 205 V580 Z'
  )
  const star = new Path2D('M0 -1 Q.05 -.08 .75 0 Q.05 .08 0 1 Q-.05 .08 -.75 0 Q-.05 -.08 0 -1Z')
  let ice, shine = 0, entered = 0, lit = false, spotX = 0, spotY = 0
  const sprite = bubbleSprite()
  let ascent = null
  const controls = new AbortController()
  const options = {signal:controls.signal, passive:true}
  // Listen through the page so the decorative canvas never captures links or gestures.
  const interaction = {pointer:null, school:[], paused:0, glow:0}
  function track(event) {
    if(!event.isPrimary) return
    interaction.pointer = {
      x:event.clientX, y:event.clientY,
      overControl:!!event.target.closest?.('a,button,header,.sections'),
      until:event.pointerType === 'mouse' ? Infinity : performance.now()/1000 + 1.25
    }
  }
  function clearPointer() { interaction.pointer = null }
  window.addEventListener('pointermove',track,options)
  window.addEventListener('pointerdown',track,options)
  window.addEventListener('pointercancel',clearPointer,options)
  window.addEventListener('blur',clearPointer,options)
  document.addEventListener('pointerleave',event=>{
    if(event.pointerType === 'mouse') clearPointer()
  },options)
  function cancelAscent() {
    if (!ascent) return
    ascent = null
    canvas.style.removeProperty('z-index')
  }
  function swimUp(event) {
    if(!event.target.closest('footer a[href="#surface"], .sections a[href="#surface"]')) return
    if(event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || scrollY < waterY) return
    event.preventDefault()
    ascent = {from:scrollY, started:performance.now(), splash:null, arrived:false}
    canvas.style.zIndex = '2'
    rush = 0
    flash = -10
  }
  document.addEventListener('click', swimUp, {signal:controls.signal})
  for(const name of ['wheel','touchstart','pointerdown','keydown','popstate']) {
    window.addEventListener(name, cancelAscent, options)
  }
  const bubbles = []
  let w, h, waterY, motes, glints
  let lastY = scrollY, lastTime = 0, flash = -10, frame
  let distance = 0, nextBubble = 0, rush = 0, travel = 0
  const spray = Array.from({length: 230}, () => ({
    u: Math.random(), v: Math.random(), z: random(.25, 1), phase: random(0, tau)
  }))

  function resize() {
    // The fixed canvas excludes the browser scrollbar, unlike innerWidth.
    w = canvas.clientWidth
    h = canvas.clientHeight
    const scale = Math.min(devicePixelRatio, 1.5)
    canvas.width = Math.round(w * scale)
    canvas.height = Math.round(h * scale)
    c.setTransform(canvas.width/w, 0, 0, canvas.height/h, 0, 0)
    // Match the waterline in each responsive crop of the iceberg.
    const portrait = matchMedia('(max-width:760px),(max-aspect-ratio:4/5)').matches
    if(illustrated) {
      const boxH = surface.offsetHeight*(portrait ? .77 : 1.12)
      const imageH = boxH*.98 - (portrait ? 0 : 48)
      const imageW = portrait ? imageH*1585/992 : surface.offsetWidth
      ice = {
        x:(surface.offsetWidth-imageW)*.74, y:portrait ? 0 : (boxH-imageH)*.532,
        sx:imageW/1585, sy:imageH/992, offset:portrait ? surface.offsetHeight*.29 : 0,
        ox:surface.offsetWidth*.65, oy:boxH*(portrait ? .627 : .626)
      }
    }
    waterY = surface.offsetHeight * (portrait ? .773 : .701)
    surface.style.removeProperty('--zoom')
    surface.style.setProperty('--horizon', portrait ? '62.7%' : '62.6%')
    motes = Array.from({length: Math.min(450, w / 3)}, () =>
      [random(0,w), random(0,h), random(.3,1.7), random(0,tau)])
    glints = Array.from({length: Math.ceil(w / 4)}, () =>
      [random(0,w), random(-.053, .001) * surface.offsetHeight, random(2,22), random(0,tau)])
    bubbles.length = 0
  }

  function shineOnIce(t,dt,y,lift,zoom) {
    const p = interaction.pointer
    if(!ice || y>waterY || ascent) {
      lit=false
      shine=0
      return
    }
    if(!p && !shine) return
    // Match the hero's zoom and crop before hit testing or painting.
    const x0=ice.ox*(1-zoom)+ice.x*zoom
    const y0=ice.offset-y-lift+ice.oy*(1-zoom)+ice.y*zoom
    const sx=ice.sx*zoom, sy=ice.sy*zoom
    c.save()
    c.translate(x0,y0)
    c.scale(sx,sy)
    const hit=p && !p.overControl && c.isPointInPath(ridge,p.x*c.canvas.width/w,p.y*c.canvas.height/h)
    if(hit) {
      if(!lit) entered=t
      spotX=(p.x-x0)/sx
      spotY=(p.y-y0)/sy
    }
    lit=!!hit
    shine+=((hit?1:0)-shine)*(1-Math.exp(-dt*(hit?12:5)))
    if(shine<.005) {shine=0;c.restore();return}
    c.clip(ridge)
    c.globalCompositeOperation='screen'
    c.globalAlpha=shine
    const light=c.createRadialGradient(spotX,spotY,0,spotX,spotY,280)
    light.addColorStop(0,'#ecffff9c')
    light.addColorStop(.46,'#89efff4a')
    light.addColorStop(1,'#6edfff00')
    c.fillStyle=light
    c.fillRect(580,50,1010,535)
    const age=t-entered
    const x=spotX-420+850*(age%2.5)
    const band=c.createLinearGradient(x-100,spotY-50,x+100,spotY+50)
    band.addColorStop(0,'#ffffff00')
    band.addColorStop(.5,'#ffffff60')
    band.addColorStop(1,'#ffffff00')
    c.fillStyle=band
    c.fillRect(580,50,1010,535)
    c.globalCompositeOperation='source-over'
    c.fillStyle='#fff'
    c.shadowColor='#148ddf'
    c.shadowBlur=5
    for(let i=0;i<4;i++) {
      const phase=i*2.4
      const r=2+13*(.5+.5*Math.sin(4*age+phase))**3
      c.save()
      c.translate(spotX+Math.cos(phase)*(42+16*i),spotY+Math.sin(phase)*(42+12*i))
      c.scale(r,r)
      c.fill(star)
      c.restore()
    }
    c.restore()
  }

  // Perspective rows of ripples recede toward the underside of the surface.
  function wavefront(top, time, strength, plunge) {
    if (strength < .01) return
    c.save()
    c.globalCompositeOperation = 'lighter'
    c.lineCap = 'round'
    const origin = Math.max(-28, top)
    const span = Math.min(h * .45, 60 + plunge * h * .4)
    for (let row = 0; row < 30; row++) {
      const z = ((row / 30 + time * .09 + travel * .00032) % 1)
      const y = origin + span * z * z
      const size = 1 + z * 6
      c.lineWidth = .7 + z * 2
      c.strokeStyle = '#9affff'
      for (let x = -20; x < w; x += 32) {
        const phase = x * .017 + row * 4 + time * 1.6
        c.globalAlpha = strength * (.1 + .25 * Math.sin(phase) ** 4) * (1-z) ** 1.4
        c.beginPath()
        for (let j = 0; j <= 32; j += 4) {
          const p = (x+j) / (15 + z*40)
          const wave = Math.sin(p + time*2 + row) + .55*Math.cos(2.6*p - time*3 + row)
          c.lineTo(x+j, y + size*wave)
        }
        c.stroke()
      }
    }
    c.restore()
  }

  function drawSurge(time, strength, contentTop) {
    if (strength < .01) return
    c.save()
    for (const {u,v,z,phase} of spray) {
      // Near bubbles sweep past faster and spread to the edges of the lens.
      const progress = (v + (travel/h + time*.24) * (.42 + 1.6*z)) % 1
      const x = w*(.5 + (u-.5)*(1 + .5*z*progress)) + 17*Math.sin(phase+time*3)
      const y = (1-progress)*h
      const r = (.9 + z**5 * Math.min(24,w*.036))*(1+progress*.4)
      const fade = 1 - .72 * clamp((y-contentTop+80)/160)
      c.globalAlpha = fade * strength * (.36 + .55*z) * Math.min(1, (1-progress)*9)
      if (z > .47) {
        c.drawImage(sprite,x-r,y-r,2*r,2*r)
      } else {
        c.fillStyle = '#c3ffff'
        c.fillRect(x,y,1 + z,2 + rush*24*z)
      }
    }
    c.restore()
  }

  function stream(x, y, count) {
    for (let i = 0; i < count && bubbles.length < 100; i++) {
      const r = 1.6 + Math.random() ** 2 * (w < 600 ? 8 : 14)
      bubbles.push({x:x + random(-24,24), y:y + random(-45,90), r,
        phase:random(0,tau), speed:random(38,78) + r * 5})
    }
  }

  function swimFrame(ms) {
    if(!ascent || ascent.arrived) return
    const p = clamp((ms-ascent.started)/1550)
    const y = ascent.from * (.5+.5*Math.cos(Math.PI*p))
    window.scrollTo({top:y,behavior:'instant'})
    if(y <= waterY*.28 && ascent.splash === null) ascent.splash = ms
    if(p === 1) {
      ascent.arrived = true
      if(location.hash !== '#surface') history.pushState(null,'','#surface')
      surface.querySelector('.logo').focus({preventScroll:true})
    }
  }

  function drawAscent(ms,top,y) {
    const age = ascent.splash === null ? -1 : (ms-ascent.splash)/1000
    if(age > 1.35) {
      cancelAscent()
      return
    }
    const up = (ascent.from-y)/h
    const force = clamp((ms-ascent.started)/170)*clamp(1-age*3)
    c.save()
    if(force>0) {
      // In the rising swimmer's frame of reference, nearby bubbles fall past.
      c.save()
      c.beginPath()
      c.rect(0,Math.max(0,top),w,h)
      c.clip()
      for(const {u,v,z,phase} of spray) {
        const p = (v+up*(.35+.98*z))%1
        const x = w*(.5+(u-.5)*(.76+.63*p)) + 12*Math.sin(phase+up)
        const py = p*(h+80)-40
        const r = 1.5+z**4*Math.min(w*.045,23)*(.65+p)
        c.globalAlpha = force*(.3+.6*z)
        if(z>.45) c.drawImage(sprite,x-r,py-r*1.25,2*r,2.5*r)
        else {
          c.fillStyle = '#a5faff'
          c.fillRect(x,py,1.4,8+force*z*92)
        }
      }
      c.restore()
    }
    if(age>=0) {
      // Light breaks across the wave crest, followed by two fans of spray.
      const foam = clamp(1-age/1.16)
      const light = c.createLinearGradient(0,top-h*.27,0,top+h*.25)
      light.addColorStop(0,'#cfffff00')
      light.addColorStop(.5,'#eaffff')
      light.addColorStop(1,'#57eaff00')
      c.fillStyle = light
      c.globalAlpha = foam**3
      c.fillRect(0,top-h*.27,w,h*.52)
      for(const {u,v,z,phase} of spray) {
        const a = age-.12*v
        if(a<0) continue
        const side = u<.5?-1:1
        const origin = w*(.5+side*(.09+.24*v))
        const vx = side*w*(.03+.26*Math.abs(u-.5)*2)
        const vy = h*(.27+z*1.08)
        const x = origin+vx*a
        const py = top-vy*a+h*1.32*a*a
        if(py>top+15) continue
        const r = (.7+v**3*Math.min(w*.014,6))*foam
        c.globalAlpha = foam*(.54+.46*z)
        c.fillStyle = '#e6ffff'
        c.beginPath()
        c.ellipse(x,py,r,r*(1+Math.abs(2.64*a-vy/h)),side*.3*Math.cos(phase),0,tau)
        c.fill()
        if(v>.69 && a<.34) {
          c.strokeStyle = '#c1f6ffaa'
          c.lineWidth = r*.9
          c.beginPath()
          c.moveTo(x,py)
          c.lineTo(x-vx*.045,py+(vy-2.64*h*a)*.045)
          c.stroke()
        }
      }
      for(let i=0;i<5;i++) {
        const p = (age-i*.068)/1.03
        if(p<=0 || p>=1) continue
        c.globalAlpha = (1-p)*.82
        c.lineWidth = 3*(1-p)
        c.strokeStyle = '#d5ffff'
        c.beginPath()
        c.ellipse(w*.5,top+6,w*(.05+.61*p),h*.082*p,0,0,tau)
        c.stroke()
      }
    }
    c.restore()
  }

  function draw(ms) {
    frame = requestAnimationFrame(draw)
    swimFrame(ms)
    if (!ascent && ms - lastTime < 30) return
    const dt = Math.min(.08, (ms - lastTime) / 1000)
    lastTime = ms
    const t = ms / 1000
    const y = Math.max(0, scrollY)
    const delta = y - lastY
    const descent = clamp(y / waterY)
    const dive = descent * descent * (3 - 2 * descent)
    const lift = dive * h * .13
    const top = waterY - y - lift
    if (y !== lastY || !surface.style.getPropertyValue("--zoom")) {
      surface.style.setProperty('--lift', -lift+'px')
      surface.style.setProperty('--zoom', 1 + dive*.48)
    }
    rush = Math.max(rush * Math.exp(-dt*2.6), clamp(delta/(dt*h*.85)))
    travel += Math.min(h*.14, Math.max(0,delta)) + dt*h*rush*.4
    const depth = clamp(y / (document.documentElement.scrollHeight - h || 1))
    const light = (1 - depth) ** 2
    // A single soft pulse when the camera passes through the surface.
    if (descent >= .32 && lastY < waterY*.32 && t - flash > 3) {
      flash = t
      for (const x of [.08, .32, .74, .94]) stream(w * x, h * random(.65,.94), 10)
    }
    lastY = y
    distance += Math.max(0, delta)
    if (distance > 95 || t > nextBubble) {
      const side = Math.random() < .5 ? .07 : .93
      stream(w * (distance > 95 ? side : random(.04,.96)), h, distance > 95 ? 6 : 3)
      distance = 0
      nextBubble = t + random(.75,1.6)
    }

    c.clearRect(0,0,w,h)
    if(ascent || interaction.pointer?.until < t) clearPointer()
    shineOnIce(t,dt,y,lift,1+dive*.48)
    c.save()
    if (top > 0) {
      c.fillStyle = '#ecffff'
      for (const [x, offset, len, phase] of glints) {
        c.globalAlpha = .85 * Math.max(0, Math.sin(3*t + phase + x/50)) ** 5
        c.fillRect(x + 8*Math.sin(t+phase), top+offset+1.8*Math.cos(2*t+phase), len, 1.6)
      }
    }
    const start = Math.max(0,top)
    c.beginPath()
    c.rect(0,start,w,h-start)
    c.clip()
    c.globalCompositeOperation = 'lighter'

    const age = t - flash
    const pulse = age < 1.6 ? Math.sin(Math.PI * (age/1.6) ** .62) ** 2 : 0
    const crossing = clamp((h*1.2-y)/(h*.6)) * clamp(descent*6)
    const surge = Math.max(crossing*rush, clamp(1-age/2.4))
    wavefront(top, t, Math.max(crossing*.83, surge), dive)
    const glow = c.createRadialGradient(w*.34,start,0,w*.34,start,Math.max(w*.75,h*.85))
    glow.addColorStop(0,'#96faff')
    glow.addColorStop(.35,'#31cce9aa')
    glow.addColorStop(1,'#007db000')
    c.globalAlpha = .17*light + .47*pulse
    c.fillStyle = glow
    c.fillRect(0,start,w,h-start)

    // Refracted shafts fan out from the shifting surface and attenuate at depth.
    if (light > .01) {
      const ray = c.createLinearGradient(0,start,0,start+h*.9)
      ray.addColorStop(0,'#a9ffff')
      ray.addColorStop(1,'#48dfff00')
      c.fillStyle = ray
      for (let i=0; i<42; i++) {
        const x = w * (.29 + .27*Math.sin(i*2.2) + .026*Math.sin(t*.52+i))
        const dx = (x-w*.34)*(1.5 + surge*1.8) + h*.08*Math.sin(.34*t+i*.2)
        const size = (w*.016+6)*(1.3+Math.sin(i))
        c.globalAlpha = (.025+.022*Math.sin(t*1.3+i)) * (light + pulse)
        c.beginPath()
        c.moveTo(x,start)
        c.lineTo(x+size,start)
        c.lineTo(x+dx+size*3,start+h*.9)
        c.lineTo(x+dx,start+h*.9)
        c.fill()
      }
    }

    c.fillStyle = '#80efff'
    for (const [x,base,r,phase] of motes) {
      const py = ((base - (t*8 + y*.33)*r) % h + h) % h
      c.globalAlpha = (.36+.31*Math.sin(t*1.4+phase)) * clamp((py-start)/60)
      c.beginPath()
      c.arc(x+12*Math.sin(t*.4+phase),py,r,0,tau)
      c.fill()
    }
    c.globalCompositeOperation = 'source-over'
    marineLife(c,w,h,t,depth,interaction,dt)
    drawSurge(t, surge, surface.offsetHeight-y)
    for (let i=bubbles.length-1; i>=0; i--) {
      const b = bubbles[i]
      b.y -= dt*b.speed + (ascent ? delta : Math.max(0,delta))*.34
      if(b.y > h+100) {
        bubbles.splice(i,1)
        continue
      }
      if (b.y < start-b.r) {
        bubbles.splice(i,1)
        continue
      }
      const x = b.x + 14*Math.sin(t*1.6+b.phase) + 5*Math.cos(t*3+b.phase)
      const r = b.r * (1+.055*Math.sin(t*4+b.phase))
      c.globalAlpha = clamp((b.y-start)/42) * (.38+.34*light)
      c.drawImage(sprite,x-r,b.y-b.r,2*r,2*b.r)
    }
    c.restore()
    if(ascent) drawAscent(ms,top,y)
  }

  resize()
  window.addEventListener('resize', resize)
  frame = requestAnimationFrame(draw)
  return () => {
    cancelAnimationFrame(frame)
    controls.abort()
    cancelAscent()
    surface.style.removeProperty('--zoom')
    surface.style.removeProperty('--lift')
    window.removeEventListener('resize', resize)
    c.clearRect(0,0,w,h)
  }
}

export default function Water() {
  const ref = useRef(null)
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let stop
    function sync() {
      stop?.()
      stop = !reduced.matches && !document.hidden ? animate(ref.current) : undefined
    }
    sync()
    reduced.addEventListener('change',sync)
    document.addEventListener('visibilitychange',sync)
    return () => {
      stop?.()
      reduced.removeEventListener('change',sync)
      document.removeEventListener('visibilitychange',sync)
    }
  }, [])
  return <canvas ref={ref} className="water" aria-hidden="true"/>
}



