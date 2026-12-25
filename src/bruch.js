// Jolt läuft lokal mit einem einzigen Thread. Die Strecke bleibt im Bezugssystem des Wagens,
// die Physik läuft in Weltkoordinaten. Ein Treffer wird weiterhin nur vom Spiel gewertet.
import init from 'jolt-physics/wasm';
import bytes from 'jolt-physics/jolt-physics.wasm.wasm';
import {Box3,Vector3} from 'three';
const wasm=await WebAssembly.compile(bytes);
const J=await init({instantiateWasm(imports,ready){ready(new WebAssembly.Instance(wasm,imports))}});
const settings=new J.JoltSettings();
settings.mMaxWorkerThreads=0;
settings.mMaxBodies=512;settings.mMaxBodyPairs=2048;settings.mMaxContactConstraints=2048;
const layers=new J.BroadPhaseLayerInterfaceTable(2,2);
for(const i of [0,1]){
  const layer=new J.BroadPhaseLayer(i);
  layers.MapObjectToBroadPhaseLayer(i,layer);J.destroy(layer);
}
const pairs=new J.ObjectLayerPairFilterTable(2);
pairs.EnableCollision(0,1);pairs.EnableCollision(1,1);
settings.mObjectLayerPairFilter=pairs;
settings.mBroadPhaseLayerInterface=layers;
settings.mObjectVsBroadPhaseLayerFilter=new J.ObjectVsBroadPhaseLayerFilterTable(layers,2,pairs,2);
const world=new J.JoltInterface(settings);
J.destroy(settings);
const system=world.GetPhysicsSystem(),bodies=system.GetBodyInterface();
const gravity=new J.Vec3(0,-13.8,0);
system.SetGravity(gravity);J.destroy(gravity);
const pieces=[];
function shape(size){
  const half=new J.Vec3(Math.max(.04,size.x),Math.max(.04,size.y),Math.max(.04,size.z));
  const box=new J.BoxShape(half,.018);J.destroy(half);return box;
}
function make(geometry,center,kg=0,bounce=0){
  const q=new J.Quat(0,0,0,1),p=new J.RVec3(center.x,center.y,center.z);
  const conf=new J.BodyCreationSettings(geometry,p,q,kg?J.EMotionType_Dynamic:J.EMotionType_Static,+!!kg);
  if(kg){
    conf.mOverrideMassProperties=J.EOverrideMassProperties_CalculateInertia;
    conf.mMassPropertiesOverride.mMass=kg;
    conf.mRestitution=bounce;conf.mLinearDamping=.17;conf.mAngularDamping=.13;
    conf.mFriction=.52;conf.mMotionQuality=J.EMotionQuality_LinearCast;
  }
  const body=bodies.CreateBody(conf);
  if(body)bodies.AddBody(body.GetID(),kg?J.EActivation_Activate:J.EActivation_DontActivate);
  J.destroy(conf);J.destroy(q);J.destroy(p);
  return body;
}
const floor=make(shape(new Vector3(80,1,160)),new Vector3(0,-1,0));
let base=0;
function drop(i){
  const {mesh,body}=pieces[i],id=body.GetID();
  bodies.RemoveBody(id);bodies.DestroyBody(id);
  mesh.removeFromParent();pieces.splice(i,1);
}
export function clearDebris(){
  for(let i=pieces.length-1;i>=0;i--)drop(i);
}
export function fling(mesh,d,kg,vx,vy,vz,spin,turn,restitution){
  if(pieces.length>=256)drop(0);
  const bounds=new Box3().setFromObject(mesh,true);
  const center=bounds.getCenter(new Vector3()),half=bounds.getSize(new Vector3()).multiplyScalar(.475);
  const delta=center.clone().sub(mesh.position),orientation=mesh.quaternion.clone();
  center.z-=d;
  const form=kg<1?new J.SphereShape(Math.max(.053,Math.min(half.x,half.y,half.z))):shape(half);
  const body=make(form,center,kg,restitution);
  if(!body){mesh.removeFromParent();return}
  const move=new J.Vec3(vx,vy,vz),omega=new J.Vec3(spin,turn,.27*turn);
  body.SetLinearVelocity(move);body.SetAngularVelocity(omega);J.destroy(move);J.destroy(omega);
  pieces.push({mesh,body,orientation,delta,age:0});
}
const pivot=new Vector3();
export function settle(d,dt){
  if(!pieces.length)return;
  if(Math.abs(d-base)>72){
    base=d;const at=new J.RVec3(0,-1,-base);
    bodies.SetPosition(floor.GetID(),at,J.EActivation_DontActivate);J.destroy(at);
  }
  world.Step(dt,2);
  for(let i=pieces.length-1;i>=0;i--){
    const a=pieces[i],{mesh,body}=a;
    const pos=body.GetPosition(),q=body.GetRotation();
    mesh.quaternion.set(q.GetX(),q.GetY(),q.GetZ(),q.GetW());
    mesh.position.set(pos.GetX(),pos.GetY(),pos.GetZ()+d).sub(pivot.copy(a.delta).applyQuaternion(mesh.quaternion));
    mesh.quaternion.multiply(a.orientation);
    if((a.age+=dt)>3||mesh.position.z>10)drop(i);
  }
}
export const debrisCount=()=>pieces.length;
