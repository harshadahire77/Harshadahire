import {createHash,createHmac,randomBytes,timingSafeEqual} from 'node:crypto';
export const PREFIX='ha:portfolio:v1:';
export const PAGES=['/','/lab','/certifications'];
export const PROJECTS=['Naap Bol','DataFix AI','CurrencyFlow','LifeOS AI','KrushiAI','Sanjivani ResolveX','FinStock','Sharvix Technologies'];
export const TARGETS=[...PROJECTS.flatMap(p=>[`${p} · Live Site`,`${p} · Code`,`${p} · View Details`]),'Résumé','WhatsApp','LinkedIn profile','Certification post'];
export const DAY_LIMIT=1000;
export const day=(now=Date.now())=>new Date(now+19800000).toISOString().slice(0,10);
export const dateKeys=(days=7,now=Date.now())=>Array.from({length:days},(_,i)=>day(now-i*86400000));
export const json=(res,status,data)=>res.status(status).json(data);
export function prepare(res){res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');}
export function body(req){try{const b=typeof req.body==='string'?JSON.parse(req.body):req.body;return b&&typeof b==='object'&&!Array.isArray(b)?b:null;}catch{return null;}}
export function sameOrigin(req){try{const origin=new URL(req.headers.origin||'');return origin.host===req.headers.host&&['http:','https:'].includes(origin.protocol);}catch{return false;}}
export function redisReady(){return Boolean(process.env.UPSTASH_REDIS_REST_URL&&process.env.UPSTASH_REDIS_REST_TOKEN);}
export async function redis(cmd,pipeline=false){const url=process.env.UPSTASH_REDIS_REST_URL?.replace(/\/+$/,'');if(!redisReady()||!url?.startsWith('https://'))throw new Error('Redis unavailable');const res=await fetch(url+(pipeline?'/pipeline':''),{method:'POST',headers:{Authorization:`Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`,'Content-Type':'application/json'},body:JSON.stringify(cmd),signal:AbortSignal.timeout(6500)});const data=await res.json();if(!res.ok||data.error||(Array.isArray(data)&&data.some(x=>x.error)))throw new Error('Redis request failed');return pipeline?data.map(x=>x.result):data.result;}
export async function rate(key,limit,seconds){const n=await redis(['EVAL',"local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return n",1,PREFIX+key,seconds]);if(!Number.isFinite(n))throw new Error('Limiter unavailable');return n<=limit;}
export const configured=()=>typeof process.env.HA_ADMIN_PASSWORD==='string'&&process.env.HA_ADMIN_PASSWORD.length>=16&&typeof process.env.HA_SESSION_SECRET==='string'&&process.env.HA_SESSION_SECRET.length>=32;
const equal=(a,b)=>timingSafeEqual(createHash('sha256').update(a).digest(),createHash('sha256').update(b).digest());
export const passwordOK=p=>configured()&&typeof p==='string'&&p.length<=256&&equal(p,process.env.HA_ADMIN_PASSWORD);
const sign=value=>createHmac('sha256',process.env.HA_SESSION_SECRET).update(value).digest('base64url');
export const SESSION_AGE=8*3600;
export function issue(now=Date.now()){const payload=`${Math.floor(now/1000)+SESSION_AGE}.${randomBytes(18).toString('base64url')}`;return `${payload}.${sign(payload)}`;}
export function valid(token,now=Date.now()){if(!configured()||typeof token!=='string'||token.length>200)return false;const [exp,nonce,sig,...rest]=token.split('.');if(rest.length||!/^\d{10}$/.test(exp||'')||!/^[-_a-zA-Z0-9]{24}$/.test(nonce||'')||!sig||Number(exp)<=Math.floor(now/1000)||Number(exp)>Math.floor(now/1000)+SESSION_AGE)return false;return equal(sig,sign(`${exp}.${nonce}`));}
export function authenticated(req){const cookie=(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('ha_admin='));return valid(cookie?.slice(9));}
export function cookie(req,res,token='',age=0){const local=/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.host||'')&&process.env.VERCEL_ENV!=='production';res.setHeader('Set-Cookie',`ha_admin=${token}; Path=/api/ha-analytics; HttpOnly; SameSite=Strict; Max-Age=${age}${local?'':'; Secure'}`);}
function cleanGeo(v){try{return decodeURIComponent(String(v||'')).replace(/[\x00-\x1f\x7f]/g,'').slice(0,70)||'Unknown';}catch{return 'Unknown';}}
export function eventFrom(b,headers={},now=Date.now()){
  if(!b||b.consent!==true||typeof b.session!=='string'||!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(b.session)||!PAGES.includes(b.page)||!['pageview','click'].includes(b.type))return null;
  if(b.type==='click'&&!TARGETS.includes(b.target))return null;
  return {time:new Date(now).toISOString(),session:b.session,page:b.page,type:b.type,target:b.type==='click'?b.target:'',device:['Mobile','Desktop','Tablet'].includes(b.device)?b.device:'Unknown',source:['Direct / unknown','LinkedIn','GitHub','Google','Other search','Other website','Internal'].includes(b.source)?b.source:'Direct / unknown',country:/^[A-Z]{2}$/.test(headers['x-vercel-ip-country']||'')?headers['x-vercel-ip-country']:'Unknown',city:cleanGeo(headers['x-vercel-ip-city'])};
}
export async function record(event){const d=day(Date.parse(event.time));const key=PREFIX+'events:'+d;const sessionKey=PREFIX+'session-limit:'+d+':'+event.session;return redis(['EVAL',`local n=redis.call('INCR',KEYS[2]); if n==1 then redis.call('EXPIRE',KEYS[2],172800) end; if n>60 then return 0 end; if redis.call('LLEN',KEYS[1])>=tonumber(ARGV[2]) then return 0 end; redis.call('LPUSH',KEYS[1],ARGV[1]); redis.call('EXPIRE',KEYS[1],2592000); return 1`,2,key,sessionKey,JSON.stringify(event),DAY_LIMIT]);}
export function summarize(events,days,now=Date.now()){
 const sorted=[...events].sort((a,b)=>b.time.localeCompare(a.time));const views=sorted.filter(e=>e.type==='pageview');const clicks=sorted.filter(e=>e.type==='click');const count=(arr,fn)=>Object.entries(arr.reduce((a,e)=>{const k=fn(e);a[k]=(a[k]||0)+1;return a;},Object.create(null))).sort((a,b)=>b[1]-a[1]).map(([name,count])=>({name,count}));
 const today=day(now);return {views:views.length,sessions:new Set(views.map(e=>e.session)).size,today:views.filter(e=>day(Date.parse(e.time))===today).length,recentSessions:new Set(sorted.filter(e=>Date.parse(e.time)>=now-300000).map(e=>e.session)).size,clicks:clicks.length,traffic:days.slice().reverse().map(d=>({date:d,count:views.filter(e=>day(Date.parse(e.time))===d).length})),projects:count(clicks.filter(e=>e.target.includes(' · ')),e=>e.target.split(' · ')[0]),actions:count(clicks,e=>e.target),pages:count(views,e=>e.page),sources:count(views,e=>e.source),devices:count(views,e=>e.device),recent:sorted};
}
