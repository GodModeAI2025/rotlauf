import * as T from 'three';
import {PI,TAU,sin,cos,min,max,floor,vec,scene,random} from './engine.js';
import {paint,grid,mesh,mat,group,box,rod,bake,unlit,disc,torus,label,shade,orb,glow} from './art.js';

export function brick(seed,wall='#693d37',night=true){
  const r=random(seed);
  return paint(512,1024,(c,w,h)=>{
    c.fillStyle=wall;c.fillRect(0,0,w,h);
    for(let j=0;j<205;j++){
      for(let i=-1;i<22;i++){
        c.fillStyle=r()<.5?'#0000001f':'#e5dcc429';
        c.fillRect(i*24+(j%2)*12,5*j,23.3,4.35);
      }
    }
    const colors=night?['#ffbf6a','#f7a94b','#9dc6e3','#ffe8a9']:['#838c88','#8a9dba','#e3c18f'];
    for(let j=0;j<10;j++)for(let i=0;i<6;i++){
      const x=18+i*85,y=13+102*j,lit=r()<(night?.59:.22);
      c.fillStyle='#211c23ba';c.fillRect(x-4,y-4,56,79);
      c.fillStyle='#ac8d7666';c.fillRect(x-6,y-6,60,8);
      c.fillStyle=lit?colors[floor(r(0,colors.length))]:night?'#1c2436':'#546276';
      c.fillRect(x,y,48,70);
      const veil=c.createLinearGradient(0,y,0,y+73);
      veil.addColorStop(0,'#1c16275a');veil.addColorStop(.28,'#221b310f');veil.addColorStop(1,'#130d23bc');
      c.fillStyle=veil;c.fillRect(x,y,48,70);
      c.fillStyle='#281c2e55';c.beginPath();c.moveTo(x,y);c.lineTo(x+10,y+11);c.lineTo(x+10,y+59);c.lineTo(x,y+70);c.fill();
      if(lit){
        if(r()<.73){
          c.fillStyle='#4b3148aa';c.fillRect(x+32,y+29,11,40);
          c.fillRect(x+2,y+52,30,6);c.fillRect(x+8,y+56,3,14);
          c.fillRect(x+12,y+24,2,28);
          c.fillStyle='#fff4c2';c.beginPath();c.ellipse(x+13,y+24,7,5,0,0,TAU);c.fill();
        }
        if(r()<.6){
          c.fillStyle='#f8b8647d';c.fillRect(x,y,48,r(6,54));
        }
      }
      c.fillStyle='#1718229c';c.fillRect(x+22,y,3,70);c.fillRect(x,y+29,48,3);
      c.fillStyle='#c0b59b95';c.fillRect(x-5,y+70,58,4);c.fillStyle='#100b1891';c.fillRect(x-5,y+74,58,3);
    }
    for(let i=0;i<210;i++){
      c.fillStyle='#140d1414';c.fillRect(r(0,w),r(0,h),r(2,8),r(13,225));
    }
  });
}
const bricks=new Map();
export function walls(night=true){
  if(bricks.has(night))return bricks.get(night);
  const a=['#824f42','#6d5753','#655557','#a98369','#665453','#4f535d'].map((col,i)=>{
    const map=brick(19+i,col,night);
    return mat(0xe9ebfd,{map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:night?.99:.12,bumpMap:map,bumpScale:.14,roughness:.74});
  });
  bricks.set(night,a);return a;
}
export function tower(parent,m,w,h,d,x=0,y=0,z=0,tank=false){
  const trim=mat(0x55474a),g=group(parent,x,y,z);
  box(g,m,w,h,d,0,h*.5,0);
  box(g,trim,w+.35,.42,d+.36,0,h,0);
  box(g,trim,w+.06,.21,d+.07,0,h-1,0);
  box(g,trim,w+.43,.29,d+.42,0,.24,0);
  if(tank){
    const support=mat(0x403031),wood=mat(0x86422e);
    for(const a of [-1,1])for(const b of [-1,1])rod(g,support,vec(a*1.52,h,b*1.52),vec(a*1.12,h+2.7,b*1.12),.11);
    disc(g,wood,1.9,3.8,0,h+4.45,0,15);
    disc(g,trim,2.1,1.34,0,h+7,0,16,.035);
    for(let j=0;j<3;j++)disc(g,trim,1.94,.09,0,h+3+j*1.39,0);
  }
  return g;
}
export function ladder(parent,x,y,z,levels=5){
  const m=mat(0x211c27),g=group(parent,x,y,z);
  for(let j=0;j<levels;j++){
    const h=j*3.1,s=j%2?1:-1;
    box(g,m,5,.12,1,0,h,.52);box(g,m,5,.07,.07,0,h+.89,1);
    for(let i=0;i<13;i++)box(g,m,.033,.89,.036,(i-6)*.41,h+.45,1);
    for(let i=0;i<10;i++)box(g,m,.33,.083,.56,s*(i*.295-1.42),h+i*.31,.53);
    rod(g,m,vec(-s*1.42,h+.86,.81),vec(s*1.55,h+3.96,.81),.052);
  }
  return g;
}

export const palette=['#ff3455','#10e3da','#ff8848','#805aff','#ffcc44','#158efb'];
const signCache=new Map();
export function sign(title,k,large=false){
  const key=title+large;if(signCache.has(key))return signCache.get(key);
  const tint=palette[k%6];
  const tex=paint(768,large?576:160,(c,w,h)=>{
    const a=c.createLinearGradient(0,h,w,0);
    a.addColorStop(0,'#100d24');a.addColorStop(1,tint);
    c.fillStyle=large?a:'#171621';c.fillRect(0,0,w,h);
    if(large){
      c.save();c.translate(495,203);
      for(let i=15;i>0;i--){
        c.fillStyle=i%2?tint:'#fff7dd';c.beginPath();c.arc(0,0,16*i,0,TAU);c.fill();c.translate(-1.7,2.1);
      }
      c.restore();c.fillStyle='#160f38';
      for(let j=0;j<2;j++){
        c.beginPath();c.moveTo(0,h);
        for(let i=0;i<=w;i+=8)c.lineTo(i,288+38*sin(i*.017+j*3)+.2*i*(j?1:-.24));
        c.lineTo(w,h);c.fill();c.fillStyle=tint;
      }
    }
    c.lineWidth=7;c.strokeStyle=tint;c.strokeRect(9,8,w-18,h-16);
    c.fillStyle=large?'#fff9ed':tint;c.textAlign=large?'left':'center';
    c.font='900 '+(large?142:91)+'px "Arial Black", sans-serif';
    c.fillText(title,large?37:w/2,large?h-68:110,w-60);
    if(large){
      c.font='800 44px Helvetica';c.fillStyle='#fff6d2';c.fillText('NY   /   0'+(k+1),39,70);
      c.fillStyle='#12112228';for(let j=0;j<h;j+=5)c.fillRect(0,j,w,1.6);
    }
  },false);
  const m=unlit(0xffffff,{map:tex,toneMapped:false});
  signCache.set(key,m);return m;
}
const displayCache=new Map();
function display(k){
  if(displayCache.has(k))return displayCache.get(k);
  const r=random(k+330);
  const map=paint(768,220,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2d2125');g.addColorStop(.4,'#ffb05f');g.addColorStop(1,'#55302a');
    c.fillStyle=g;c.fillRect(0,0,w,h);
    for(let i=0;i<5;i++){
      const x=i*154;
      c.fillStyle='#563932c5';c.fillRect(x+12,63,131,125);
      for(let j=0;j<3;j++){
        for(let l=0;l<11;l++){
          c.fillStyle=r()<.45?palette[(k+l)%6]:'#efcc8d';
          const a=r(8,28);c.fillRect(x+16+11*l,99+j*37-a,8,a);
        }
        c.fillStyle='#2d2031';c.fillRect(x+12,99+j*37,132,7);
      }
      c.fillRect(x+75,0,2,45);c.fillStyle='#ffeed1';c.beginPath();c.ellipse(x+76,44,21,6,0,0,TAU);c.fill();
      if(k%3===0){
        c.fillStyle='#322128';c.fillRect(x+4,56,149,137);
        for(let l=0;l<3;l++){
          c.fillStyle='#ae704c';c.fillRect(x+20+l*42,139,8,62);
          c.fillStyle='#f7c791';c.beginPath();c.ellipse(x+24+l*42,139,19,7,0,0,TAU);c.fill();
        }
        c.fillStyle='#e7ae65';c.fillRect(x+26,72,97,46);
        c.fillStyle='#472334';c.fillRect(x+29,75,91,40);
        c.font='900 23px Helvetica';c.fillStyle='#ffecb8';c.fillText('OPEN',41+x,104);
      }else if(k%3===1&&i%2){
        c.fillStyle='#271f31';c.fillRect(x,54,154,166);
        c.fillStyle=palette[k%6];c.font='900 38px Helvetica';c.fillText('0'+(k+1),x+35,130,94);
        c.fillStyle='#d2a488';c.fillRect(x+8,69,137,2);c.fillRect(x+8,164,137,2);
      }else if(r()<.59){
        c.fillStyle='#291929ce';c.fillRect(x,141,154,79);
        c.fillStyle='#ffb244';c.fillRect(x,153,154,4);
      }
      c.fillStyle='#24173555';c.fillRect(x,0,13,220);
    }
    c.fillStyle='#fff4c537';
    for(let j=-1;j<5;j++){
      c.beginPath();c.moveTo(187*j,0);c.lineTo(187*j+79,0);c.lineTo(187*j+166,h);c.lineTo(187*j+86,h);c.fill();
    }
  },false);
  const m=unlit(0xe4ddca,{map});displayCache.set(k,m);return m;
}
export function shop(parent,w,name,k){
  const frame=mat(0x272732),canopy=mat(palette[k%6]);
  box(parent,frame,w,4.3,16,0,2.15,-8);
  box(parent,frame,w+.2,.29,.72,0,4.11,.25);
  label(parent,display(k),w*.96,2.64,0,1.55,.052);
  for(let i=-2;i<=2;i++){
    box(parent,frame,.089,2.59,.06,i*w*.192,1.55,.067);
    box(parent,frame,w*.18,.167,.07,i*w*.192,.44,.067);
  }
  box(parent,canopy,w*.98,.2,1.38,0,2.9,.61).rotation.x=.12;
  label(parent,sign(name,k),w*.93,1.09,0,3.68,.04);
}
