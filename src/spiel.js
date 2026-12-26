import {clearDebris,fling,settle,debrisCount} from './bruch.js';
import * as T from 'three';
import {PI,TAU,sin,cos,abs,min,max,sqrt,pow,floor,round,exp,atan2,hypot,clamp,mix,smooth,damp,wrap,vec,scene,camera,renderer,state,random,run,guide,finish,stats,$,setText,axes,held,flash,impact,moment,view,sound,ambience,load,store,meter} from './engine.js';
import {group,mesh,mat,loft,unlit,instances,grid,paint,clouds,world,motes,glow,shade,box,rod,disc,label,bake,orb,torus,tube} from './art.js';
import {person} from './people.js';
import {roadMap} from './street.js';
import {sport,sedan} from './cars.js';
import {palms,shallows} from './shore.js';
import {grainMap} from './rock.js';
import {sign} from './city.js';

const r=random(185), span=54, loop=span*8,coast=25.5;
const track=d=>1.9*sin(d*TAU/loop*2)-.82*cos(d*TAU/loop*3);
const paintwork=[0xff8667,0x68d2c8,0xf6b047,0xfa9ab3,0xa6ccec,0xeaf0bb];
const fruitColors=[0xf69325,0xed3929,0x96d73c,0xfdd648];
const signs=['MELON BAY','KITE 22','RIO CHIPS','FAIR TIDE','CALA SUN','BERRY VAN','PEAR PIER','NINA SURF'];
const sky=[],chunks=[],jets=[],palmList=[];
const woodMap=grainMap(122,false);
const wood=mat(0xd38c4a,{map:woodMap,bumpMap:woodMap,bumpScale:.061}),timber=mat(0xffda8b,{map:woodMap,bumpMap:woodMap,bumpScale:.051}),white=mat(0xfff6df),post=mat(0x344552,{metalness:.4}),pole=mat(0x8197a3,{metalness:.53});
const fruit=fruitColors.map((col,i)=>{
  const peel=paint(96,96,(ctx,w,h)=>{
    const a=ctx.createLinearGradient(0,0,0,h);
    a.addColorStop(0,'#614a36');a.addColorStop(.21,'#ffe7b9');a.addColorStop(.83,'#fffada');a.addColorStop(1,'#c48558');
    ctx.fillStyle=a;ctx.fillRect(0,0,w,h);
    const q=random(i+215);
    for(let n=0;n<380;n++){
      ctx.fillStyle='#62281f55';ctx.fillRect(q(0,w),q(0,h),q(.5,2),1);
    }
    if(i===2)for(let k=0;k<8;k++){
      ctx.fillStyle='#09513277';ctx.fillRect(k*12,0,5,h);
    }
  });
  return mat(col,{map:peel,bumpMap:peel,bumpScale:.044,roughness:.5});
});
let car,water,light,speed,d,x,v,yaw,steer,drift,score,items,hits,beach,ending,best,bonus,drum,burst,wet,sun;
const marks=[],trails=[-1,1].map(side=>{
  const g=grid(1,79,()=>[0,-1,0]);
  const o=mesh(scene,g,unlit(0x39211a,{transparent:true,opacity:.37,side:T.DoubleSide,depthWrite:false}),0,0,0,false);
  o.frustumCulled=false;return {side,g};
});
const drops=motes(scene,640,0xa2e7ff,.27,{opacity:.95}),grit=motes(scene,320,0xffcf78,.55,{opacity:.57});
const sandSeed=Float32Array.from({length:640*4},()=>r());
function parasol(parent,k){
  const g=group(parent),cloth=mat([0xed4e35,0x04ac9a,0xffbc2c,0xed3b75,0x3774c9,0x6bb43a][k%6],{side:T.DoubleSide}),trim=mat(0xfff6dd,{side:T.DoubleSide});
  disc(g,pole,.043,2.4,0,1.22,0,8);
  for(let n=0;n<10;n++){
    const fabric=grid(5,6,(u,v)=>{
      const a=(u+n)*TAU/10,rad=1.673*v;
      return [cos(a)*rad,3.04-v*.26-v*v*.43-.147*sin(u*PI)*v**3,sin(a)*rad];
    });
    mesh(g,fabric,n%2?trim:cloth);
    const a=TAU*n/10;
    rod(g,pole,vec(0,2.87,0),vec(cos(a)*1.62,2.31,sin(a)*1.62),.015,5);
  }
  disc(g,pole,.044,.176,0,3.032,0,8);
  torus(g,cloth,1.66,.034,0,2.284,0,30).rotation.x=PI/2;
  return bake(g);
}
function crate(parent){
  const c=group(parent);
  for(const s of [-1,1]){
    for(let i=0;i<4;i++){
      box(c,timber,.052,.167,.86,s*.484,.13+i*.196,0);
      box(c,wood,.98,.168,.06,0,.13+i*.196,s*.463);
    }
    for(const z of [-1,1])box(c,wood,.082,.89,.081,s*.393,.448,z*.39);
    box(c,timber,1.132,.073,.052,0,.443,s*.502).rotation.z=s*.573;
  }
  box(c,wood,.86,.084,.88,0,.056,0);
  return bake(c);
}
function prop(section,kind,x,at,k=0){
  const base=group(section.root,x,0,-at),parts=[];
  const add=(node,mass,level=0,lift=1)=>{parts.push({node,mass,level,lift});return node};
  let width=1.13;
  if(kind==='market'){
    add(parasol(base,k),4.6,0,1.21);
    const top=add(group(base),10.1,0,1);
    box(top,wood,2.431,.187,1.344,0,1.049,0);
    for(const s of [-1,1]){
      box(top,timber,2.43,.123,.062,0,1.186,s*.64);
      for(const z of [-1,1])box(top,wood,.093,.953,.096,s*1.04,.49,z*.566).rotation.z=.12*s;
    }
    for(let i=0;i<9;i++){
      const w=.12;
      const flag=mesh(top,new T.ConeGeometry(w,.29,3),i%2?white:fruit[k%4],(i-4)*.26,.856,.686);
      flag.rotation.z=PI;
    }
    bake(top);
    for(let i=0;i<14;i++){
      const radius=r(.135,.234);
      const f=orb(base,fruit[(k+i)%4],radius,radius*r(.82,1.3),radius,r(-.94,.94),1.27+r(0,.14),.44*(i%3-1),8);
      add(f,r(.2,.88),.12,r(.65,1.32));
    }
    width=1.96;
  }
  if(kind==='crate'){add(crate(base),7.1);width=1.42}
  if(kind==='fence'){
    for(let j=0;j<5;j++)add(box(base,white,.365,1.24,.104,(j-2)*.497,.626,0),2.6,.24);
    for(const y of [.36,.921])add(box(base,timber,2.66,.111,.075,0,y,.098),3,.14);
    width=2.19;
  }
  if(kind==='lamp'){
    const g=add(group(base),21,0,.94);
    disc(g,post,.098,4.6,0,2.3,0,10,.065);disc(g,post,.2,.389,0,.211,0);
    box(g,post,1.18,.075,.08,.51,4.551,0);box(g,white,.55,.13,.335,.923,4.467,0);
    bake(g);
  }
  if(kind==='tap'){
    const p=add(group(base),5.41);
    disc(p,pole,.099,1.04,0,.53,0,9);
    rod(p,pole,vec(0,.984,0),vec(.414,.984,0),.084);
    disc(p,pole,.073,.19,.4,.91,0,10);
    disc(p,post,.033,.24,0,1.12,0,9);
    torus(p,mat(0xff3527),.184,.031,0,1.218,0).rotation.x=PI/2;
    bake(p);
  }
  if(kind==='auto'){
    const vehicle=sedan(base,paintwork[k%6]);vehicle.rotation.y=PI;
    add(vehicle,1200);width=2.012;
  }
  section.props.push({base,kind,parts,width});
}
function building(parent,x,at,k){
  const g=group(parent,x,0,-at),h=7+r(0,7.7);
  g.rotation.y=PI/2;
  const plaster=mat(paintwork[k%6]),glass=mat(0x215474,{metalness:.42,roughness:.13});
  box(g,plaster,17.92,h,13,0,h*.5,-6.5);box(g,white,18.1,.42,13.43,0,h,-6.5);
  for(let floor=4.8;floor<h-.68;floor+=2.76)for(let j=-2;j<=2;j++){
    box(g,white,2.07,1.94,.158,j*3.23,floor,.05);
    box(g,glass,1.87,1.71,.14,j*3.23,floor,.09);
    box(g,white,.095,1.85,.13,j*3.23,floor,.136);
    box(g,white,2.32,.128,.39,j*3.23,floor-.91,.19);
  }
  for(const s of [-1,1]){
    box(g,glass,6.52,2.6,.23,s*4.52,1.45,.12);
    for(let j=0;j<5;j++)box(g,white,.13,2.78,.26,s*(1.4+j*1.521),1.43,.134);
  }
  box(g,glass,1.79,2.65,.23,0,1.379,.067);
  for(const s of [-1,1]){
    const interior=paint(360,144,(c,w,h)=>{
      c.fillStyle='#15364b';c.fillRect(0,0,w,h);
      const q=random(k*12);
      for(let j=0;j<12;j++){
        c.fillStyle=j%3?'#ffe897':'#e97655';
        c.beginPath();c.arc(q(0,w),q(41,h),q(5,21),0,TAU);c.fill();
      }
      c.fillStyle='#c1eafb68';
      c.beginPath();c.moveTo(44,0);c.lineTo(120,0);c.lineTo(210,144);c.lineTo(134,144);c.fill();
      c.fillRect(0,96,w,6);
      c.fillStyle='#163246';c.fillRect(0,106,w,38);
    },false);
    label(g,unlit(0xe4f6fd,{map:interior}),6.28,2.38,s*4.52,1.46,.234);
  }
  for(let i=-12;i<=12;i++)box(g,i%2?white:plaster,.677,.114,1.85,.677*i,2.84,.93).rotation.x=.246;
  label(g,sign(signs[k%8],k%6),8.9,1.254,0,3.71,.13);
  return g;
}
function makeSection(index,street,sand){
  const root=group(),base=index*span,section={root,base,props:[],people:[]};
  const asphalt=grid(1,28,(u,v)=>[track(base+v*span)+(u-.5)*15,.035,-v*span]);
  const uv=asphalt.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,uv.getY(i)*3);
  mesh(root,asphalt,street,0,0,0,false);
  const shore=grid(26,35,(u,v)=>{
    const x=mix(-24,coast+3.1,u);
    return [x,-.68*smooth(23.4,28,x)+.046*sin(v*TAU*3)*smooth(22.6,25.8,x),-span*v];
  });
  mesh(root,shore,sand,0,0,0,false);
  const fixed=group(root);
  for(let i=0;i<3;i++)building(fixed,-12.1,i*18+9,i+index*3);
  bake(fixed);
  const trees=[];
  for(let i=0;i<5;i++){
    const at=i*11+3;
    trees.push([-10.2,0,-at,r(.67,1.15),r(-3,3)]);
    trees.push([23.2,0,-at+1.7,r(.78,1.45),r(-3,3)]);
  }
  palms(root,trees,index+23);
  for(let i=0;i<3;i++)prop(section,'auto',track(base+i*17+10)-6.12,i*17+10,index+i);
  for(const [kind,x,z] of [['crate',8.4,5],['tap',10.7,13],['market',13.5,23],['market',18,27],['market',14.1,39],['crate',18.4,12],['lamp',7.99,46],['fence',11.1,49],['fence',17.6,48]]){
    prop(section,kind,x,z,index+round(z/9));
  }
  for(let j=0;j<3;j++){
    const p=person(root,{shirt:paintwork[(j+index)%6],skin:j%2?0x9c5e3b:0xbc8857,pants:0x154564,shorts:true});
    p.root.position.set(12.5+j*3,0,-(19+j*8));
    section.people.push({...p,x:p.root.position.x,u:r(0,TAU)});
  }
  chunks.push(section);
}

function setup(){
  stats(['points','Punkte'],['dist','Strecke'],['factor','Faktor']);
  light=world({top:'#0657b7',horizon:'#8addf9',sun:[43,57,-29],light:'#ffefc0',ground:'#a38573',hemi:1.46,reflect:.71,density:.0064,fog:'#a8d7dc',shadow:32,map:1536,exposure:1.03});
  for(let i=0;i<7;i++)clouds(scene,i*74-174,34+r(-6,27),-176,r(105,187),r(66,113),103+i);
  const road=roadMap({wet:false,lines:true,double:true,color:'#626369',stripe:'#ffda66'}),dune=grainMap();
  dune.repeat.set(3.1,3.8);
  const m=mat(0xc8d1df,{map:road,bumpMap:road,bumpScale:.053,roughness:.57}),sand=mat(0xffca80,{map:dune,bumpMap:dune,bumpScale:.061,roughness:.94});
  for(let i=0;i<8;i++)makeSection(i,m,sand);
  water=shallows(scene,coast,-.051,-343,320,425);
  car=sport(scene);
  for(let i=0;i<5;i++){
    const island=orb(scene,mat(0x398390),r(8,27),r(5,14),r(19,41),122+r(-17,42),-1.6,-53*i+16,14);
    island.castShadow=false;sky.push(island);
  }
}
function reset(){
  d=v=yaw=steer=score=items=hits=beach=ending=bonus=drum=wet=0;speed=20.6;x=.3;drift=false;
  burst=random(128);best=Number(load('best'))||0;
  clearDebris();
  jets.length=marks.length=0;car.repair();car.rig.visible=true;
  for(const c of chunks){
    for(const o of c.props){o.base.visible=true;o.cooldown=0}
    for(const p of c.people){p.root.position.x=p.x;p.jump=0;p.dir=0}
  }
  arrange(false);
}
function scatter(o,z){
  const first=o.kind==='market',price={fence:54,crate:65,market:178,lamp:102,tap:112}[o.kind];
  const sx=o.base.position.x,side=sx>x?1:-1;
  hits++;
  if(o.kind==='auto'){
    v=7.6;speed=max(14.1,speed*.86);impact(.38);sound(126,35,.44,.49,'sine');sound(1471,157,.28,.46);
    car.dent(-1,1.29,.17);o.cooldown=1;
    return;
  }
  o.base.visible=false;
  for(const p of o.parts){
    const obj=p.node.clone(),from=p.node.position;
    obj.position.set(sx+from.x,from.y,from.z+z);scene.add(obj);
    const mass=sqrt(p.mass);
    const vx=(side*.57+burst(-1.36,1.36))*(2.9+2/mass)+v*.21;
    const vy=(9.8-mass*1.27)*p.lift*burst(.89,1.18);
    const behind=speed*(.16+mass*.042)+burst(.56,2.1);
    const turn=burst(-3,4),spin=burst(3.4,8.2)/max(.7,mass*.56);
    fling(obj,d,p.mass,vx,vy,behind-speed,spin,turn,clamp(.65-mass*.092,.12,.58));
  }
  if(o.kind==='tap'){jets.push({x:sx,z,age:0});sound(3000,380,1.3,.57)}
  car.dent(side,hits%2?1.67:-1.6,.084+price*.00036);
  const gain=price*(drift?2:1);items++;score+=gain;
  flash('+'+gain+(drift?'  Drift':''),.61,drift?'#fff277':'#ffffff');
  impact(first?.24:.19);
  sound(166,42,.27,.39,'triangle');sound(first?2481:1439,108,.28,.54);
  if(first){moment('markt',.9);for(let i=0;i<4;i++)sound(217+i*74,64,.28,.14,'sine',.078*i)}
}
function arrange(active){
  for(const chunk of chunks){
    const z=wrap(d-chunk.base+loop-68,loop)-loop+68;
    if(z<chunk.root.position.z-100&&active){
      for(const o of chunk.props){o.base.visible=true;o.cooldown=0}
      for(const p of chunk.people){p.jump=0;p.dir=0}
    }
    chunk.root.position.z=z;chunk.root.visible=z>-165&&z<66;
    if(!active||!chunk.root.visible)continue;
    for(const o of chunk.props){
      if(o.cooldown>0)o.cooldown-=1/60;
      const ahead=-(z+o.base.position.z);
      if(!o.base.visible||o.cooldown>0||ahead>(o.kind==='auto'?4.21:2.65)||ahead<-.96||abs(x-o.base.position.x)>o.width)continue;
      scatter(o,-ahead);
    }
    for(const p of chunk.people){
      const ahead=-z-p.root.position.z;
      if(p.jump===0&&ahead<17&&ahead>-1&&abs(x-p.x)<10){p.dir=p.x>x?1:-1;p.jump=.001}
      if(p.jump>0){
        p.jump=min(1,p.jump+1/42);
        p.root.position.x=p.x+(p.dir===1?22.67-p.x:4.7-p.x)*smooth(0,.96,p.jump);
        if(ahead<7&&ahead>-3&&abs(p.root.position.x-x)<3.15)p.root.position.x=x+p.dir*3.15;
      }
    }
  }
}
function tick(dt,t){
  if(ending){
    ending+=dt;
    if(ending>1.17){
      const record=score>best;
      if(record){best=score;store('best',best)}
      finish(false,score.toLocaleString('de-DE')+' Punkte',floor(d)+' Meter am Strand. '+items+' zerstörte Objekte.',(record?'Neuer Rekord':'Bestleistung')+'   ·   '+best+' Punkte');
    }
    return;
  }
  const input=axes();
  drift=(held('Space','ArrowDown','KeyS')||input.y<-.65)&&(abs(input.x)>.12||abs(v)>1.1||abs(yaw)>.14);
  steer=damp(steer,input.x,10,dt);
  v=damp(v,steer*(drift?12.56:9.55),drift?2.16:5.67,dt);
  x+=v*dt;
  yaw=damp(yaw,-v*.033-(drift?.427:.095)*steer,drift?4.1:7.8,dt);
  if(x<-9.36){x=-9.34;v=4;impact(.28);car.dent(-1,1.65,.116)}
  beach=smooth(7.21,8.16,x-track(d));
  speed=damp(speed,22.72+min(11,d*.0098)-drift*4.2-beach*2.15,1.95,dt);
  d+=speed*dt;
  arrange(true);
  marks.unshift({x:x+sin(yaw)*1.48,d:d-1.42,width:drift?.18:beach>.18?.127:0,y:beach>.18?.016:.056});
  if(marks.length>80)marks.pop();
  settle(d,dt);
  for(const jet of jets){jet.age+=dt;jet.z+=speed*dt}
  while(jets.length&&jets[0].age>1.57)jets.shift();
  if(x>coast+.34){
    ending=.001;impact(.5);sound(4914,95,1.22,.84);jets.push({x,z:1,age:.14});
  }
  if(drift&&!drum){sound(1523,514,.61,.21,'sawtooth');drum=.46}
  drum=max(0,drum-dt);
  ambience(621+23*speed+720*drift,.32+.14*drift+.19*beach,47+speed*2.83+sin(t*19)*1.61,.14);
}
function draw(dt,t){
  $('#playfield').dataset.fragments=String(debrisCount());
  water(t);light.follow(x,0,-13);
  for(const {side,g} of trails){
    const p=g.attributes.position;
    for(let i=0;i<80;i++){
      const m=marks[min(marks.length-1,i)];
      for(let j=0;j<2;j++){
        if(m)p.setXYZ(i*2+j,m.x+side*.999+(2*j-1)*m.width,m.y,d-m.d);
        else p.setXYZ(i*2+j,0,-2,0);
      }
    }
    p.needsUpdate=true;
  }
  for(const [i,island] of sky.entries())island.position.z=16-i*53+sin(d*.0032+i)*32;
  car.rig.position.set(x+ending*2,.046-.55*ending,0);
  car.rig.rotation.set(-.19*ending,yaw,ending*.37);
  car.body.rotation.z=damp(car.body.rotation.z,v*.008,10,dt);
  car.body.position.y=sin(d*(beach?3.14:1.8))*(.007+beach*.013);
  for(const wheel of car.tires){
    wheel.rotation.x=-d/.395;
    if(wheel.position.z<0)wheel.rotation.y=-steer*.32;
  }
  for(const c of chunks)if(c.root.visible)for(const p of c.people){
    const k=sin(p.jump*PI);
    p.root.position.y=1.84*k;
    p.pose(vec(.023*sin(p.u+t*2),.92-.18*k,0),.14*k,-p.dir*.38*k,.28*sin(t+p.u),s=>[
      vec(.136*s,.5-.15*k,.15+k*.37),vec(.18*s,.08+.47*k,-.24*k),vec(.24*s+k*s*.16,1.12+k*.43,.08),vec(s*(.29+k*.26),.84+k*.84,.15)
    ]);
  }
  drops.obj.visible=jets.length>0;
  if(jets.length)drops.update((p,i)=>{
    const a=i*4,jet=jets[i%jets.length],u=wrap(jet.age*1.3+sandSeed[a],1),angle=TAU*sandSeed[a+1];
    const radius=u*(.32+sandSeed[a+2]*2.33)*(ending?2.36:1);
    p.setXYZ(i,jet.x+ending*2+cos(angle)*radius,4*u*(1-u)*(2+4.8*sandSeed[a+3])*(ending?.59:1),jet.z+sin(angle)*radius);
  });
  grit.obj.visible=drift||beach>.03;
  grit.update((p,i)=>{
    const a=i*4,u=wrap(t*2.31+sandSeed[a],1);
    p.setXYZ(i,x+(i%2?1:-1)*(.84+sandSeed[a+1]*u*2),.05+u*sandSeed[a+2]*.94,1.8+u*5);
  });
  const title=state.phase==='intro'&&camera.aspect>1;
  const aim=vec(x+v*.29+(title?-1.5:0),1.01,-5.7);
  const at=vec(x+(title?3.1:0)+yaw*.76,2.04+beach*.25+ending+abs(yaw)*.49,6.25+(camera.aspect<1?1.66:0));
  view(at,aim,55+speed*.56+drift*3.4,dt,8.5,-v*.0027);
  setText('#points',score.toLocaleString('de-DE'));setText('#dist',floor(d)+' m');setText('#factor',drift?'×2':'×1');
  $('#factor').style.color=drift?'#fff057':'';
  const shore=coast+.34-x;
  if(ending)guide('');
  else if(shore<max(7,v*1.33))guide('Links halten · Wasser in '+Math.ceil(shore)+' m',-PI/2,true);
  else if(drift)guide('Drift · Doppelte Punkte');
  else if(beach>.35)guide('Sand · '+Math.ceil(shore)+' m bis zum Meer');
  else guide('');
}
import {race} from './rennen.js';
const duo=race({
  rule:'Die höhere Punktzahl aus zerstörten Gegenständen und Drifts gewinnt.',
  read:()=>[round(score),d,x,yaw,ending],show:v=>v[0]+' P. · '+floor(v[1])+' m',
  source:()=>car.rig,size:1.75,
  locate(o,[p,at,lane,angle,sink]){
    o.position.set(lane+sink*2,.046-.55*sink,d-at);o.rotation.set(-.19*sink,angle,sink*.37);return hypot(at-d,lane-x);
  }
});
run({duo,id:'rotlauf',title:'Rotlauf',over:'Playa Cobre    /    12 Uhr mittags',start:'Gas geben',
  text:'Keine Bremse. Lege am Strand eine möglichst lange Spur hin. Beim Driften zählt jeder Treffer doppelt.',
  aside:'Weiche dem Meer aus. Die Runde endet im Wasser.',
  controls:[['← →','Lenken'],['Leertaste halten','Beim Lenken driften'],['Maus ziehen','Lenken, schräg nach unten driften']],
  phone:'Links lenken. Zum Driften dabei rechts „Handbremse“ halten.',
  actions:[['Space','Handbremse','␣']],mouseAxis:true,hintDuration:3.1,loss:'Im Meer gelandet',motor:'sawtooth',setup,reset,tick,draw});
