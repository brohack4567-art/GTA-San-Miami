import * as THREE from 'three';
import './style.css';

const root = document.querySelector('#game');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x79c9df);
scene.fog = new THREE.Fog(0x79c9df, 55, 180);

const camera = new THREE.PerspectiveCamera(65, innerWidth/innerHeight, 0.1, 250);
const renderer = new THREE.WebGLRenderer({antialias:false, powerPreference:'low-power'});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.35));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = false;
renderer.outputColorSpace = THREE.SRGBColorSpace;
root.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xc9f1ff, 0x52606a, 2.0));
const sun = new THREE.DirectionalLight(0xffe2b2, 2.0);
sun.position.set(-25,45,20); scene.add(sun);

const mat = (c, rough=1)=>new THREE.MeshStandardMaterial({color:c, roughness:rough});
const asphalt=mat(0x343d46), sand=mat(0xd8c49a), water=mat(0x168eaa), palmTrunk=mat(0x775338), leaf=mat(0x237b58);
const world = new THREE.Group(); scene.add(world);

function box(parent,x,y,z,sx,sy,sz,m){
 const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(x,y,z);parent.add(o);return o;
}
box(world,0,-.35,0,150,.5,150,sand);
for(let i=-2;i<=2;i++){
 box(world,i*24,-.05,0,9,.18,150,asphalt);
 box(world,0,-.05,i*24,150,.18,9,asphalt);
 box(world,i*24,.02,7,0.18,.03,132,mat(0xf3d77a));
 box(world,7,.02,i*24,132,.03,.18,mat(0xf3d77a));
}
box(world,-67,.05,0,14,.25,150,water);
box(world,-58,.05,0,3,.3,150,mat(0xe7d2a2));
const buildingColors=[0xf0b18f,0xf2d4a0,0xb5d9d2,0xd6b5dc,0xe8e7df,0x9ebbd1];
for(let x=-48;x<=48;x+=24){
 for(let z=-48;z<=48;z+=24){
  if(Math.abs(x)<1||Math.abs(z)<1) continue;
  const h=8+((Math.abs(x*7+z*3)%17));
  const w=11, d=11;
  box(world,x,h/2,z,w,h,d,mat(buildingColors[Math.abs(x+z)%buildingColors.length]));
  box(world,x,h+.12,z,w+.25,.25,d+.25,mat(0xe9d7bd));
  for(let yy=2;yy<h-1;yy+=3){
   box(world,x,yy,z-d/2-.015,w*.72,1.15,.04,mat(0x34566a));
   box(world,x+w/2+.015,yy,z,.04,1.15,d*.72,mat(0x34566a));
  }
 }
}
for(let i=-6;i<=6;i++){
 for(const z of [-14,14]){
  const x=-52+i*7;
  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18,.28,3.8,5),palmTrunk);trunk.position.set(x,1.9,z);world.add(trunk);
  for(let a=0;a<6;a++){
   const fr=new THREE.Mesh(new THREE.ConeGeometry(.35,3.8,4),leaf);
   fr.position.set(x+Math.cos(a*Math.PI/3)*1.2,3.8,z+Math.sin(a*Math.PI/3)*1.2);
   fr.rotation.z=Math.PI/2;fr.rotation.y=a*Math.PI/3;world.add(fr);
  }
 }
}

// Stylized articulated 3D player character with separate animated limbs
const player=new THREE.Group();scene.add(player);
const skin=mat(0xb87955), shirt=mat(0x18a6a0), pants=mat(0x26344b), shoes=mat(0x171b22), hair=mat(0x20202a);
function sphere(parent,x,y,z,sx,sy,sz,material){
 const mesh=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),material);
 mesh.position.set(x,y,z);mesh.scale.set(sx,sy,sz);parent.add(mesh);return mesh;
}
function capsuleSegment(parent,a,b,r1,r2,material){
 const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),delta=end.clone().sub(start);
 const mesh=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,delta.length(),8),material);
 mesh.position.copy(start).add(end).multiplyScalar(.5);
 mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());
 parent.add(mesh);return mesh;
}
const torso=new THREE.Group();torso.position.y=1.35;player.add(torso);
capsuleSegment(torso,[0,-.36,0],[0,.35,0],.27,.34,shirt);
sphere(torso,0,.36,0,.34,.18,.23,shirt);
const neck=sphere(torso,0,.55,0,.11,.15,.11,skin);
const headGroup=new THREE.Group();headGroup.position.set(0,.82,0);torso.add(headGroup);
sphere(headGroup,0,0,0,.25,.31,.24,skin);
sphere(headGroup,0,.19,-.025,.255,.13,.25,hair);
sphere(headGroup,-.235,.06,0,.055,.19,.23,hair);
sphere(headGroup,.235,.06,0,.055,.19,.23,hair);
sphere(headGroup,-.09,.015,.215,.025,.025,.018,mat(0x171717));
sphere(headGroup,.09,.015,.215,.025,.025,.018,mat(0x171717));
const leftArm=new THREE.Group(),rightArm=new THREE.Group();
leftArm.position.set(-.38,.35,0);rightArm.position.set(.38,.35,0);torso.add(leftArm,rightArm);
function makeArm(p){
 capsuleSegment(p,[0,0,0],[0,-.36,0],.105,.085,shirt);
 sphere(p,0,-.39,0,.09,.1,.09,skin);
 capsuleSegment(p,[0,-.39,0],[0,-.72,.015],.075,.055,skin);
 sphere(p,0,-.76,.02,.075,.09,.07,skin);
}
makeArm(leftArm);makeArm(rightArm);
const leftLeg=new THREE.Group(),rightLeg=new THREE.Group();
leftLeg.position.set(-.17,-.36,0);rightLeg.position.set(.17,-.36,0);torso.add(leftLeg,rightLeg);
function makeLeg(p){
 capsuleSegment(p,[0,0,0],[0,-.43,0],.145,.115,pants);
 sphere(p,0,-.44,0,.12,.13,.12,pants);
 capsuleSegment(p,[0,-.44,0],[0,-.83,.015],.105,.075,pants);
 sphere(p,0,-.87,.08,.12,.09,.2,shoes);
}
makeLeg(leftLeg);makeLeg(rightLeg);
const playerShadow=new THREE.Mesh(new THREE.CircleGeometry(.52,16),new THREE.MeshBasicMaterial({color:0x18232b,transparent:true,opacity:.22,depthWrite:false}));
playerShadow.rotation.x=-Math.PI/2;playerShadow.position.y=.025;player.add(playerShadow);
player.position.set(0,0,0);
let walkPhase=0, movingAmount=0;

const car=new THREE.Group();scene.add(car);
box(car,0,.75,0,2.2,.75,4.1,mat(0xe94e67,.55));
box(car,0,1.28,-.25,1.8,.55,1.9,mat(0x8bc5d5,.3));
for(const x of [-1,1])for(const z of [-1.3,1.3]){
 const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.25,8),mat(0x15191d));
 wheel.rotation.z=Math.PI/2;wheel.position.set(x,.42,z);car.add(wheel);
}
car.position.set(5,0,5);

const marker=new THREE.Group();scene.add(marker);
const ring=new THREE.Mesh(new THREE.TorusGeometry(2,.18,6,24),mat(0xff4ca0,.4));ring.rotation.x=Math.PI/2;ring.position.y=.2;marker.add(ring);
const beam=new THREE.Mesh(new THREE.CylinderGeometry(.12,.7,4,8,1,true),new THREE.MeshBasicMaterial({color:0xff4ca0,transparent:true,opacity:.2,side:THREE.DoubleSide}));beam.position.y=2;marker.add(beam);
marker.position.set(28,0,-28);

let inCar=false, won=false, speed=0, heading=0, move={x:0,y:0}, jumpY=0, jumpV=0;
const status=document.querySelector('#status'),hint=document.querySelector('#hint'),action=document.querySelector('#action'),message=document.querySelector('#message');
function toast(t){message.textContent=t;message.style.opacity=1;setTimeout(()=>message.style.opacity=0,1600)}
function toggleCar(){
 if(!inCar && player.position.distanceTo(car.position)<4){inCar=true;player.visible=false;action.textContent='EXIT CAR';status.textContent='DRIVING';hint.textContent='Use the pad to steer the car';}
 else if(inCar){inCar=false;player.visible=true;player.position.copy(car.position);player.position.x+=2.5;action.textContent='ENTER CAR';status.textContent='ON FOOT';hint.textContent='Reach the pink marker';}
}
action.addEventListener('click',toggleCar);
document.querySelector('#jump').addEventListener('click',()=>{if(!inCar&&jumpY===0)jumpV=6;});
function update(dt){
 marker.rotation.y+=dt*.6;ring.rotation.z+=dt*.8;
 if(inCar){
  const throttle=-move.y, steer=move.x;
  speed += throttle*12*dt; speed*=Math.pow(.965,dt*60);speed=THREE.MathUtils.clamp(speed,-7,15);
  heading -= steer*speed*.035*dt*8;
  car.rotation.y=heading;
  car.position.x += Math.sin(heading)*speed*dt;
  car.position.z += Math.cos(heading)*speed*dt;
  car.position.x=THREE.MathUtils.clamp(car.position.x,-60,60);
  car.position.z=THREE.MathUtils.clamp(car.position.z,-60,60);
 }else{
  const mag=Math.hypot(move.x,move.y);
  movingAmount=THREE.MathUtils.damp(movingAmount,mag>.08?1:0,10,dt);
  if(mag>.05){
   const forward=new THREE.Vector3(Math.sin(heading),0,Math.cos(heading));
   const right=new THREE.Vector3(forward.z,0,-forward.x);
   const dir=forward.clone().multiplyScalar(-move.y).add(right.multiplyScalar(move.x)).normalize();
   player.position.addScaledVector(dir,5.2*dt);
   player.rotation.y=Math.atan2(dir.x,dir.z);
  }
  walkPhase += dt*(movingAmount>0.1?10:2.2);
  const stride=Math.sin(walkPhase)*.62*movingAmount;
  leftLeg.rotation.x=stride;rightLeg.rotation.x=-stride;
  leftArm.rotation.x=-stride*.72;rightArm.rotation.x=stride*.72;
  leftArm.rotation.z=-.08;rightArm.rotation.z=.08;
  torso.position.y=1.35+Math.abs(Math.sin(walkPhase*2))*.045*movingAmount;
  torso.rotation.z=move.x*.08;
  headGroup.rotation.y=Math.sin(walkPhase*.5)*.025;
  jumpV-=17*dt;jumpY=Math.max(0,jumpY+jumpV*dt);if(jumpY===0)jumpV=0;
  player.position.y=jumpY;
  player.position.x=THREE.MathUtils.clamp(player.position.x,-60,60);player.position.z=THREE.MathUtils.clamp(player.position.z,-60,60);
 }
 const focus=inCar?car.position:player.position;
 const angle=inCar?heading:player.rotation.y;
 const desired=new THREE.Vector3(focus.x-Math.sin(angle)*8,focus.y+5.5,focus.z-Math.cos(angle)*8);
 camera.position.lerp(desired,1-Math.exp(-5*dt));
 camera.lookAt(focus.x,focus.y+1,focus.z);
 const target=inCar?car.position:player.position;
 const nearCar=target.distanceTo(car.position)<4;
 if(!inCar){action.textContent='ENTER CAR';action.style.opacity=nearCar?'1':'.72';}
 const distance=target.distanceTo(marker.position);
 if(distance<3.3&&!won){won=true;document.querySelector('#mission').textContent='MISSION COMPLETE';hint.textContent='Prototype objective complete';toast('MISSION COMPLETE!');}
}
let last=performance.now();
function loop(now){requestAnimationFrame(loop);const dt=Math.min((now-last)/1000,.04);last=now;update(dt);renderer.render(scene,camera);}
requestAnimationFrame(loop);

const stick=document.querySelector('#stick'),nub=document.querySelector('#nub');
let pointer=null;
function setStick(e){
 const r=stick.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
 let dx=e.clientX-cx,dy=e.clientY-cy;const max=42,l=Math.hypot(dx,dy);
 if(l>max){dx=dx/l*max;dy=dy/l*max;}
 move.x=dx/max;move.y=dy/max;nub.style.transform=`translate(${dx}px,${dy}px)`;
}
stick.addEventListener('pointerdown',e=>{pointer=e.pointerId;stick.setPointerCapture(pointer);setStick(e);});
stick.addEventListener('pointermove',e=>{if(e.pointerId===pointer)setStick(e);});
function resetStick(){pointer=null;move={x:0,y:0};nub.style.transform='translate(0,0)';}
stick.addEventListener('pointerup',resetStick);stick.addEventListener('pointercancel',resetStick);
addEventListener('keydown',e=>{
 if(e.key==='w'||e.key==='ArrowUp')move.y=-1;
 if(e.key==='s'||e.key==='ArrowDown')move.y=1;
 if(e.key==='a'||e.key==='ArrowLeft')move.x=-1;
 if(e.key==='d'||e.key==='ArrowRight')move.x=1;
 if(e.key==='e')toggleCar();
 if(e.key===' ')jumpV=6;
});
addEventListener('keyup',e=>{
 if(['w','s','ArrowUp','ArrowDown'].includes(e.key))move.y=0;
 if(['a','d','ArrowLeft','ArrowRight'].includes(e.key))move.x=0;
});
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
