import * as THREE from 'three';
import './style.css';

const app = document.querySelector('#app');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bc9df);
scene.fog = new THREE.Fog(0x9bc9df, 45, 150);
const camera = new THREE.PerspectiveCamera(65, innerWidth / innerHeight, 0.1, 300);
camera.position.set(0, 5.2, 10);
const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
app.prepend(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xffffff, 0x63765b, 2));
const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.position.set(-8, 18, 8); sun.castShadow = true; scene.add(sun);

const mat = (color, roughness=0.85) => new THREE.MeshStandardMaterial({color, roughness});
const roadMat=mat(0x343a40), grassMat=mat(0x648b4e), lineMat=mat(0xf6e8b7), tireMat=mat(0x17191b), carMat=mat(0xd84a36);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(220,220), grassMat);
ground.rotation.x=-Math.PI/2; ground.position.y=-0.12; ground.receiveShadow=true; scene.add(ground);
const road = new THREE.Mesh(new THREE.PlaneGeometry(10,220), roadMat);
road.rotation.x=-Math.PI/2; road.position.y=0; road.receiveShadow=true; scene.add(road);
for(let z=-105;z<110;z+=8){const dash=new THREE.Mesh(new THREE.PlaneGeometry(.18,3.5),lineMat);dash.rotation.x=-Math.PI/2;dash.position.set(0,.015,z);scene.add(dash);}

const car = new THREE.Group(); scene.add(car);
const body = new THREE.Mesh(new THREE.BoxGeometry(1.8,.55,3.3),carMat); body.position.y=.75; body.castShadow=true; car.add(body);
const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.35,.65,1.55),mat(0x263d4c,.45)); cabin.position.set(0,1.32,-.25); cabin.castShadow=true; car.add(cabin);
const glass = new THREE.Mesh(new THREE.BoxGeometry(1.18,.48,.04),mat(0x9ed7e8,.25)); glass.position.set(0,1.36,.54); car.add(glass);
for(const x of [-.98,.98]) for(const z of [-1.05,1.05]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.22,16),tireMat);w.rotation.z=Math.PI/2;w.position.set(x,.42,z);w.castShadow=true;car.add(w);}
car.position.z=4;

const cities={
 Jaipur:{name:'JAIPUR · HAWA MAHAL',landmark:'Hawa Mahal',color:0xd98b72},
 Agra:{name:'AGRA · TAJ MAHAL',landmark:'Taj Mahal',color:0xf0e9dc},
 Delhi:{name:'DELHI · INDIA GATE',landmark:'India Gate',color:0xd5a56b},
 Udaipur:{name:'UDAIPUR · CITY PALACE',landmark:'City Palace',color:0xe7d6ad},
 Hyderabad:{name:'HYDERABAD · CHARMINAR',landmark:'Charminar',color:0xc9b59a},
 Amritsar:{name:'AMRITSAR · GOLDEN TEMPLE',landmark:'Golden Temple',color:0xd9b35e}
};
let scenery=[];
function clearScenery(){for(const o of scenery){scene.remove(o);o.geometry?.dispose();}scenery=[];}
function building(x,z,w,h,d,color){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(color));b.position.set(x,h/2,z);b.castShadow=true;b.receiveShadow=true;scene.add(b);scenery.push(b);return b;}
function addLandmark(city){
 clearScenery(); const c=cities[city];
 // Stylized, original low-poly landmark silhouette; not a surveyed replica.
 if(city==='Agra'){
   building(-.2,-25,5,2,3,c.color);
   for(let i=-1;i<=1;i++){const dome=new THREE.Mesh(new THREE.SphereGeometry(.8,12,8,0,Math.PI*2,0,Math.PI/2),mat(c.color));dome.position.set(i*1.7,2,-25);scene.add(dome);scenery.push(dome);}
   for(const x of [-3.8,3.8])building(x,-25,.5,5,.5,c.color);
 }else if(city==='Delhi'||city==='Jaipur'||city==='Udaipur'){
   building(0,-25,6,3.5,1.2,c.color);
   for(let i=-2;i<=2;i++){building(i*1.05,-25.8,.55,1.3,.35,0xb86c4f);}
   if(city==='Delhi'){building(-3.7,-25,.45,5,.45,c.color);building(3.7,-25,.45,5,.45,c.color);}
   if(city==='Jaipur'){for(let i=0;i<5;i++)building(-2+i,-27,.45,1.1,.4,c.color);}
   if(city==='Udaipur')building(0,-27,7,1,.7,0xe6d9bb);
 }else{
   building(-.7,-25,2.1,4,1.5,c.color);building(.7,-25,2.1,4,1.5,c.color);
   for(let x of [-1.6,0,1.6]){const dome=new THREE.Mesh(new THREE.SphereGeometry(.7,12,8),mat(c.color));dome.position.set(x,4,-25);scene.add(dome);scenery.push(dome);}
 }
 document.querySelector('#landmark').textContent=c.name;
 // Roadside trees and buildings
 for(let z=-8;z>-100;z-=12){
   for(const side of [-1,1]){
     building(side*(8+Math.random()*4),z,2+Math.random()*2,2+Math.random()*5,2,0xc9a47a);
     const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.12,.18,1.3,7),mat(0x68452b));trunk.position.set(side*7, .65,z-4);scene.add(trunk);scenery.push(trunk);
     const crown=new THREE.Mesh(new THREE.SphereGeometry(1.05,8,7),mat(0x397044));crown.position.set(side*7,1.9,z-4);scene.add(crown);scenery.push(crown);
   }
 }
}
addLandmark('Jaipur');

let speed=0, distance=0, steering=0, accelerating=false, braking=false, running=false;
const speedEl=document.querySelector('#speed'), distanceEl=document.querySelector('#distance');
const citySelect=document.querySelector('#city');
document.querySelector('#start').addEventListener('click',()=>{addLandmark(citySelect.value);speed=0;distance=0;running=true;document.querySelector('#hint').textContent='Drive safely and explore '+citySelect.value;});
function hold(id,down,up){const el=document.querySelector(id);el.addEventListener('pointerdown',e=>{e.preventDefault();down();});['pointerup','pointerleave','pointercancel'].forEach(ev=>el.addEventListener(ev,up));}
hold('#left',()=>steering=-1,()=>{if(steering===-1)steering=0;});
hold('#right',()=>steering=1,()=>{if(steering===1)steering=0;});
hold('#accelerate',()=>accelerating=true,()=>accelerating=false);
hold('#brake',()=>braking=true,()=>braking=false);
addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='a')steering=-1;if(e.key==='ArrowRight'||e.key==='d')steering=1;if(e.key==='ArrowUp'||e.key==='w')accelerating=true;if(e.key==='ArrowDown'||e.key==='s')braking=true;});
addEventListener('keyup',e=>{if(['ArrowLeft','ArrowRight','a','d'].includes(e.key))steering=0;if(['ArrowUp','w'].includes(e.key))accelerating=false;if(['ArrowDown','s'].includes(e.key))braking=false;});

const clock=new THREE.Clock();
function animate(){
 requestAnimationFrame(animate); const dt=Math.min(clock.getDelta(),.04);
 if(running){if(accelerating)speed=Math.min(150,speed+48*dt);else speed=Math.max(0,speed-12*dt);if(braking)speed=Math.max(0,speed-85*dt);
   car.position.x=THREE.MathUtils.clamp(car.position.x+steering*speed*.012*dt,-3.5,3.5);
   car.rotation.z=THREE.MathUtils.lerp(car.rotation.z,-steering*.08,.12);
   distance+=speed*dt/3600; distanceEl.textContent=distance.toFixed(2);
 }else speed=Math.max(0,speed-20*dt);
 speedEl.textContent=Math.round(speed);
 camera.position.x=THREE.MathUtils.lerp(camera.position.x,car.position.x*.35,.06);
 camera.lookAt(car.position.x*.25,1,-5);
 renderer.render(scene,camera);
}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
