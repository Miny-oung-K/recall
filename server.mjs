import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const ROOT=path.dirname(fileURLToPath(import.meta.url));
const integer=(value,fallback)=>{const n=Number(value);return Number.isInteger(n)&&n>=0?n:fallback};
export async function createApp(){
 const send=(res,status,body)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(body))};
 return http.createServer(async(req,res)=>{
  try{
   const url=new URL(req.url,'http://localhost');
   if(!['GET','HEAD'].includes(req.method))return send(res,405,{error:'Method not allowed.'});
   const files={'/':'index.html','/index.html':'index.html','/app.js':'app.js','/testing.js':'testing.js','/selection.js':'selection.js','/search.js':'search.js','/deck-import.js':'deck-import.js','/vendor/fflate.js':'vendor/fflate.js','/vendor/pdf.min.mjs':'vendor/pdf.min.mjs','/vendor/pdf.worker.min.mjs':'vendor/pdf.worker.min.mjs','/vendor/FFLATE-LICENSE.txt':'vendor/FFLATE-LICENSE.txt','/vendor/PDFJS-LICENSE.txt':'vendor/PDFJS-LICENSE.txt','/style.css':'style.css'};
   const name=files[url.pathname];if(!name)return send(res,404,{error:'Not found.'});
   const data=await readFile(path.join(ROOT,'dist',name));const type=name.endsWith('.html')?'text/html':name.endsWith('.css')?'text/css':'text/javascript';
   res.writeHead(200,{'Content-Type':type+'; charset=utf-8','X-Content-Type-Options':'nosniff','Cache-Control':'no-cache','Referrer-Policy':'strict-origin-when-cross-origin','Content-Security-Policy':"default-src 'self'; script-src 'self'; connect-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; worker-src 'self' blob:; img-src 'self' data:; frame-ancestors 'none'; base-uri 'self'"});res.end(req.method==='HEAD'?undefined:data);
  }catch{send(res,500,{error:'Could not load this file.'});}
 });
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
 const server=await createApp();const port=integer(process.env.PORT,5173);server.listen(port,process.env.HOST||'0.0.0.0',()=>console.log(`Recall listening at http://localhost:${port}`));
}
