import fs from 'fs';import {MeshoptSimplifier as S} from 'meshoptimizer';await S.ready;
/* Turns the STL files of mm-fan-gen2 into one small JSON file for the 3D preview.
   Usage: node tools/build-parts.mjs <path to mm-fan-gen2> [output file] */
import path from 'path';
const [src,dest='site/data/main/parts.json']=process.argv.slice(2);
if(!src){console.error('Usage: node tools/build-parts.mjs <path to mm-fan-gen2> [output file]');process.exit(1)}
const stl=Object.fromEntries(fs.readdirSync(src,{recursive:true}).filter(f=>f.endsWith('.stl')).map(f=>[path.basename(f),path.join(src,f)]));
const names={shroud:'mm-air-gen2-shroud-l75-ar25-ic70-reva',lid:'mm-air-gen2-side-cover-lid-reva',mountL:'mm-air-gen2-side-cover-mount-left-reva',mountR:'mm-air-gen2-side-cover-mount-reva',baseLid:'mm-base-gen2-enclosure-lid-reva',base:'mm-base-gen2-enclosure-reva',cover:'mm-base-gen2-enclosure-transparent-cover-reva',half:'mm-connect-gen2-half-reva',long:'mm-connect-gen2-reva',power:'mm-power-gen2-enclosure-reva',tri:'mm-tri-gen2-enclosure-reva'};
const out=[];let tot=0;
for(const[k,f]of Object.entries(names)){const b=fs.readFileSync(stl[f+'.stl']),n=b.readUInt32LE(80),m=new Map(),pos=[],idx=[];
 for(let i=0;i<n;i++){const t=[];for(let j=0;j<3;j++){const p=[0,1,2].map(c=>Math.round(b.readFloatLE(84+i*50+12+j*12+c*4)*200));const s=p.join();let q=m.get(s);if(q===undefined){q=pos.length/3;m.set(s,q);pos.push(...p)}t.push(q)}if(t[0]!=t[1]&&t[1]!=t[2]&&t[0]!=t[2])idx.push(...t)}
 const P=new Float32Array(pos.map(x=>x/200));const[r,e]=S.simplify(new Uint32Array(idx),P,3,0,.09,['ErrorAbsolute']);
 const u=new Map(),pp=[],ii=[];for(const v of r){let q=u.get(v);if(q===undefined){q=pp.length/3;u.set(v,q);pp.push(pos[v*3],pos[v*3+1],pos[v*3+2])}ii.push(q)}
 tot+=ii.length/3;console.log(k,n,'->',ii.length/3,e.toFixed(3));
 out.push({part:k,file:f+'.stl',p:Buffer.from(new Int16Array(pp).buffer).toString('base64'),i:Buffer.from(new Uint16Array(ii).buffer).toString('base64')})}
fs.writeFileSync(dest,'[\n'+out.map(o=>JSON.stringify(o)).join(',\n')+'\n]');console.log(tot,fs.statSync(dest).size)
