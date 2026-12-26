// Start, Tastatur, Pause und Einladungsdialog. Der Sololauf lädt keine fremden Dateien.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {pathToFileURL}=require('node:url');
const engines=require('playwright'),assert=require('node:assert/strict');
const slug=require('./package.json').name,pageFile=path.join(__dirname,'index.html');
const html=fs.readFileSync(pageFile),wood=slug==='holzschlag';
const sha256=require('node:crypto').createHash('sha256').update(html).digest('hex');
const results={slug,sha256,checks:[]};
async function check(p,url,engine){
  const outside=[],errors=[];
  p.setDefaultTimeout(7500);
  p.on('pageerror',e=>errors.push(String(e).slice(0,200)));
  p.on('request',req=>{if(req.url()!==url&&!req.url().startsWith('data:'))outside.push(req.url().split('?')[0])});
  p.on('websocket',()=>outside.push('WebSocket'));
  await p.addInitScript(()=>{
    const next=requestAnimationFrame.bind(window);
    let count=0;
    window.requestAnimationFrame=fn=>{count++;return next(fn)};
    window.isPaused=async()=>{
      await new Promise(next);const start=count;
      await new Promise(next);await new Promise(next);
      return start===count;
    };
  });
  await p.goto(url,{waitUntil:'load',timeout:45000});
  if(errors.length)throw Error(errors.join('\n'));
  await p.locator(wood?'#problem':'#curtain').waitFor({state:'hidden',timeout:15000});
  const accessibility={};
  if(engine==='chromium'&&url.startsWith('http')){
    await p.evaluate(require('axe-core').source);
    const audit=async state=>{
      accessibility[state]=await p.evaluate(async()=>{
        const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});
        return r.violations.map(v=>[v.id,v.nodes.slice(0,6).map(n=>n.target.join(','))]);
      });
    };
    await audit('start');p.audit=audit;
  }
  await p.locator(wood?'#online':'[data-online]').click();
  await p.locator('#duo[open][data-step="setup"]').waitFor();
  if(p.audit)await p.audit('online');
  await p.keyboard.press('Escape');
  await p.locator('#duo[open]').waitFor({state:'detached'});
  if(!wood){
    await p.locator('#controls').click();
    assert.ok(await p.locator('#slot dd').count()>=2);
    assert.equal(await p.locator('body').getAttribute('data-state'),'controls');
    if(p.audit)await p.audit('controls');
    await p.keyboard.press('Escape');
    await p.locator('body[data-state=intro]').waitFor();
    await p.locator('#panels .primary').click();
    const action=p.locator('#touch [data-key]').first();
    if(await action.count()){
      const code=await action.getAttribute('data-key');
      await p.keyboard.down(code);
      assert.ok(await action.evaluate(b=>b.classList.contains('pressed')));
      await p.keyboard.up(code);
      assert.ok(await action.evaluate(b=>!b.classList.contains('pressed')));
    }
    await p.keyboard.down('ArrowLeft');
    await p.waitForFunction(()=>Number(document.querySelector('#playfield').dataset.frame)>=6);
    await p.keyboard.up('ArrowLeft');await p.keyboard.press('p');
    await p.locator('body[data-state=paused]').waitFor();
    assert.ok(await p.evaluate(()=>isPaused()),'Keine Bildschleife in der Pause');
    const frame=await p.locator('#playfield').getAttribute('data-frame');
    if(p.audit)await p.audit('pause');
    await p.keyboard.press('Escape');
    await p.locator('body[data-state=playing]').waitFor();
    await p.waitForFunction(f=>Number(document.querySelector('#playfield').dataset.frame)>Number(f),frame);
  }else{
    await p.locator('#world').focus();await p.keyboard.press('Space');
    await p.locator('#world[data-pieces="2"]').waitFor();
    await p.locator('#undo').click();
    await p.locator('#world[data-pieces="1"]').waitFor();
  }
  assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);
  const mode=url.startsWith('file')?'Datei':'HTTP';
  console.log(slug,engine,mode,JSON.stringify(accessibility));
  return {engine,mode,version:p.context().browser().version(),accessibility};
}
async function touchLayout(b){
  const p=await b.newPage({offline:true,hasTouch:true,isMobile:true,viewport:{width:1024,height:1180}});
  try{
    const cdp=await p.context().newCDPSession(p);
    await p.goto(pathToFileURL(pageFile).href);
    await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{left:59,right:59,bottom:20}});
    await p.setViewportSize({width:852,height:283});
    await p.locator('#panels .primary').waitFor();
    assert.ok(await p.locator('#panels .primary,#panels [data-online],#aside').evaluateAll(elements=>elements.every(el=>{
      const r=el.getBoundingClientRect();
      return !r.width||r.left>=58&&r.right<=794&&r.top>=0&&r.bottom<=264;
    })),'Starttasten und Hinweis müssen über dem unteren Rand liegen');
    await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{}});
    await p.setViewportSize({width:1024,height:1180});
    await p.locator('#panels .primary').tap();
    await p.locator('body[data-state=playing]').waitFor();
    for(const [width,height] of [[1024,1180],[1366,937],[844,390],[568,320],[480,320],[420,440],[375,500],[320,568],[852,283]]){
      if(width===852)await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{left:59,right:59,bottom:20}});
      await p.setViewportSize({width,height});
      const hits=await p.evaluate(async()=>{
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        const blocked=[],badge=document.querySelector('#duoBadge');
        if(innerWidth===852){
          // Beim Drehen wechselt der Displayausschnitt die Seite.
          for(const el of document.querySelectorAll('#stick,#touch button,#gameTools button,#hud button,#hud .item,#mission,.road')){
            const r=el.getBoundingClientRect();
            if(r.width&&(r.left<58||r.right>794))blocked.push(['Rand',el.id||el.className]);
          }
        }
        // Nur den Platzbedarf simulieren. Die echte Verbindung prüft online-test.cjs.
        badge.textContent='Zu zweit · Platz 2';
        for(const hint of [document.querySelector('#coach'),badge]){
          badge.hidden=hint!==badge;
          const a=hint.getBoundingClientRect();
          for(const el of document.querySelectorAll('#stick,#touch button,#gameTools button,#hud button')){
            const r=el.getBoundingClientRect();
            if(Math.min(a.right,r.right)-Math.max(a.left,r.left)>1&&Math.min(a.bottom,r.bottom)-Math.max(a.top,r.top)>1)
              blocked.push([hint.id,el.id||el.dataset.key||el.className]);
          }
        }
        badge.hidden=true;
        return blocked;
      });
      assert.deepEqual(hits,[],width+' × '+height+' · '+JSON.stringify(hits));
    }
  }finally{await p.context().close()}
}
async function main(){
  const srv=http.createServer((req,res)=>res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(html));
  await new Promise(resolve=>srv.listen(0,'127.0.0.1',resolve));
  try{
    for(const engine of (process.env.BROWSERS||'chromium,firefox,webkit').split(',')){
      const b=await engines[engine].launch({headless:true,...(engine==='chromium'?{channel:'chrome'}:{})});
      try{
        if(engine==='chromium'&&!wood)await touchLayout(b);
        for(const addr of [pathToFileURL(pageFile).href,'http://127.0.0.1:'+srv.address().port+'/']){
          const p=await b.newPage({viewport:{width:1160,height:685}});
          try{results.checks.push(await check(p,addr,engine))}
          catch(e){
            console.error(engine,addr.split(':')[0],await p.locator('body').innerText().then(s=>s.slice(0,130)).catch(()=>'-'));
            throw e;
          }finally{await p.close()}
        }
      }finally{await b.close()}
    }
    if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(results,null,2)+'\n');
    for(const t of results.checks)for(const problems of Object.values(t.accessibility))assert.deepEqual(problems,[]);
  }finally{srv.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
