import * as T from 'three';
import {PI,TAU,sin,cos,min,max,sqrt,cos as cs,pow,abs,floor,vec,scene,random,clamp} from './engine.js';
import {paint,grid,mesh,mat,group,instances,noiseMap} from './art.js';

export function palms(parent,list,seed=93){
  const r=random(seed);
  const trunk=grid(9,43,(u,v,i,j)=>{
    const a=TAU*u,t=(1-v*.57)*(.421+(j%3)*.029+.014*sin(3*a+v*64));
    return [t*cos(a)+.98*v*v,v*9.7+.036*cos(a*3+v*62),t*sin(a),new T.Color(j%3===0?0x89553a:0xc78652).multiplyScalar(r(.68,1.3))];
  },true,true);
  instances(parent,trunk,mat(0xffffff,{vertexColors:true}),list.length,(o,i)=>{
    const [x,y,z,k,a]=list[i];o.position.set(x,y,z);o.scale.setScalar(k);o.rotation.y=a;
  });
  const leaf=grid(4,26,(u,v,i,j)=>{
    const h=(u-.5)*2,w=sin(v*PI)**.63*(j%3===0?.85:1)*.66;
    return [h*w,v*2.7-v*v*4.3-h*h*w*.48,v*4.08+.36*abs(h)*w,new T.Color(i===2?0xa9d559:0x408837).multiplyScalar(r(.75,1.23))];
  },false,true);
  instances(parent,leaf,mat(0xffffff,{vertexColors:true,side:T.DoubleSide}),list.length*13,(o,i)=>{
    const [x,y,z,k,a]=list[floor(i/13)];
    o.position.set(x+.98*cos(a)*k,y+9.52*k,z-.98*sin(a)*k);
    o.rotation.set(-.23+(i%3)*.35,i*2.4+a,r(-.23,.23),'YXZ');
    o.scale.setScalar(r(.68,1.1)*k);
    return new T.Color().setHSL(r(.202,.28),.53,r(.51,.73));
  });
}
export function shallows(parent,x,y,z,width,length){
  const texture=noiseMap();texture.colorSpace=T.NoColorSpace;
  const m=new T.ShaderMaterial({
    uniforms:{tex:{value:texture},clock:{value:0}},side:T.DoubleSide,
    vertexShader:`
      varying vec3 pos;
      varying vec2 coord;
      uniform float clock;
      void main(){
        coord=uv;
        pos=position;
        pos.y+=.13*sin(pos.x*1.6+pos.z*.26+clock*3.)+.09*cos(pos.x*.57+pos.z*.64-clock*2.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
      }
    `,
    fragmentShader:`
      uniform float clock;
      uniform sampler2D tex;
      varying vec3 pos;
      varying vec2 coord;
      void main(){
        float n=texture2D(tex,vec2(pos.x*.053,pos.z*.038-clock*.047)).r;
        float rip=texture2D(tex,vec2(pos.x*.59+n*.2,pos.z*.072-clock*.13)).r;
        float line=pos.x+.71*sin(pos.z*.71+clock*2.)+.82*n;
        vec3 col=mix(vec3(.02,.84,.69),vec3(.009,.17,.425),smoothstep(.0,.48,coord.x+n*.06));
        col*=.52+.46*n+.49*rip;
        col+=smoothstep(.648,.79,rip*.73+n*.27)*.9;
        col+=(1.-smoothstep(.61,3.8,line+1.4*rip))*(.33+rip*1.3);
        col+=.42*max(0.,cos(line*1.33+clock*2.1)-.77)*(1.-smoothstep(.32,.67,coord.x));
        col=mix(col,vec3(.64,.86,1.),smoothstep(.42,1.,coord.x));
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `});
  const ocean=mesh(parent,grid(69,100,(u,v)=>[u*width,0,v*length]),m,x,y,z,false);
  return t=>m.uniforms.clock.value=t;
}
