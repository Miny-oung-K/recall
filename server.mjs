import http from 'node:http';
import { readFile, mkdir, writeFile, rename } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { randomUUID } from 'node:crypto';
import { ApiError, cacheKey, validateCards, generateDistractors } from './lib/distractors.mjs';
const ROOT=path.dirname(fileURLToPath(import.meta.url));
const integer=(value,fallback)=>{const n=Number(value);return Number.isInteger(n)&&n>=0?n:fallback};
export async function createApp({env=process.env,fetchImpl=fetch}={}){
 const apiKey=env.OPENAI_API_KEY||'',model=env.OPENAI_MODEL||'gpt-6-luna';
 const dailyLimit=integer(env.AI_DAILY_REQUEST_LIMIT,20),minuteLimit=integer(env.AI_RATE_LIMIT_PER_MINUTE,6);
 const usageFile=path.resolve(ROOT,env.AI_USAGE_FILE||'.recall-data/usage.json');
 let usage={day:new Date().toISOString().slice(0,10),count:0};
 try{const prior=JSON.parse(await readFile(usageFile,'utf8'));if(prior.day===usage.day){if(!Number.isInteger(prior.count)||prior.count<0)throw Error('Invalid usage counter');usage=prior}}catch(e){if(e.code!=='ENOENT')throw Error('Could not read the AI usage counter. Repair the usage file before starting the server.');}
 let quotaQueue=Promise.resolve();
 async function reserve(){const task=quotaQueue.then(async()=>{const day=new Date().toISOString().slice(0,10);const count=usage.day===day?usage.count:0;if(count>=dailyLimit)throw new ApiError(429,'This server’s daily AI generation limit has been reached. Written practice is still available.');const next={day,count:count+1};await mkdir(path.dirname(usageFile),{recursive:true});const temporary=usageFile+'.'+randomUUID()+'.tmp';await writeFile(temporary,JSON.stringify(next),{mode:0o600});await rename(temporary,usageFile);usage=next;});quotaQueue=task.catch(()=>{});return task;}
 const cache=new Map(),recent=[];let active=0;
 const send=(res,status,body)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(body))};
 const server=http.createServer(async(req,res)=>{
  try{
   const url=new URL(req.url,'http://localhost');
   if(url.pathname==='/api/status'&&req.method==='GET')return send(res,200,{available:!!apiKey&&dailyLimit>0,model:apiKey?model:null});
   if(url.pathname==='/api/distractors'){
    if(req.method!=='POST')return send(res,405,{error:'Use POST to generate choices.'});
    if(!apiKey)return send(res,503,{error:'The server has no API key configured. Written practice and reviewed choices are still available.'});
    if(req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host)return send(res,403,{error:'Cross-origin generation requests are not allowed.'});
    if(!req.headers['content-type']?.startsWith('application/json'))return send(res,415,{error:'Send JSON study cards.'});
    const chunks=[];let bytes=0;for await(const chunk of req){bytes+=chunk.length;if(bytes>40000)throw new ApiError(413,'The request is too large. Use shorter cards.');chunks.push(chunk)}
    let input;try{input=JSON.parse(Buffer.concat(chunks).toString('utf8'))}catch{throw new ApiError(400,'Invalid JSON request.')}
    const cards=validateCards(input),missing=cards.filter(c=>!cache.has(cacheKey(c)));
    if(!missing.length)return send(res,200,{cards:cards.map(c=>cache.get(cacheKey(c))),cached:true});
    const now=Date.now();while(recent.length&&now-recent[0]>60000)recent.shift();
    if(recent.length>=minuteLimit||active>=2){res.setHeader('Retry-After','60');return send(res,429,{error:'AI generation is busy. Wait a minute, or use written practice.'});}
    recent.push(now);active++;
    try{
     await reserve();const generated=await generateDistractors(missing,{apiKey,model,fetchImpl});
     for(const item of generated){if(cache.size>=500)cache.delete(cache.keys().next().value);cache.set(cacheKey(item),item)}
     return send(res,200,{cards:cards.map(c=>cache.get(cacheKey(c))),cached:false});
    }finally{active--}
   }
   if(url.pathname.startsWith('/api/'))return send(res,404,{error:'API route not found.'});
   if(!['GET','HEAD'].includes(req.method))return send(res,405,{error:'Method not allowed.'});
   // Exact public-file allowlist: env files, source code and usage counters are never served.
   const files={'/':'index.html','/index.html':'index.html','/app.js':'app.js','/testing.js':'testing.js','/selection.js':'selection.js','/bugs.js':'bugs.js','/search.js':'search.js','/deck-import.js':'deck-import.js','/vendor/fflate.js':'vendor/fflate.js','/vendor/pdf.min.mjs':'vendor/pdf.min.mjs','/vendor/pdf.worker.min.mjs':'vendor/pdf.worker.min.mjs','/vendor/FFLATE-LICENSE.txt':'vendor/FFLATE-LICENSE.txt','/vendor/PDFJS-LICENSE.txt':'vendor/PDFJS-LICENSE.txt','/style.css':'style.css'};
   const name=files[url.pathname];if(!name)return send(res,404,{error:'Not found.'});
   const data=await readFile(path.join(ROOT,'dist',name));const type=name.endsWith('.html')?'text/html':name.endsWith('.css')?'text/css':'text/javascript';
   res.writeHead(200,{'Content-Type':type+'; charset=utf-8','X-Content-Type-Options':'nosniff','Cache-Control':'no-cache','Referrer-Policy':'strict-origin-when-cross-origin','Content-Security-Policy':"default-src 'self'; script-src 'self'; connect-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; worker-src 'self' blob:; img-src 'self' data:; frame-ancestors 'none'; base-uri 'self'"});res.end(req.method==='HEAD'?undefined:data);
  }catch(error){const status=error instanceof ApiError?error.status:502;send(res,status,{error:error instanceof ApiError?error.message:'Generation could not complete. Use written practice or try again later.'});}
 });
 return server;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
 const server=await createApp();const port=integer(process.env.PORT,5173);server.listen(port,process.env.HOST||'0.0.0.0',()=>console.log(`Recall listening at http://localhost:${port}`));
}
