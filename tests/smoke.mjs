/* Opens the configurator in a browser, clicks through it and checks quantities and the CSV export. */
import assert from 'assert/strict';import fs from 'fs';import {createRequire} from 'module';import {serve} from '../tools/serve.mjs';
const {chromium}=createRequire(import.meta.url)('playwright'),srv=await serve(0),url='http://127.0.0.1:'+srv.address().port+'/',b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']}),errors=[];
try{
 const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});p.on('pageerror',e=>errors.push(e.message));
 p.on('request',r=>{const u=r.url();if(!u.startsWith(url)&&!/^(blob|data):/.test(u))errors.push('Request to another host: '+u)});p.on('response',r=>r.status()>399&&!r.url().endsWith('favicon.ico')&&errors.push(r.status()+' '+r.url()));
 await p.goto(url);await p.waitForFunction(()=>document.getElementById('load').hidden,null,{timeout:60000});
 const tab=t=>p.click(`#tabs [data-t=${t}]`),row=(l,n)=>p.locator(l+' li',{hasText:n}).locator('b').first().textContent();
 for(const t of['build','design','col','logo','list','cost']){await tab(t);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),390,'page is wider than the screen in '+t)}
 await tab('design');assert.equal(await p.locator('#themes button').count(),9);await p.click('#themes button:nth-child(3)');assert.match(await p.textContent('#conf'),/Architecture/);
 await tab('build');await p.click('#type button:nth-child(2)');await p.click('#plus');await p.click('#plus');assert.equal(await p.isDisabled('#plus'),true);
 await tab('list');assert.equal(await row('#buy','M3 × 6 mm screw'),'132×');assert.equal(await row('#prints','Shroud'),'4×');
 await tab('cost');assert.match(await p.textContent('#total'),/^€\d+\.\d\d$/);const [file]=await Promise.all([p.waitForEvent('download'),p.click('#csv')]);assert.equal(file.suggestedFilename(),'mm-fan-total-bom.csv');const csv=fs.readFileSync(await file.path(),'utf8');assert.match(csv,/Total of known prices/);assert.match(csv,/open;Main board \(MM-BASE\);1;;open/);
 await tab('logo');await p.fill('#txt','Hello');await p.click('#night');await p.click('#boom');await p.waitForTimeout(300);
 await p.reload();await p.waitForFunction(()=>document.getElementById('load').hidden,null,{timeout:60000});assert.match(await p.textContent('#conf'),/Stand, 4 × MM-AIR, Architecture/);
 await p.evaluate(()=>{const s=JSON.parse(localStorage.mmfan);s.theme='Architektur';localStorage.mmfan=JSON.stringify(s)});await p.reload();assert.match(await p.textContent('#conf'),/Architecture/);
 assert.deepEqual(errors,[]);console.log('Smoke test passed')
}finally{await b.close();srv.close()}
