import * as T from 'three';
import {PI,TAU,sin,cos,min,max,pow,sqrt,abs,floor,vec,scene,random,clamp} from './engine.js';
import {paint,grid,mesh,mat,group,instances} from './art.js';

export function sandstone(seed,cols=14,rows=21,tones=[0x712b27,0xd66a35,0xf1ad6b]){
  const r=random(seed),streak=r(0,6),side=r(-.18,.18),cuts=[];
  for(let j=0;j<=rows;j++)cuts.push([r(.88,1.08),r(.75,1.04),r(-.033,.033)]);
  const [a,b,c]=tones.map(t=>new T.Color(t));
  return grid(cols,rows,(u,v,i,j)=>{
    const angle=u*TAU;
    const ring=cuts[j];
    const radius=(j===rows?0:1)*(.9+.12*cos(v*5+streak)-v*.24)*ring[0]*(1+.1*sin(angle*3+streak)+.06*cos(angle*8+v*5+streak));
    const h=(j===0||j===rows?v:v+ring[2]*.59+.025*cos(angle+streak)+.014*sin(angle*3+v*8));
    const color=a.clone().lerp(b,.62+.29*cos(h*42)+.18*sin(h*25)).lerp(c,j%7===3?.34:.068).multiplyScalar(ring[1]*r(.84,1.14));
    return [sin(angle)*radius+side*v,h,cos(angle)*radius,color];
  },false,true);
}

export function grainMap(seed=52,dune=true){
  const r=random(seed);
  return paint(512,512,(c,w,h)=>{
    const im=c.createImageData(w,h),a=im.data;
    for(let i=0;i<w*h;i++){
      const x=i%w,y=floor(i/w),s=TAU*x/w,t=TAU*y/h;
      const wave=sin(21*t+sin(s*2)*2.1+3*sin(t*.0+s*4+t*2)+sin(t*3+s)*1.3);
      const q=dune?193+12*wave+4*sin(5*s+t)+r(-26,26):164+16*sin(t*9)+36*sin(32*t+sin(2*s))+r(-41,41);
      a[4*i]=q;a[4*i+1]=q;a[4*i+2]=q;a[4*i+3]=255;
    }
    c.putImageData(im,0,0);
  });
}
