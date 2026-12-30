/* Small static server for local use. Usage: npm start, then open http://localhost:8080 */
import fs from 'fs';import http from 'http';import path from 'path';import {fileURLToPath,pathToFileURL} from 'url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'../site'),type={'.js':'text/javascript','.html':'text/html','.css':'text/css','.json':'application/json'};
export const serve=port=>new Promise(ok=>{const s=http.createServer((q,a)=>{const f=path.join(root,path.normalize(decodeURIComponent(new URL(q.url,'http://x').pathname)));const p=f.endsWith(path.sep)?f+'index.html':f;
 if(!p.startsWith(root)||!fs.existsSync(p)||!fs.statSync(p).isFile()){a.statusCode=404;return a.end()}a.setHeader('content-type',type[path.extname(p)]||'application/octet-stream');fs.createReadStream(p).pipe(a)}).listen(port,'127.0.0.1',()=>ok(s))});
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){const port=+process.env.PORT||8080;await serve(port);console.log('http://localhost:'+port)}
