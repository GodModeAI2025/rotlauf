// Aufruf mit Playwright und installiertem Google Chrome. Optional als Argument einen Bilderordner angeben.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const output=process.argv[2],id=process.argv[3]||'Probe';
const url=pathToFileURL(path.resolve(__dirname,'index.html')).href;
const viewport={width:1152,height:648};
async function test(){
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try{
    const p=await browser.newPage({viewport});
    const errors=[],shots=[];
    p.on('pageerror',e=>{errors.push(e.message);console.error(String(e))});
    p.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.error(m.text().slice(0,800))}});
    // Nur der Animationstakt wird vorgegeben. Die Anwendung läuft mit ihren eigenen Regeln.
    await p.addInitScript(()=>{
      let queue=new Map(),num=0,t=1100;
      window.requestAnimationFrame=cb=>{queue.set(++num,cb);return num};
      window.cancelAnimationFrame=key=>queue.delete(key);
      window.stepFrames=n=>{
        while(n-->0){
          t+=1000/60;
          const jobs=queue;queue=new Map();
          for(const cb of jobs.values())cb(t);
        }
      };
    });
    await p.goto(url,{waitUntil:'load',timeout:45000});
    assert.deepEqual(errors,[]);
    const inspect=()=>p.evaluate(()=>{
      const e=document.getElementById('playfield');
      return {phase:document.body.dataset.state,frame:Number(e.dataset.frame||0),moment:e.dataset.moment||'',guide:document.getElementById('guide').textContent,hud:document.getElementById('hud').innerText.replaceAll(/\n+/g,' '),msg:document.querySelector('#flash:not([hidden])')?.textContent||'',title:document.querySelector('h1').innerText};
    });
    const advance=async n=>{
      for(let left=n;left>0;left-=120)await p.evaluate(k=>window.stepFrames(k),Math.min(120,left));
      assert.deepEqual(errors,[]);
    };
    const held=new Set();
    async function keys(...next){
      for(const k of [...held])if(!next.includes(k)){await p.keyboard.up(k);held.delete(k)}
      for(const k of next)if(!held.has(k)){await p.keyboard.down(k);held.add(k)}
    }
    const play=async(n,...list)=>{await keys(...list);await advance(n)};
    const click=async selector=>{
      const b=await p.locator(selector).first().boundingBox();assert.ok(b,selector);
      await p.mouse.click(b.x+b.width/2,b.y+b.height/2);
    };
    async function shot(tag=''){
      const point=await inspect();shots.push(point);
      console.log(shots.length,point.frame,point.phase,point.moment,point.hud.slice(0,110),point.msg);
      if(output){
        fs.mkdirSync(path.join(output,id),{recursive:true});
        await p.screenshot({path:path.join(output,id,String(shots.length).padStart(2,'0')+'.jpg'),quality:90});
      }
      if(tag)assert.equal(point.moment,tag);
      return point;
    }
    await advance(2);assert.equal((await shot()).phase,'intro');
    await click('#panels .primary');await advance(1);
    assert.equal((await inspect()).phase,'playing');
    await p.keyboard.press('p');await advance(2);assert.equal((await inspect()).phase,'paused');
    await p.keyboard.press('Escape');
    await route({p,play,advance,keys,shot,inspect,click});
    assert.equal(shots.length,12);
    assert.equal(shots.at(-1).phase,'ending');
    assert.ok(shots[3].guide.includes('Sand · 15 m'),shots[3].guide);
    assert.ok(shots[5].guide.includes('Drift · Doppelte Punkte'),shots[5].guide);
    assert.ok(shots[10].guide.includes('Links halten · Wasser in 8 m'),shots[10].guide);
    assert.ok(shots.filter(s=>s.moment).length>=2);
    assert.deepEqual(errors,[]);
    if(output)fs.writeFileSync(path.join(output,id,'fahrt.json'),JSON.stringify(shots,null,2)+'\n');
    await keys();await click('#panels .primary');await advance(2);
    const fresh=await inspect();assert.equal(fresh.phase,'playing');assert.equal(fresh.frame,2);
    // Überlappende Quellen dürfen sich erst beim letzten Loslassen ausschalten.
    const action=p.locator('#touch .action').first();
    if(await action.count()){
      const code=await action.getAttribute('data-key');
      await p.keyboard.down(code);await click('#touch .action');
      assert.ok(await action.evaluate(b=>b.classList.contains('pressed')),'Tastatur bleibt aktiv');
      await p.keyboard.up(code);
      assert.ok(!await action.evaluate(b=>b.classList.contains('pressed')));
      await p.mouse.down();await p.keyboard.down(code);await p.keyboard.up(code);
      assert.ok(await action.evaluate(b=>b.classList.contains('pressed')),'Zeiger bleibt aktiv');
      await p.mouse.up();
      assert.ok(!await action.evaluate(b=>b.classList.contains('pressed')));
    }
    if(typeof stress==='function')await stress({p,play,advance,keys,inspect,click});
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
}
test().catch(error=>{console.error(error);process.exitCode=1});


async function route({p,play,advance,shot,inspect,keys}){
  await play(47);await shot();
  await play(23);await play(48,'ArrowRight');await shot();
  await play(36,'ArrowRight');await shot();
  await play(39);await shot();
  await play(25,'Space','ArrowRight');await shot('markt');assert.ok(Number(await p.locator('#playfield').getAttribute('data-fragments'))>=12);assert.equal(await p.locator('#points').textContent(),'356');
  await play(14);await shot('markt');
  await play(39,'ArrowLeft');await shot();
  await play(31,'ArrowLeft');await shot();
  await play(90);await shot();
  await play(94,'ArrowRight');await shot();
  await play(154,'ArrowRight');await shot();
  assert.ok(+((await p.locator('#points').textContent()).replaceAll('.',''))>=356);
}

async function stress({p,play,advance,inspect,click,keys}){
  assert.equal(await p.locator('#playfield').getAttribute('data-fragments'),'0');
  await play(69);await play(84,'ArrowRight');await play(64);
  assert.equal(await p.locator('#points').textContent(),'178');
  await play(210,'ArrowRight');assert.equal((await inspect()).phase,'ending');
  await keys();await click('#panels .primary');await play(1320);
  assert.ok(parseInt(await p.locator('#dist').textContent())>500);
  assert.equal((await inspect()).phase,'playing');
}
