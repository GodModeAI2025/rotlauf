import * as T from 'three';
import {PI,TAU,sin,cos,min,max,vec,scene} from './engine.js';
import {mesh,mat,group,box,rod,bake,unlit,loft,loftGeo,disc,torus,orb,shade,paint,label,glow,tube} from './art.js';

const tire=mat(0x191b21,{roughness:.97}),hub=mat(0xa6aaad,{metalness:.61,roughness:.34});
export function wheel(parent,side,x,y,z,r=.34,width=.22,spokes=6){
  const node=group(parent,x,y,z),unit=group(node);
  unit.rotation.y=side*PI/2;
  const wall=disc(unit,tire,r,width,0,0,0,20);wall.rotation.x=PI/2;
  const chrome=disc(unit,hub,r*.65,.024,0,0,width*.5,14);chrome.rotation.x=PI/2;
  disc(unit,tire,r*.51,.026,0,0,width*.5,14).rotation.x=PI/2;
  for(let i=0;i<spokes;i++){
    const a=TAU*i/spokes;
    const o=box(unit,hub,.043,r*.52,.032,sin(a)*r*.31,cos(a)*r*.31,width*.54);o.rotation.z=-a;
  }
  disc(unit,hub,r*.19,.043,0,0,width*.55,9).rotation.x=PI/2;
  return node;
}
const library=new Map();
export function sedan(parent,color=0x284569,cab=false){
  const key=color+'-'+cab;
  if(!library.has(key)){
    const shell=new T.Group();
    const coat=mat(color,{roughness:.34,metalness:.21});
    const glass=mat(0x193246,{roughness:.14,metalness:.37}),trim=mat(0x242830);
    function body(m,rings){
      const o=mesh(shell,loftGeo(rings,18),m);
      o.rotation.x=-PI/2;
      return o;
    }
    body(coat,[[-2.25,0,0,0,.59],[-2.21,.86,.27,0,.6],[-1.95,1.04,.36,0,.64],[-.9,1.04,.38,0,.64],[.55,1.01,.36,0,.63],[1.84,1.04,.34,0,.62],[2.12,.93,.27,0,.61],[2.24,0,0,0,.57]]);
    body(glass,[[-1.77,.67,.05,0,.89],[-1.08,.88,.356,0,1.02],[-.71,.89,.438,0,1.048],[.37,.884,.442,0,1.04],[1.13,.91,.094,0,.945],[1.3,0,0,0,.89]]);
    body(coat,[[-1.19,.51,.023,0,1.33],[-.71,.69,.113,0,1.398],[.38,.68,.125,0,1.38],[.55,.61,.062,0,1.36]]);
    const lamp=unlit(0xfff8d7,{toneMapped:false}),tail=unlit(0xff3924,{toneMapped:false});
    for(const s of [-1,1]){
      rod(shell,coat,vec(s*.81,.82,1.67),vec(s*.59,1.38,.77),.082);
      rod(shell,trim,vec(s*.87,1.01,.28),vec(s*.65,1.4,.28),.046);
      rod(shell,coat,vec(s*.84,.92,-1.23),vec(s*.58,1.41,-.41),.057);
      orb(shell,coat,.13,.076,.08,s*.99,1,-.79,9);
      box(shell,hub,.035,.038,.21,s*.997,.756,.32);
      box(shell,trim,.04,.055,2.1,s*.98,.48,0);
      for(const end of [-1,1])wheel(shell,s,s*.93,.345,end*1.41);
      box(shell,tail,.519,.139,.065,s*.613,.757,2.14);
      box(shell,lamp,.454,.126,.093,s*.628,.721,-2.083);
    }
    box(shell,trim,1.79,.138,.14,0,.367,2.06);
    box(shell,trim,1.72,.092,.149,0,.401,-2.067);
    box(shell,hub,.77,.038,.128,0,.84,2.137);
    box(shell,unlit(0xffdca1),.43,.167,.041,0,.63,2.232);
    for(let i=0;i<6;i++)box(shell,trim,.021+.005*(i%2),.079,.012,(i-2.5)*.056,.63,2.255);
    for(const s of [-1,1])glow(shell,0xff2411,.966,.54,s*.613,.757,2.214,.47);
    if(cab){
      box(shell,trim,.76,.19,.24,0,1.596,.03);
      for(const s of [-1,1]){
        box(shell,unlit(0xffce44),.66,.125,.02,0,1.602,s*.153);
        for(let i=0;i<4;i++)box(shell,trim,.026,.067,.013,-.27+i*.05,1.602,s*.169);
        for(let i=0;i<14;i++)box(shell,trim,.035,.076,.088,s*1.016,.677+(i%2)*.076,i*.092-.71);
      }
    }
    bake(shell);
    shade(shell,3.54,7,0,.015,0,.87);library.set(key,shell);
  }
  const car=library.get(key).clone();parent.add(car);return car;
}

export function sport(parent){
  const rig=group(parent),body=group(rig),accents=group(body);
  const red=mat(0xeb161b,{roughness:.225,metalness:.32}),black=mat(0x171625,{roughness:.49}),
    pane=mat(0x26415d,{roughness:.13,metalness:.53}),hot=unlit(0xff3519,{toneMapped:false}),steel=mat(0xcecdd2,{metalness:.56,roughness:.28});
  // Die Konturen folgen der Silhouette von Heck, hinterem Radlauf, Dach und Motorhaube.
  const stations=[
    [2.26,.84,.83,.68,.39],[2.19,1.005,.92,.79,.32],[2,1.057,.94,.87,.29],
    [1.71,1.112,.94,.94,.27],[1.44,1.139,.94,.974,.255],[1.1,1.086,.929,.92,.241],
    [.76,1.029,.934,.836,.23],[.25,1.001,.93,.788,.23],[-.44,1.016,.87,.791,.24],
    [-.86,1.063,.85,.803,.249],[-1.16,1.105,.817,.86,.265],[-1.48,1.128,.781,.918,.26],
    [-1.76,1.086,.733,.871,.242],[-2.08,.973,.61,.725,.216],[-2.26,.824,.52,.56,.235]
  ];
  const section=[
    [0,0],[.85,0],[.976,.105],[1,.52],[1,.81],[.973,1],[.799,1.032],[.671,1.025],[.389,1.01],[0,1.006]
  ];
  const geometry=new T.BufferGeometry();
  const sculpt=stations.map(([z,w,h,edge,b])=>{
    const row=section.map(([x,k])=>[x*w,b+(edge+(h-edge)*(1-Math.min(1,x/.87)**3)-b)*k,z]);
    return [...row,...row.slice(0,-1).reverse().map(([x,y,z])=>[-x,y,z])];
  });
  const rows=[sculpt[0].map(()=>[0,.62,2.274]),...sculpt,sculpt.at(-1).map(()=>[0,.4,-2.27])];
  const points=[],uv=[],faces=[],stride=rows[0].length;
  rows.forEach((row,j)=>row.forEach((p,i)=>{
    const a=j*stride+i,b=a+1;
    points.push(...p);uv.push(i/(stride-1),j/rows.length);
    if(i<stride-1&&j<rows.length-1)faces.push(a,a+stride,b,b,a+stride,b+stride);
  }));
  geometry.setAttribute('position',new T.Float32BufferAttribute(points,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geometry.setIndex(faces);geometry.computeVertexNormals();
  const skin=mesh(body,geometry,red);
  const original=geometry.attributes.position.array.slice();
  const glass=loft(accents,pane,[[-1.49,.62,.06,0,.905],[-1.24,.787,.17,0,.903],[-.57,.839,.337,0,1.005],[.26,.797,.37,0,.994],[.68,.756,.257,0,.977],[1.184,.792,.064,0,.85]],24);
  glass.rotation.x=-PI/2;
  const roof=loft(accents,red,[[-.669,.475,.018,0,1.31],[-.54,.668,.067,0,1.305],[.15,.648,.069,0,1.321],[.411,.583,.042,0,1.299]],22);
  roof.rotation.x=-PI/2;
  const tires=[];
  for(const s of [-1,1]){
    for(const z of [-1.438,1.49])tires.push(wheel(rig,s,s*1.013,.395,z,.392,.321,9));
    tube(accents,red,[vec(.745*s,.924,1.47),vec(.714*s,1.13,.97),vec(.63*s,1.29,.43),vec(.57*s,1.318,-.21),vec(.761*s,.85,-1.16)],.054,9);
    tube(accents,black,[vec(.88*s,.91,1.26),vec(1*s,.805,.8),vec(1.014*s,.75,.2),vec(.985*s,.745,-.75)],.02);
    rod(accents,red,vec(.83*s,.781,-.72),vec(1.16*s,.888,-.694),.045);
    orb(accents,red,.123,.068,.084,s*1.16,.914,-.69);
    orb(accents,pane,.108,.049,.034,s*1.158,.911,-.628);
    box(accents,black,.023,.051,1.87,s*1.027,.255,0);
    box(accents,black,.034,.077,.82,s*1.027,.582,.617);
    for(let i=0;i<2;i++){
      const rear=vec(s*(.55+i*.253),.687,2.244);
      disc(accents,black,.129,.072,...rear.toArray(),19).rotation.x=PI/2;
      torus(accents,hot,.096,.018,rear.x,rear.y,2.285);
      glow(body,0xff1210,.372,.295,rear.x,rear.y,2.319,.69);
    }
    box(accents,unlit(0xfff8cc),.43,.055,.047,s*.701,.59,-2.191).rotation.y=-s*.32;
    disc(accents,steel,.091,.18,s*.637,.288,2.183,15).rotation.x=PI/2;
    disc(accents,black,.076,.188,s*.637,.288,2.186,15).rotation.x=PI/2;
    box(accents,black,.042,.18,.19,s*.727,.966,2.02).rotation.x=.26;
  }
  box(accents,black,1.92,.109,.106,0,.359,2.23);
  box(accents,black,2.061,.043,.239,0,1.064,2.018).rotation.x=-.14;
  for(let i=0;i<9;i++)box(accents,black,.042,.114,.21,(i-4)*.11,.256,2.219);
  box(accents,hot,1.934,.022,.021,0,.821,2.226);
  const tag=paint(360,116,(c,w,h)=>{
    c.fillStyle='#061621';c.fillRect(0,0,w,h);c.fillStyle='#ffde71';c.font='900 72px Helvetica';c.textAlign='center';c.fillText('ROTL  04',180,84);
  },false);
  label(body,unlit(0xffffff,{map:tag,toneMapped:false}),.531,.168,0,.612,2.282);
  bake(accents);
  shade(rig,5.51,9.12,0,.041,0,.92);
  function dent(side,where,severity){
    const p=skin.geometry.attributes.position;
    for(let i=0;i<p.count;i++){
      const dx=original[3*i]-side,delta=original[3*i+2]-where;
      const weight=Math.exp(-(dx*dx*4+delta*delta*1.31));
      const amount=severity*weight;
      p.setX(i,original[3*i]-side*Math.min(.255,Math.abs(p.getX(i)-original[3*i])+amount));
      p.setY(i,original[3*i+1]-Math.min(.194,original[3*i+1]-p.getY(i)+amount*(.61+.28*Math.sin(i*84))));
    }
    p.needsUpdate=true;geometry.computeVertexNormals();
  }
  return {rig,body,tires,dent,repair(){
    geometry.attributes.position.array.set(original);geometry.attributes.position.needsUpdate=true;geometry.computeVertexNormals();
  }};
}

export function pickup(parent){
  const rig=group(parent),body=group(rig),plate=group(body);
  const red=mat(0xe52622,{metalness:.18,roughness:.32}),rubber=mat(0x171622),metal=mat(0x808297,{roughness:.24,metalness:.52});
  const glass=mat(0x232639,{roughness:.16,metalness:.42}),brake=unlit(0xff3727,{toneMapped:false});
  const drive=loft(plate,red,[[-2.8,.798,.298,0,.786],[-2.73,1.116,.467,0,.824],[-2.4,1.21,.471,0,.852],[-1.78,1.192,.458,0,.876],[.36,1.149,.507,0,.891],[1.68,1.211,.516,0,.916],[2.52,1.139,.466,0,.909],[2.67,.898,.334,0,.88]],22);
  drive.rotation.x=-PI/2;
  const cab=loft(plate,glass,[[-.55,.91,.419,0,1.583],[-.44,1.07,.59,0,1.625],[.99,1.044,.551,0,1.594],[1.68,1.048,.092,0,1.354]],20);
  cab.rotation.x=-PI/2;
  const top=loft(plate,red,[[-.657,.772,.049,0,2.1],[-.569,.981,.128,0,2.111],[.894,.975,.123,0,2.101],[1.142,.869,.043,0,2.051]],20);
  top.rotation.x=-PI/2;
  box(plate,glass,1.81,.591,.128,0,1.766,.516);
  box(plate,red,2.23,.16,2.493,0,.969,1.527);
  box(plate,rubber,1.932,.126,2.041,0,1.282,1.57);
  for(let i=0;i<9;i++)box(plate,metal,.038,.038,1.94,(i-4)*.204,1.354,1.577);
  box(plate,red,2.197,.672,.158,0,1.081,2.729);
  box(plate,metal,2.363,.143,.27,0,.611,2.688);
  box(plate,rubber,1.894,.065,.185,0,1.413,2.713);
  box(plate,rubber,.463,.084,.048,0,1.246,2.814);
  const marker=paint(300,94,(ctx,w,h)=>{
    ctx.fillStyle='#192136';ctx.fillRect(0,0,w,h);
    ctx.font='900 62px Helvetica';ctx.textAlign='center';ctx.fillStyle='#dfedca';ctx.fillText('V  05',150,69);
  },false);
  label(body,unlit(0xffffff,{map:marker,toneMapped:false}),.54,.169,0,.94,2.814);
  box(plate,rubber,2.023,.46,.115,0,.873,-2.628);
  box(plate,metal,2.249,.14,.196,0,.531,-2.6);
  box(plate,brake,.64,.06,.053,0,2.114,.667);
  const tires=[];
  for(const s of [-1,1]){
    box(plate,red,.213,.48,2.17,1.015*s,1.191,1.552);
    box(plate,rubber,.217,.045,2.16,1.017*s,1.446,1.567);
    box(plate,red,.164,.893,.222,.966*s,1.651,.479);
    rod(plate,red,vec(.931*s,2.056,-.934),vec(1.054*s,1.225,-1.628),.085);
    box(plate,red,.182,.496,1.568,1.049*s,1.059,-.491);
    box(plate,metal,.118,.053,.349,1.156*s,1.179,.042);
    rod(plate,rubber,vec(1.021*s,1.444,-1.271),vec(1.343*s,1.523,-1.153),.064);
    box(plate,rubber,.255,.241,.124,s*1.351,1.587,-1.154);
    rod(plate,metal,vec(1.153*s,.442,-.98),vec(1.153*s,.442,1.036),.051);
    box(plate,brake,.221,.442,.132,s*.979,1.103,2.821);
    box(plate,unlit(0xffc583),.22,.087,.134,s*.979,1.094,2.826);
    glow(body,0xff2208,1.14,1.42,s*.981,1.101,2.923,.78);
    box(plate,unlit(0xffffd6),.42,.237,.16,s*.831,1.066,-2.696);
    for(const z of [-1.742,1.728]){
      const arc=[];
      for(let j=0;j<=12;j++)arc.push(vec(s*1.13,.53+.638*sin(j*PI/12),z+.668*cos(j*PI/12)));
      tube(plate,rubber,arc,.11,6,12);
      const tire=wheel(rig,s,s*1.087,.531,z,.529,.381,7);tires.push(tire);
      for(let k=0;k<16;k++){
        const a=k*TAU/16;box(tire,rubber,.346,.109,.063,0,.512*sin(a),.512*cos(a)).rotation.x=-a;
      }
      bake(tire);
    }
    const rack=tube(plate,metal,[vec(s*.81,1.402,.814),vec(s*.843,2.194,.79),vec(s*.743,2.33,.79),vec(0,2.33,.79)],.05);
    for(let i=0;i<2;i++){
      const lamp=disc(plate,metal,.112,.12,s*(.291+i*.352),2.402,.798,11);
      lamp.rotation.x=PI/2;
    }
  }
  bake(plate);shade(rig,4.59,8.08,0,.072,0,.76);
  return {rig,body,tires};
}
