import { seabed } from './Seabed'

const tau = Math.PI * 2
const clamp = n => Math.max(0, Math.min(1, n))
const smooth = n => clamp(n) ** 2 * (3 - 2 * clamp(n))

// A shoal shares a current, but each fish has its own tail beat.
const body = new Path2D('M-32 0 Q-22 -3 -9 -10 L-14 -15 Q-3 -15 7 -10 Q24 -9 34 1 Q22 11 4 10 L-7 15 L-5 9 Q-19 6 -32 0')
const fin = new Path2D('M10 1 Q1 10 -8 6 L3 1Z')
function fish(c, x, y, size, direction, phase, alpha, tilt) {
  c.save()
  c.translate(x, y)
  c.scale(direction*size, size)
  c.rotate(tilt + .08*Math.cos(phase*.18) + .035*Math.sin(phase))
  c.globalAlpha = alpha
  c.fillStyle = '#00192c'
  const beat = Math.sin(phase)
  c.beginPath()
  c.moveTo(-26, -1)
  c.lineTo(-46 + 6*beat*beat, -13+3*beat)
  c.quadraticCurveTo(-38, beat*6, -46+6*beat*beat, 13+3*beat)
  c.lineTo(-26, 1)
  c.fill()
  const scales = c.createLinearGradient(0,-11,0,11)
  scales.addColorStop(0,'#73cad6')
  scales.addColorStop(.16,'#002138')
  scales.addColorStop(.57,'#002339')
  scales.addColorStop(1,'#50a2b9')
  c.fillStyle = scales
  c.fill(body)
  c.fillStyle = '#001426'
  c.fill(fin)
  c.fillStyle = '#93e4eb'
  c.beginPath()
  c.arc(23,-1,1.4,0,tau)
  c.fill()
  c.restore()
}

function school(c,w,h,t,depth,index,opacity,interaction) {
  const direction = index%2 ? -1 : 1
  const unit = Math.min(1.25,w/940+.2) * [1,.62,.85,.5][index]
  const span = w+360*unit
  const progress = (t*(.048+.007*index) + index*.253 + .17) % 1
  const head = -48*unit + progress*span
  const level = ((1.4 + index*.35 - depth*2.5) % 1.4 + 1.4) % 1.4 - .2
  for(let i=0;i<13;i++) {
    const offset = i*21 + 29*Math.sin(i*11)
    const px = head - offset*unit
    const py = h*level + unit*((32+6*i)*Math.sin(i*17) + 19*Math.sin(t*1.1-offset*.012) + 6*Math.cos(t*2+i))
    if(px < -80 || px > w+80 || py < -40 || py > h+40) continue
    const x = direction>0 ? px : w-px
    const id = index*13+i
    const pointer = interaction.pointer
    let dart = interaction.school[id]
    if(pointer && (!dart || t-dart.start>1.3) &&
      Math.hypot(x-pointer.x,(py-pointer.y)*1.45)<28+unit*35) {
      const side = py===pointer.y ? (i%2 ? -1 : 1) : Math.sign(py-pointer.y)
      dart = interaction.school[id] = {start:t, side}
    }
    // Burst forward and away from the pointer, then ease back into formation.
    const age = dart ? t-dart.start : 2
    const burst = smooth(age/.19)*(1-smooth((age-.19)/.98))
    const vertical = burst*(dart?.side || 0)
    const size = unit*(.7+.23*Math.sin(i*13))
    fish(c,x+direction*burst*unit*58,py+vertical*(35+32*unit),size,direction,
      t*8+i*5+tau*smooth(age/.4),opacity*(.72+.18*Math.cos(i)),
      vertical*(.68-smooth((age-.14)/.34)))
  }
}

// Bell coordinates are relative to a 100-unit diameter. A contraction travels
// down the oral arms and fine tentacles with a delay.
function jelly(c,x,y,size,phase,hue,alpha,shine,tilt) {
  c.save()
  c.translate(x,y)
  c.rotate(tilt)
  c.scale(size,size)
  c.globalAlpha = clamp(alpha*(1+.65*shine))
  c.globalCompositeOperation = 'lighter'
  const tint = (light,a) => 'hsla('+hue+',95%,'+light+'%,'+a+')'
  const pump = (.5+.5*Math.sin(phase))**2
  const width = 1-.16*pump
  const glow = c.createRadialGradient(0,-10,2,0,0,108+65*shine)
  glow.addColorStop(0,tint(58+16*shine,.33+.52*shine))
  glow.addColorStop(.48,tint(48,.11+.34*shine))
  glow.addColorStop(1,tint(42,0))
  c.fillStyle = glow
  c.fillRect(-175,-185,350,360)
  c.lineCap = 'round'
  for(let j=0;j<17;j++) {
    const arm = j%4===2
    const root = (j-8)*(arm?2.8:5.4)
    const length = (arm?82:137) + Math.cos(j*5)*33
    c.beginPath()
    for(let k=0;k<=32;k++) {
      const f = k/32
      const wave = Math.sin(phase-f*6+j)*12 + 14*Math.sin(phase*.54-f*3)
      const px = root*(width-.32*f) + wave*f + (arm?3:1)*Math.sin(f*31+j-phase)
      c.lineTo(px, f*length-3)
    }
    c.lineWidth = arm?5.5:1.15
    c.strokeStyle = tint(72,arm ? .15 : .58)
    c.stroke()
    if(arm) {
      c.lineWidth = 1.3
      c.strokeStyle = tint(85,.51)
      c.stroke()
    }
  }
  c.scale(width,1+.14*pump)
  const dome = c.createRadialGradient(-10,-9,7,0,-3,54)
  dome.addColorStop(0,tint(73,.12))
  dome.addColorStop(.68,tint(54,.36))
  dome.addColorStop(.9,tint(78,.76))
  dome.addColorStop(1,tint(54,.39))
  c.beginPath()
  c.moveTo(-50,0)
  c.bezierCurveTo(-50,-64,50,-64,50,0)
  for(let i=0;i<10;i++) c.quadraticCurveTo(45-i*10,8,40-i*10,0)
  c.fillStyle = dome
  c.fill()
  c.lineWidth = 1.5
  c.strokeStyle = tint(83,.92)
  c.stroke()
  for(let i=-4;i<=4;i++) {
    c.beginPath()
    c.moveTo(0,-47)
    c.quadraticCurveTo(i*11,-37,i*10,0)
    c.strokeStyle = tint(78,.37)
    c.lineWidth = .9
    c.stroke()
  }
  for(let j=0;j<36;j++) {
    const angle = j*2.4
    const r = 43*Math.sqrt(j/36)
    c.beginPath()
    c.arc(r*Math.cos(angle),-6-Math.abs(r*Math.sin(angle))*.88, .55+j%3*.36,0,tau)
    c.fillStyle = tint(88,.67)
    c.fill()
  }
  c.restore()
}

function jellyReaction(interaction,i,x,y,scale,t,w) {
  const reactions = interaction.jellies ??= []
  let reaction = reactions[i]
  const p = interaction.pointer
  if(p && (!reaction || t-reaction.start>5)) {
    const dx = x-p.x
    const dy = y-20*scale-p.y
    const bell = Math.hypot(dx/(52*scale+10),dy/(34*scale+10)) < 1
    const tentacles = p.y>y && p.y<y+145*scale && Math.abs(dx)<36*scale+7
    if(bell || tentacles) {
      // Choose the open side on a centred hit and leave room for the bell.
      const side = Math.abs(dx)<4 ? (x<w/2 ? 1 : -1) : Math.sign(dx)
      const reach = Math.min(w*.17,65+scale*65)
      const space = (side>0 ? w-x : x)-scale*45
      const shift = side*Math.min(reach,Math.max(12,space))
      reaction = reactions[i] = {start:t,shift,rise:42+scale*34}
    }
  }
  if(!reaction) return {x,y,shine:0,tilt:0}
  const age = t-reaction.start
  const drift = smooth(age/1.85)*(1-smooth((age-1.85)/3.15))
  const shine = smooth(age/.24)*(1-smooth((age-.48)/1.85))
  const tilt = reaction.shift*.003*smooth(age/.5)*(1-smooth((age-.65)/1.25))
  return {x:x+reaction.shift*drift,y:y-reaction.rise*drift,shine,tilt}
}

export function marineLife(c,w,h,t,depth,interaction,dt) {
  const shoals = smooth((depth-.13)/.08)*smooth((.75-depth)/.16)
  if(shoals) for(let i=0;i<4;i++) school(c,w,h,t,depth,i,shoals,interaction)
  const deep = smooth((depth-.57)/.18) * (1-.86*smooth((depth-.88)/.12))
  if(!deep) return
  const positions = [.88,.10,.67,.30,.94,.06]
  positions.forEach((anchor,i)=>{
    const phase = t*(1.7+i*.1)+i*4
    const v = ([0,.23,.36,.84,.5,.73][i] + depth*2.2 + t*(.018+.002*(i%4))) % 1
    const y = h*(1.18-v*1.55) + 5*Math.cos(phase)
    const x = w*anchor + Math.min(36,w*.055)*Math.sin(phase*.31+i)
    const scale = Math.min(1.3,w/750+.14) * [1.14,.85,.49,.38,.66,.57][i]
    const fade = smooth(v*8)*smooth((1-v)*9)
    const response = jellyReaction(interaction,i,x,y,scale,t,w)
    jelly(c,response.x,response.y,scale,phase,[186,263,204,289,235,181][i],
      deep*fade*(i===2 || i===3 ? .44 : .87),response.shine,response.tilt)
  })
  seabed(c,w,h,t,depth,interaction,dt)
}


