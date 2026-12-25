import * as T from 'three';
import {PI,TAU,sin,cos,min,max,ease,abs,mix,floor,clamp,smooth,vec,scene,random} from './engine.js';
import {paint,grid,mesh,mat,group,box,rod,bake,unlit} from './art.js';

export function track(length,heading,level=()=>0){
  // Numerische Integration entlang des Bogens. Alle Abstände sind Meter längs der Straße.
  const pathX=[0],pathZ=[0],step=.25;
  for(let i=1;i<=length/step+1;i++){
    const a=heading((i-.5)*step);
    pathX.push(pathX[i-1]+step*sin(a));pathZ.push(pathZ[i-1]-step*cos(a));
  }
  function point(d,x=0,y=0){
    const t=clamp(d,0,length),a=heading(t),i=floor(t/step),u=t/step-i;
    return vec(mix(pathX[i],pathX[i+1],u)+cos(a)*x+sin(a)*(d-t),
      level(d)+y,mix(pathZ[i],pathZ[i+1],u)+sin(a)*x-cos(a)*(d-t));
  }
  function place(obj,d,x=0,y=0,turn=0){
    obj.position.copy(point(d,x,y));obj.rotation.set(0,-heading(clamp(d,0,length))+turn,0);
    return obj;
  }
  function strip(parent,lo,hi,a,b,m,y=0,period=12,seg=1){
    const g=grid(1,Math.ceil((hi-lo)/seg),(u,v)=>{
      const d=mix(lo,hi,v);
      const side=k=>typeof k==='function'?k(d):k;
      return point(d,mix(side(a),side(b),u),typeof y==='function'?y(d):y).toArray();
    });
    const uv=g.attributes.uv;
    for(let i=0;i<uv.count;i++)uv.setY(i,uv.getY(i)*(hi-lo)/period);
    return mesh(parent,g,m,0,0,0,false);
  }
  return {point,strip,place,heading,level,curve:d=>(heading(d+1)-heading(d-1))*.5};
}

export function roadMap({stone=false,color='#3a4045',lines=true,wet=true,stripe='#e1ecdc',double=false,seed=24}={}){
  const r=random(seed);
  return paint(1024,1536,(c,w,h)=>{
    c.fillStyle=color;c.fillRect(0,0,w,h);
    if(stone){
      for(let j=-1;j<49;j++)for(let i=-1;i<=32;i++){
        c.fillStyle='hsl('+r(18,34)+' 9% '+r(31,52)+'%)';
        c.beginPath();c.roundRect(i*32+(j%2)*16+r(-1,1),j*32+r(-1,1),r(28,31),r(28,31),r(3,8));c.fill();
        c.strokeStyle='#cbb9aa77';c.lineWidth=1.5;c.stroke();
      }
    }else{
      for(let i=0;i<64;i++){
        let x=r(0,w),y=r(0,h),a=r(0,TAU);c.strokeStyle=r()<.8?'#12121c99':'#cab3a24d';
        c.lineWidth=r(.5,2.4);c.beginPath();c.moveTo(x,y);
        for(let l=0;l<r(10,48);l++){
          a+=r(-1,1);x+=r(1,11)*sin(a);y+=r(1,11)*cos(a);c.lineTo(x,y);
        }
        c.stroke();
      }
    }
    if(lines){
      c.fillStyle=stripe;
      if(double){for(let i of [-1,1])c.fillRect(w*.5+i*10-5,0,10,h)}
      else for(let y=0;y<1536;y+=384)for(let i of [.25,.5,.75])c.fillRect(w*i-5,y,10,170);
      for(let i of [.055,.945])c.fillRect(w*i,0,7,h);
    }
    for(let i=0;i<14500;i++){
      c.fillStyle=r()<.73?'#12131c53':'#f1deb61d';
      c.fillRect(r(0,w),r(0,h),r(.3,4),r(.4,14));
    }
    for(let i=0;i<150;i++){
      c.strokeStyle='rgba(6,7,10,'+r(.015,.083)+')';c.lineWidth=r(3,24);
      const x=r(0,w),y=r(-450,h);
      c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+r(-6,6),y+138,x+r(-47,47),y+r(154,670));c.stroke();
    }
    if(wet)for(let i=0;i<40;i++){
      c.fillStyle='#1926355c';c.beginPath();
      c.ellipse(r(0,w),r(0,h),r(3,59),r(12,101),r(-.27,.27),0,TAU);c.fill();
    }
    const im=c.getImageData(0,0,w,h);
    for(let i=0;i<im.data.length;i+=4){
      const v=r(-21,21);
      im.data[i]+=v;im.data[i+1]+=v;im.data[i+2]+=v;
    }
    c.putImageData(im,0,0);
  });
}
