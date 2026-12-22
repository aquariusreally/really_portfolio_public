const tau = Math.PI*2
const clamp = n => Math.min(1, Math.max(0,n))

function halo(c,x,y,r,color) {
  const light = c.createRadialGradient(x,y,0,x,y,r)
  light.addColorStop(0,color)
  light.addColorStop(1,'transparent')
  c.fillStyle = light
  c.fillRect(x-r,y-r,2*r,2*r)
}

function dot(c,x,y,r,color) {
  c.fillStyle = color
  c.beginPath()
  c.arc(x,y,r,0,tau)
  c.fill()
}

// Cache the detailed reef at display resolution. A fixed seed keeps the
// contours and branch patterns consistent when the viewport changes.
function reef(w,height,dpr) {
  function layer(width,height) {
    const canvas = document.createElement('canvas')
    canvas.width = Math.ceil(width*dpr)
    canvas.height = Math.ceil(height*dpr)
    const ctx = canvas.getContext('2d')
    ctx.scale(dpr,dpr)
    return ctx
  }
  const rocks = Array.from({length:3},()=>{
    const ctx = layer(w,height)
    ctx.translate(0,height)
    return ctx
  })
  let c = rocks[0]
  const unit = height/320
  let seed = 8173
  const rand = () => (seed = seed*16807 % 2147483647)/2147483647
  const fans = [], tubes = []
  function plant(group,x,y,r,hue) {
    c = layer(2*r,2*r)
    c.translate(r-x,1.5*r-y)
    const item = {image:c.canvas,x,y,r,hue,tips:[],power:0,side:1,burst:-10}
    group.push(item)
    return item
  }

  function rock(x,y,r,rise,shade) {
    const points = []
    for(let i=0;i<=10;i++) {
      const a = Math.PI*i/10
      points.push([x-Math.cos(a)*r*(.86+rand()*.17),y-Math.sin(a)*rise*(.78+rand()*.28)])
    }
    const paint = c.createLinearGradient(x,y-rise,x,y)
    paint.addColorStop(0,'hsl(198,52%,'+shade+'%)')
    paint.addColorStop(.36,'hsl(212,56%,'+shade*.48+'%)')
    paint.addColorStop(1,'#010410')
    c.fillStyle = paint
    c.beginPath()
    for(const p of points) c.lineTo(...p)
    c.lineTo(x+r,y+rise)
    c.lineTo(x-r,y+rise)
    c.fill()
    for(let i=1;i<points.length;i++) {
      c.fillStyle = rand()>.45?'#00041652':'#50bcea12'
      c.beginPath()
      c.moveTo(...points[i-1])
      c.lineTo(...points[i])
      c.lineTo(x+(rand()-.5)*r,y-rise*rand()*.39)
      c.fill()
    }
  }

  function fan(x,y,length,hue) {
    const item = plant(fans,x,y,length*4,hue)
    halo(c,x,y-length*1.9,length*3.4,'hsla('+hue+',100%,53%,.32)')
    c.lineCap = 'round'
    function branch(px,py,angle,len,n) {
      const dx = px+Math.sin(angle)*len
      const dy = py-Math.cos(angle)*len
      c.strokeStyle = 'hsl('+hue+',91%,'+(84-n*9)+'%)'
      c.lineWidth = Math.max(.75,unit*n*n*.28)
      c.beginPath()
      c.moveTo(px,py)
      c.quadraticCurveTo(px+Math.sin(angle+.35)*len*.55,py-Math.cos(angle)*len*.55,dx,dy)
      c.stroke()
      if(n>1) {
        branch(dx,dy,angle*.76-.22-rand()*.66,len*(.62+rand()*.3),n-1)
        branch(dx,dy,angle*.76+.22+rand()*.66,len*(.62+rand()*.3),n-1)
      } else {
        dot(c,dx,dy,unit*1.8,'#eaffff')
        if(rand()<.21) item.tips.push([dx-x,dy-y])
      }
    }
    for(const a of [-.95,-.45,.06,.63,1.05]) branch(x,y,a,length*(.6+rand()*.5),5)
  }

  const coast = x => unit*(58+62*Math.pow(Math.abs(x/w-.5)*2,3)+10*Math.sin(x*.026))
  for(let x=0;x<w+100;x+=65*unit) rock(x,0,130*unit,coast(x)*1.32,14)
  for(const [u,len,hue] of [[.03,39,188],[.14,22,288],[.32,17,174],[.62,16,260],[.81,28,327],[.95,46,182]]) {
    fan(w*u,-coast(w*u)*.78,len*unit,hue)
  }
  c = rocks[1]
  for(let x=0;x<w+90;x+=unit*(32+rand()*52)) rock(x,0,unit*(65+rand()*63),coast(x),21+rand()*11)
  for(let x=0;x<w;x+=unit*(62+rand()*145)) {
    const y = -unit*(14+rand()*15)
    const hue = rand()>.5?187:279
    const item = plant(tubes,x+25*unit,y,48*unit,hue)
    for(let i=0;i<8;i++) {
      const px = x+unit*rand()*50
      const py = y-unit*(12+rand()*34)
      const r = (2+rand()*5)*unit
      item.tips.push([px-item.x,py-y])
      c.strokeStyle = 'hsl('+hue+',68%,34%)'
      c.lineWidth = r*1.75
      c.beginPath()
      c.moveTo(x+25*unit,y)
      c.lineTo(px,py)
      c.stroke()
      halo(c,px,py,r*3,'hsla('+hue+',100%,55%,.66)')
      dot(c,px,py,r,'#9cffff')
      dot(c,px,py,r*.69,'#102b49')
    }
  }
  c = rocks[2]
  for(let x=0;x<w+30;x+=unit*19) rock(x,0,unit*(23+rand()*29),unit*(14+rand()*26),10+rand()*12)
  return {rocks,fans,tubes,w,height,dpr}
}

function drawPlants(c,group,top,p,t,dt) {
  for(const item of group) {
    const {image,x,y,r,hue,tips} = item
    const hovered = p && Math.hypot((p.x-x)/(.82*r+10),(p.y-top-y+.45*r)/(.55*r+12))<1
    if(hovered && !item.hovered) {
      item.side = p.x>x ? -1 : 1
      if(t-item.burst>.65) item.burst=t
    }
    item.hovered = hovered
    item.power += ((hovered?1:0)-item.power)*(1-Math.exp(-dt*(hovered?7:3)))
    const bend = item.side*item.power*(.29+.12*Math.sin(t*5+x))
    c.save()
    c.translate(x,top+y)
    c.save()
    // Keep the base fixed to its rock as the branches bend in the current.
    c.transform(1,0,-bend,1-.1*item.power,0,0)
    c.drawImage(image,-r,-1.5*r,2*r,2*r)
    c.globalCompositeOperation = 'lighter'
    if(item.power>.01) {
      c.globalAlpha = item.power*.62
      c.drawImage(image,-r,-1.5*r,2*r,2*r)
      halo(c,0,-r*.55,r,'hsla('+hue+',100%,60%,.7)')
    }
    c.globalAlpha = 1
    tips.forEach(([tx,ty],i)=>{
      const pulse = .5+.5*Math.sin(t*2+i)
      halo(c,tx,ty,(6+pulse*10+item.power*10)*cache.height/320,
        'hsla('+hue+',100%,64%,'+(.23+.5*pulse)+')')
    })
    c.restore()
    for(let i=0;i<7;i++) {
      const age = t-item.burst-i*.083
      if(age<0 || age>1.65) continue
      const [tx,ty] = tips[i%tips.length] || [0,-r*.6]
      const bx = tx+10*Math.sin(age*4+i)+item.side*age*13
      const by = ty-age*(58+i*7)
      const radius = 2+i%4
      c.globalAlpha = clamp(age*9)*clamp((1.65-age)*1.4)
      c.strokeStyle = '#96efffd9'
      c.lineWidth = 1
      c.beginPath()
      c.arc(bx,by,radius,0,tau)
      c.stroke()
      dot(c,bx-radius*.4,by-radius*.4,radius*.24,'#efffff')
    }
    c.restore()
  }
}

function angler(c,x,y,s,time,turn,glow) {
  c.save()
  c.translate(x,y)
  c.scale(s*turn,s)
  c.rotate(.06*Math.sin(time*2))
  const beat = Math.sin(time*4)
  function shape(path,fill,stroke='#498899') {
    const p = new Path2D(path)
    c.fillStyle = fill
    c.fill(p)
    c.strokeStyle = stroke
    c.lineWidth = 1.2
    c.stroke(p)
  }
  halo(c,0,-4,106,'#1a8cab44')
  c.save()
  c.translate(-49,1)
  c.scale(.9+.16*beat,1)
  c.rotate(beat*.24)
  shape('M5 -6 Q-18 -6 -44 -27 Q-52 -4 -43 22 Q-19 5 5 7Z','#0b2a3b')
  c.restore()
  shape('M-53 -8 L-47 -26 L-39 -22 L-32 -34 L-22 -29 L-15 -39 L-3 -29Z','#0c4052')
  const skin = c.createLinearGradient(0,-37,0,38)
  skin.addColorStop(0,'#438698')
  skin.addColorStop(.25,'#11384e')
  skin.addColorStop(.78,'#041022')
  skin.addColorStop(1,'#284558')
  shape('M-60 -6 C-34 -14 -8 -51 27 -31 Q45 -23 48 -5 L28 8 L57 18 Q34 48 -6 32 C-29 27 -39 6 -60 7Z',skin)
  shape('M49 -6 Q27 -5 9 12 Q28 25 57 18 L29 8Z','#00030b','#6babac')
  for(let i=0;i<7;i++) {
    const px = 18+i*4.7
    const py = 6-i*1.95
    const len = i%2?6:10
    shape('M'+px+' '+py+' l3 -1 -4 '+len+'Z','#b2efeb','transparent')
    shape('M'+(px+1)+' '+(15+i*.57)+' l3 0 -5 -'+len+'Z','#bcf7ec','transparent')
  }
  c.save()
  c.rotate(.21*beat)
  shape('M-4 3 Q-26 3 -32 24 Q-9 25 -4 3Z','#134052')
  c.restore()
  dot(c,28,-16,7,'#02091a')
  dot(c,29,-16,4,'#acffec')
  dot(c,30,-16,2.5,'#00131f')
  const lx=64+4*Math.sin(time*2), ly=-43+6*Math.cos(time*1.8)
  c.beginPath()
  c.moveTo(6,-35)
  c.bezierCurveTo(9,-80,61,-90,lx,ly)
  c.strokeStyle='#86d9ce'
  c.lineWidth=2
  c.stroke()
  halo(c,lx,ly,54+9*beat+glow*62,glow>.5?'#4dffcfbf':'#4dffcf85')
  halo(c,lx,ly,17+glow*21,'#72ffef')
  dot(c,lx,ly,5.6+glow*4,'#edfff7')
  c.restore()
}

let cache
export function seabed(c,w,h,t,depth,interaction,dt) {
  if(depth<.88) return
  const height = Math.min(h*.37,360,w*.54)
  const dpr = c.getTransform().a
  if(!cache || cache.w!==w || cache.height!==height || cache.dpr!==dpr) cache=reef(w,height,dpr)
  const arrival = clamp((depth-.88)/.12)
  const y = h-height + height*(1-arrival)
  c.save()
  c.globalAlpha = clamp(arrival*4)
  const swim = t-interaction.paused
  const phase = swim*.39
  const x = w*(.5+.23*Math.sin(phase))
  const turn = Math.tanh(5*Math.cos(phase))
  const scale = Math.min(1.35,height/245,w/470)
  const py = y+height*(.36+.064*Math.sin(swim*1.27))
  const p = interaction.pointer
  const near = p && Math.hypot((p.x-x)/(90*scale+12),(p.y-py+14*scale)/(60*scale+12))<1
  if(near) interaction.paused += dt
  interaction.glow += ((near ? 1 : 0)-interaction.glow)*(1-Math.exp(-dt*8))
  angler(c,x,py,scale,t,turn,interaction.glow)
  c.drawImage(cache.rocks[0].canvas,0,y,w,height)
  drawPlants(c,cache.fans,y+height,p,t,dt)
  c.drawImage(cache.rocks[1].canvas,0,y,w,height)
  drawPlants(c,cache.tubes,y+height,p,t,dt)
  c.drawImage(cache.rocks[2].canvas,0,y,w,height)
  c.restore()
}
