import fs from 'node:fs';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const pages=await (await fetch('http://127.0.0.1:9223/json/list')).json();
const target=pages.find(p=>p.type==='page');
if(!target)throw Error('No headless browser page');
const ws=new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject});
let id=0;const pending=new Map();
ws.onmessage=e=>{const msg=JSON.parse(e.data);if(msg.id&&pending.has(msg.id)){const p=pending.get(msg.id);pending.delete(msg.id);msg.error?p.reject(Error(msg.error.message)):p.resolve(msg.result)}};
function call(method,params={}){return new Promise((resolve,reject)=>{const key=++id;pending.set(key,{resolve,reject});ws.send(JSON.stringify({id:key,method,params}))})}
async function evalJs(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});return r.result.value}
await call('Page.enable');await call('Runtime.enable');
await call('Emulation.setDeviceMetricsOverride',{width:375,height:812,deviceScaleFactor:1,mobile:true});
await call('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
await call('Page.navigate',{url:'http://localhost:4173/'});await sleep(700);
const sample={version:1,trackers:[{id:'one',title:'A long personal milestone tracker title that must wrap properly',mode:'elapsed',category:'Personal',startDate:'2026-11-15',privacy:'standard',pinned:true,status:'active'},{id:'two',title:'Vehicle insurance renewal',mode:'countdown',category:'Vehicle',targetDate:'2026-12-31',privacy:'standard',status:'active'},{id:'three',title:'Daily reading practice',mode:'habit',category:'Habits',startDate:'2026-11-01',privacy:'standard',status:'active',recurrence:{count:1,unit:'day',kind:'completion'}}],occurrences:[],settings:{theme:'dark',onboarded:true,notifications:false,reminderTime:'09:00',currency:'INR'},inbox:[]};
await evalJs(`localStorage.setItem('riyora.v1', ${JSON.stringify(JSON.stringify(sample))})`);
console.log('storage',await evalJs(`localStorage.getItem('riyora.v1')?.slice(0,100)`));
fs.mkdirSync('.qa',{recursive:true});
for(const page of ['home','trackers','add','calendar','profile','detail/one']){
  await call('Page.navigate',{url:`http://localhost:4173/#${page}`});await call('Page.reload',{ignoreCache:true});await sleep(400);
  const dimensions=await evalJs(`({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,bodyWidth:document.body.scrollWidth,content:document.querySelector('main')?.scrollWidth})`);
  console.log('page state',page,await evalJs(`({hash:location.hash,stored:localStorage.getItem('riyora.v1')?.slice(0,60),title:document.querySelector('main h1')?.textContent,app:document.querySelector('#app')?.textContent.slice(0,60)})`));
  const screenshot=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
  fs.writeFileSync(`.qa/${page.replace('/','-')}.png`,Buffer.from(screenshot.data,'base64'));
  console.log(page,JSON.stringify(dimensions));
}
for(const width of [320,375,430]){
  await call('Emulation.setDeviceMetricsOverride',{width,height:812,deviceScaleFactor:1,mobile:true});
  for(const page of ['home','trackers','add','calendar','profile','detail/one']){
    await call('Page.navigate',{url:`http://localhost:4173/#${page}`});await call('Page.reload',{ignoreCache:true});await sleep(150);
    await evalJs(`document.documentElement.style.fontSize='20px'`);
    const result=await evalJs(`({viewport:innerWidth,document:document.documentElement.scrollWidth,body:document.body.scrollWidth})`);
    if(result.document>width||result.body>width)throw Error(`${page} overflows at ${width}px: ${JSON.stringify(result)}`);
    if(width===320&&['add','calendar','profile'].includes(page)){
      const screenshot=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
      fs.writeFileSync(`.qa/narrow-${page}.png`,Buffer.from(screenshot.data,'base64'));
    }
  }
}
console.log('Mobile overflow checks passed at 320, 375 and 430 px with enlarged text.');
await evalJs(`(()=>{const d=JSON.parse(localStorage.getItem('riyora.v1'));d.settings.theme='light';localStorage.setItem('riyora.v1',JSON.stringify(d))})()`);
await call('Emulation.setDeviceMetricsOverride',{width:375,height:812,deviceScaleFactor:1,mobile:true});
for(const page of ['home','add','calendar']){
  await call('Page.navigate',{url:`http://localhost:4173/#${page}`});await call('Page.reload',{ignoreCache:true});await sleep(200);
  const screenshot=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
  fs.writeFileSync(`.qa/light-${page}.png`,Buffer.from(screenshot.data,'base64'));
}
ws.close();
