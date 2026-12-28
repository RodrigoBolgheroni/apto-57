import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

const scene = new T.Scene()
const renderer = new T.WebGLRenderer({canvas:document.querySelector('canvas'),alpha:true,antialias:true})
renderer.setPixelRatio(Math.min(devicePixelRatio,2))
const camera = new T.OrthographicCamera(-1,1,1,-1,.1,60)
const controls = new OrbitControls(camera,renderer.domElement)
controls.minZoom = .75
controls.maxZoom = 5
controls.maxPolarAngle = 1.23
controls.minPolarAngle = .18
controls.mouseButtons.RIGHT = T.MOUSE.PAN
const furniture = new T.Group()
scene.add(furniture)
const ivory=0xfffaf0, oak=0xb27a4d, dark=0x404747, sage=0x728579, linen=0xe3d4bf, clay=0xb96241
const materials = new Map()
const cube = new T.BoxGeometry()
const footprints = []
let group = scene
function mesh(geometry,color,x,y,z){
  if(!materials.has(color)) materials.set(color,new T.MeshStandardMaterial({color}))
  const item = new T.Mesh(geometry,materials.get(color))
  item.position.set(x,y,z)
  group.add(item)
  return item
}
function box(x,z,w,d,h,color,y=0,r=0){
  const item = mesh(r ? new RoundedBoxGeometry(w,h,d,2,r) : cube,color,x+w/2,y+h/2,z+d/2)
  if(!r) item.scale.set(w,h,d)
  if(y>=0 && y<.1 && h>.08 && (group===scene || group===furniture)){
    footprints.push({x,z,w,d,move:group===furniture})
  }
  return item
}
function round(x,z,r,h,color,y=0){
  return mesh(new T.CylinderGeometry(r,r,h,32),color,x,y+h/2,z)
}

const floors = [
  [0,0,5.45,8.1],[5.59,2.85,1.66,5.25],[5.45,7.21,.14,.89]
]
box(-.14,-.14,5.73,8.38,.16,0x61594d,-.18)
box(5.59,2.85,1.8,5.39,.16,0x61594d,-.18)
function wall(x,z,w,d,h=1.02){
  box(x,z,w,d,h,0xf1ede4)
  box(x,z,w,d,.023,0xfffdf7,h)
}
function windowFrame(x,z,w,d){
  wall(x,z,w,d,.64)
  box(x,z,w,d,.04,dark,.64)
  box(x+w*.35,z+d*.35,w*.3,d*.3,.34,0x9ac2c4,.68)
  box(x,z,w,d,.025,dark,1.02)
}
function door(x,z,w,d){
  box(x,z,w,d,.83,oak)
  box(x,z,w,d,.025,0xd5a271,.83)
  round(x+w*.85,z+d*.85,.026,.045,dark,.72)
}
// Coordenadas em metros. Origem no canto interno do dormitório superior esquerdo.
wall(-.14,-.14,3.57,.14)
windowFrame(3.43,-.14,1.23,.14)
wall(4.66,-.14,.93,.14)
wall(-.14,0,.14,1)
windowFrame(-.14,1,.14,1.2)
wall(-.14,2.2,.14,1.6)
windowFrame(-.14,3.8,.14,1.2)
wall(-.14,5,.14,.7)
wall(5.45,0,.14,2.2)
windowFrame(5.45,2.2,.14,.65)
wall(2.54,0,.1,2.2)
wall(2.64,2.10,.61,.1)
wall(3.95,2.10,1.5,.1)
door(3.25,1.4,.035,.7)
wall(3.07,2.2,.1,.1)
wall(3.07,3.0,.1,.3)
wall(3.07,4,.1,1.7)
wall(0,3.1,3.07,.1)
door(2.37,3.065,.7,.035)
door(2.37,3.2,.7,.035)
wall(0,5.6,3.07,.1)
wall(4.45,2.2,.1,.78)
wall(4.06,2.98,.49,.1)
wall(4.06,3.08,.11,1)
wall(4.87,3.98,.58,.1)
door(4.17,3.28,.035,.7)
wall(4.06,4.9,1.39,.1)
wall(5.45,2.85,.14,4.36)
wall(5.59,2.85,.24,1.55)
wall(5.83,2.85,1.56,.14,.76)
wall(7.25,2.99,.14,5.11)
wall(5.83,4.27,.65,.13,.35)
wall(5.59,7.11,.82,.1)
door(7.21,6.31,.04,.8)
wall(1.05,5.7,.2,.4)
wall(1.05,7.75,.2,.35)
box(1.1,6.1,.1,1.65,.04,dark)
box(1.13,6.1,.03,.84,.92,0x95b5b6,.04)
box(1.16,6.91,.03,.84,.92,0x95b5b6,.04)
wall(-.14,5.7,.1,2.4,.2)
wall(-.04,5.7,1.09,.06,.2)
box(-.13,5.7,.075,2.4,.04,dark,.83)
for(let i=0;i<=12;i++) box(-.12,5.71+i*.195,.04,.03,.63,dark,.2)
wall(-.14,8.1,6.59,.14,.31)
wall(7.25,8.1,.14,.14)
door(7.21,7.3,.04,.8)

// Louças, bancadas e box fazem parte da planta fixa.
function sink(x,z,w,d){
  box(x,z,w,d,.85,ivory)
  box(x,z,w,d,.045,0xb9b7ab,.85)
  box(x+.07,z+.08,w-.14,d-.16,.012,0x707979,.895,.005)
  round(x+.05,z+d/2,.022,.16,dark,.89)
  box(x+.05,z+d/2-.02,.12,.04,.035,dark,1.02)
}
sink(5.59,5.04,.57,1.16)
sink(5.83,3,.56,.62)
sink(4.92,4.08,.53,.82)
box(5.27,3.29,.18,.4,.72,ivory,0,.035)
box(4.8,3.31,.53,.36,.43,ivory,0,.11)
box(4.81,3.32,.44,.34,.035,0xe1dfd4,.43,.016)
box(4.55,2.96,.9,.025,.93,0x9ebbbc)
box(4.55,2.96,.9,.03,.025,dark,.93)
round(5,2.47,.11,.04,dark,.99)
box(4.98,2.2,.04,.27,.04,dark,.99)

group = furniture
function bedding(x,z,w,length,cover,y){
  box(x,z,w,length,.18,ivory,y,.06)
  box(x,z+.55,w,length-.55,.07,cover,y+.16,.035)
  box(x,z+length-.43,w,.32,.035,linen,y+.23,.015)
  const pillows=w>1?2:1
  for(let i=0;i<pillows;i++) box(x+.07+i*w/pillows,z+.07,w/pillows-.14,.38,.12,ivory,y+.18,.055)
}
function bed(x,z,w,cover,side=0){
  box(x,z,w,.09,.88,oak,0,.03)
  if(!side) box(x+.05,z+.1,w-.1,1.84,.42,oak,0,.04)
  else box(side>0?x:x+w-.025,z+.09,.025,1.9,.42,oak)
  box(x,z+.09,w,1.9,.12,oak,.42,.04)
  bedding(x,z+.09,w,1.9,cover,.54)
}
const trundles=[]
function bicama(x,z,w,extra,cover,side){
  bed(x,z,w,cover,side)
  const drawer=new T.Group()
  furniture.add(drawer)
  group=drawer
  const left=x+(w-extra)/2
  box(left,z+.1,extra,1.88,.075,oak,.025,.025)
  bedding(left,z+.1,extra,1.88,cover,.1)
  box(side>0?left+extra-.025:left,z+.1,.025,1.88,.28,oak,.035)
  for(const offset of [.45,1.32]) box(side>0?left+extra-.025:left,z+offset,.025,.16,.028,dark,.16)
  group=furniture
  trundles.push({drawer,travel:side*(w+extra)/2})
}
function wardrobe(x,z,width,depth,angle){
  const cabinet=new T.Group()
  cabinet.position.set(x,0,z)
  cabinet.rotation.y=angle
  furniture.add(cabinet)
  group=cabinet
  box(0,0,width,depth-.03,1.22,oak)
  for(let i=0;i<3;i++){
    const panel=width/3
    box(i*panel+.004,depth-.03,panel-.008,.022,1.2,i===1?linen:ivory)
    box(i*panel+.035,depth-.008,.016,.008,.32,dark,.54)
  }
  group=furniture
}
function plant(x,z,s){
  round(x,z,s*.58,s,0xc1815d)
  for(let i=0;i<12;i++){
    const angle=i*2.4
    const leaf=mesh(new T.SphereGeometry(1,12,8),i%2?0x345839:0x69834a,x+Math.cos(angle)*s*.62,s*1.4,z+Math.sin(angle)*s*.62)
    leaf.scale.set(s*.3,s*.84,s*.18)
    leaf.rotation.set(0,-angle,-.35-i*.06,'YXZ')
  }
}
bed(.54,.03,1.4,sage)
for(const x of [.07,2.02]){
  box(x,.1,.38,.4,.46,oak,0,.015)
  round(x+.19,.3,.045,.17,dark,.46)
  round(x+.19,.3,.14,.17,ivory,.63)
}
wardrobe(2.4,3.1,2.4,.55,Math.PI)
wardrobe(2.64,1.9,1.9,.55,Math.PI/2)
wardrobe(3.07,4.1,1.5,.56,-Math.PI/2)
bicama(4.61,.04,.84,.78,clay,-1)
bicama(.03,3.24,.9,.84,0x66869a,1)
box(3.98,2.21,.46,.7,1.01,oak)
box(6.59,3,.62,.62,.9,ivory,0,.035)
round(6.9,3.32,.22,.02,dark,.9)
box(5.59,4.44,.59,.58,.86,0xa4ada9,0,.03)
box(5.59,6.23,.59,.61,.89,0xa4ada9)
box(5.59,6.23,.59,.61,.02,dark,.89)
for(const x of [5.74,6.02]) for(const z of [6.39,6.67]) round(x,z,.104,.01,0x6b6f6e,.91)
// Estar e jantar
box(1.55,6.07,1.9,1.45,.022,linen)
box(1.55,7.25,1.9,.82,.32,sage,0,.09)
box(1.55,7.87,1.9,.2,.74,sage,0,.06)
for(const x of [1.55,3.28]) box(x,7.25,.17,.82,.55,sage,0,.06)
for(const x of [1.72,2.51]) box(x,7.27,.77,.59,.15,0x95a58e,.32,.06)
for(const x of [1.76,2.88]) box(x,7.62,.36,.23,.33,x<2?clay:linen,.47,.08).rotation.x=.28
round(2.5,6.67,.22,.34,oak)
round(2.5,6.67,.24,.04,0xd29f71,.34)
plant(2.5,6.67,.09)
box(1.39,5.72,1.6,.32,.39,oak)
box(1.625,5.74,1.13,.06,.65,dark,.4,.026)
box(1.65,5.8,1.08,.01,.6,0x263636,.425)
round(4.59,6.02,.42,.055,oak,.74)
round(4.59,6.02,.12,.74,oak)
for(let i=0;i<4;i++){
  const chair=new T.Group()
  furniture.add(chair)
  chair.position.set(4.59,0,6.02)
  chair.rotation.y=i*Math.PI/2
  group=chair
  box(-.2,.35,.4,.38,.44,linen,0,.05)
  box(-.21,.69,.42,.07,.38,oak,.43,.03)
}
group=furniture
plant(4.59,6.02,.105)
plant(.49,6.12,.21)
plant(.5,7.74,.15)
round(.5,6.98,.28,.45,oak)
group=scene

// Textura do piso com sombras de contato calculadas para cada modo.
function floorTexture(withFurniture){
  const canvas=document.createElement('canvas')
  canvas.width=1024
  canvas.height=1024
  const ctx=canvas.getContext('2d')
  ctx.scale(102.4,102.4)
  ctx.translate(1,1)
  ctx.fillStyle='#d7b28c'
  ctx.fillRect(-1,-1,10,10)
  for(let row=0;row<48;row++){
    for(let col=-1;col<6;col++){
      const x=col*1.7+(row%3)*.57
      ctx.fillStyle=['#d6ad84','#dcb993','#e0bc96','#d5ad88'][(row*7+col+5)%4]
      ctx.fillRect(x,row*.18,1.694,.175)
      ctx.fillStyle='#85512614'
      for(let i=0;i<10;i++) ctx.fillRect(x+Math.random(),row*.18+Math.random()*.17,.65,.006)
    }
  }
  for(const [x,z,w,d] of [[-.04,5.7,1.09,2.4],[4.17,2.2,1.28,2.7],[5.59,2.85,1.8,4.36]]){
    ctx.fillStyle='#ddd9cf'
    ctx.fillRect(x,z,w,d)
    ctx.fillStyle='#c9c4bc'
    for(let i=0;i<w;i+=.45) ctx.fillRect(x+i,z,.009,d)
    for(let i=0;i<d;i+=.45) ctx.fillRect(x,z+i,w,.009)
  }
  ctx.shadowColor='#442b1c99'
  ctx.shadowBlur=17
  ctx.shadowOffsetX=4
  ctx.shadowOffsetY=5
  ctx.fillStyle='#765842'
  for(const {x,z,w,d,move} of footprints){
    if(!move || withFurniture) ctx.fillRect(x,z,w,d)
  }
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  texture.anisotropy=4
  return texture
}
const textures=[floorTexture(false),floorTexture(true)]
const floorMaterial=new T.MeshStandardMaterial({map:textures[1]})
for(const [x,z,w,d] of floors){
  const plane=new T.PlaneGeometry(w,d)
  const uv=plane.attributes.uv
  for(let i=0;i<4;i++) uv.setXY(i,(1+x+uv.getX(i)*w)/10,1-(1+z+(1-uv.getY(i))*d)/10)
  const tile=new T.Mesh(plane,floorMaterial)
  tile.rotation.x=-Math.PI/2
  tile.position.set(x+w/2,0,z+d/2)
  scene.add(tile)
}
const shadow=document.createElement('canvas')
shadow.width=shadow.height=512
const ctx=shadow.getContext('2d')
ctx.shadowColor='#382c20aa'
ctx.shadowBlur=21
ctx.shadowOffsetY=9
ctx.fillRect(70,55,267,402)
ctx.fillRect(337,194,90,263)
const base=new T.Mesh(new T.PlaneGeometry(10.24,10.24),new T.MeshBasicMaterial({map:new T.CanvasTexture(shadow),transparent:true}))
base.rotation.x=-Math.PI/2
base.position.set(3.58,-.19,4.05)
scene.add(base)
scene.add(new T.HemisphereLight(0xfffcf5,0xffeee4,1.85))
const sun=new T.DirectionalLight(0xfff6e7,2.05)
sun.position.set(-5,10,3)
scene.add(sun)

const byId=id=>document.getElementById(id)
const rooms=byId('rooms')
const labels=[
  [1.25,1.55,'Casal','2,54 × 3,10 m'],
  [4.04,1.05,'Dormitório','2,81 × 2,10 m'],
  [1.53,4.4,'Dormitório','3,07 × 2,40 m'],
  [4.83,3.35,'Banho','1,28 × 1,78 m'],
  [3.62,3.48,'Circulação','0,89 m'],
  [6.54,3.62,'Serviço','1,42 × 1,28 m'],
  [6.42,5.76,'Cozinha','1,66 × 2,71 m'],
  [.52,6.94,'Terraço','1,09 × 2,34 m'],
  [3.19,6.93,'Estar e jantar','4,20 × 2,40 m']
].map(([x,z,name,size])=>{
  const element=document.createElement('span')
  element.innerHTML=name+'<b>'+size+'</b>'
  rooms.append(element)
  return {element,position:new T.Vector3(x,0,z)}
})
let topView=false
function draw(){
  renderer.render(scene,camera)
  if(topView) for(const {element,position} of labels){
    const point=position.clone().project(camera)
    element.style.left=(point.x+1)*innerWidth/2+'px'
    element.style.top=(1-point.y)*innerHeight/2+'px'
  }
}
function resize(){
  renderer.setSize(innerWidth,innerHeight)
  const mobile=innerWidth<=660
  const scale=Math.min((innerWidth-(mobile?26:165))/(topView?7.95:10.5),
    (innerHeight-(mobile?271:233))/(topView?8.85:9.45))
  const halfWidth=innerWidth/scale/2
  const halfHeight=innerHeight/scale/2
  const offset=(mobile?65:54)/scale
  Object.assign(camera,{left:-halfWidth,right:halfWidth,top:halfHeight-offset,bottom:-halfHeight-offset})
  camera.updateProjectionMatrix()
  draw()
}
function view(plan){
  topView=plan
  rooms.hidden=!plan
  byId('plan').setAttribute('aria-pressed',plan)
  byId('plan').lastChild.textContent=plan?'Vista 3D':'Planta'
  byId('hint').textContent=plan?'Arraste para mover · Use a pinça ou a roda para ampliar':'Arraste para girar · Role ou use a pinça para ampliar'
  controls.enabled=!plan
  controls.enableRotate=!plan
  controls.minPolarAngle=plan?0:.18
  controls.maxPolarAngle=plan?0:1.23
  controls.mouseButtons.LEFT=plan?T.MOUSE.PAN:T.MOUSE.ROTATE
  controls.touches.ONE=plan?T.TOUCH.PAN:T.TOUCH.ROTATE
  controls.target.set(plan?3.62:3.18,plan?0:.45,plan?4.05:4.24)
  camera.position.copy(controls.target).add(plan?new T.Vector3(0,15,.0001):new T.Vector3(6,13,9))
  camera.zoom=1
  controls.update()
  controls.enabled=true
  resize()
}
function furnish(visible){
  furniture.visible=visible
  floorMaterial.map=textures[Number(visible)]
  byId('full').setAttribute('aria-pressed',visible)
  byId('empty').setAttribute('aria-pressed',!visible)
  draw()
}
byId('full').onclick=()=>furnish(true)
byId('empty').onclick=()=>furnish(false)
byId('sizes').onclick=()=>byId('dimensions').showModal()
byId('beds').onclick=()=>{
  const open=byId('beds').getAttribute('aria-pressed')==='false'
  for(const {drawer,travel} of trundles) drawer.position.x=open?travel:0
  byId('beds').setAttribute('aria-pressed',open)
  byId('beds').textContent=open?'Fechar bicamas':'Abrir bicamas'
  furnish(true)
}
byId('plan').onclick=()=>view(!topView)
byId('reset').onclick=()=>view(false)
function zoom(factor){
  camera.zoom=T.MathUtils.clamp(camera.zoom*factor,controls.minZoom,controls.maxZoom)
  camera.updateProjectionMatrix()
  draw()
}
byId('plus').onclick=()=>zoom(1.25)
byId('minus').onclick=()=>zoom(.8)
controls.addEventListener('change',draw)
window.addEventListener('resize',resize)
view(false)

