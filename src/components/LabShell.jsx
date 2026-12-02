import { useEffect, useRef, useState } from 'react';
import { commands, themes, initialSession, localCommand, scripts } from './labEngine.mjs';
import { link } from './labData.mjs';
import './LabShell.css';

const boot = ['HA-DOS 2.0 | Harshad Ahire','[ OK ] Virtual filesystem mounted','[ OK ] Developer utilities loaded','[ OK ] Portfolio modules ready','Beyond the Portfolio. Inside the Terminal.','Type help to explore. AI, voice and Python depend on configuration or browser support.'];
const languages = {english:'en-IN',hindi:'hi-IN',marathi:'mr-IN'};
const translated = {'मदत':'help','मदद':'help','प्रकल्प':'projects','प्रोजेक्ट':'projects','कौशल्ये':'skills','कौशल':'skills','संपर्क':'contact','सम्पर्क':'contact','नमस्कार':'whoami'};
const quick = ['help','projects','hire','github stats','dataset','theme dracula'];
const saved = (k,valid,def) => {try{const v=localStorage.getItem(k);return valid.includes(v)?v:def;}catch{return def;}};
const store=(k,v)=>{try{localStorage.setItem(k,v);}catch{}};
async function fetchJSON(url,options={}){const r=await fetch(url,{...options,signal:AbortSignal.timeout(20000)});const d=await r.json().catch(()=>null);if(!r.ok||!d)throw Error(d?.error||d?.message||`Request failed (${r.status}).`);return d;}
async function github(arg){const root='https://api.github.com/users/harshadahire77';if(arg==='stats'){const d=await fetchJSON(root);return ['LIVE GITHUB PROFILE',`Public repositories: ${d.public_repos}`,`Followers: ${d.followers}`,`Following: ${d.following}`,link('View GitHub','https://github.com/harshadahire77')];}if(arg==='repos'||arg==='languages'){const d=await fetchJSON(root+'/repos?sort=updated&per_page=30');if(arg==='repos')return ['30 most recently updated public repositories (up to 30)',...d.flatMap(r=>[`${r.name} | ${r.language||'Unknown'} | ★ ${r.stargazers_count}`,link('Open repository', 'https://github.com/harshadahire77/'+encodeURIComponent(r.name))])];const counts={};d.forEach(r=>{if(r.language)counts[r.language]=(counts[r.language]||0)+1;});return ['Primary languages among latest 30 repositories (not language bytes)',...Object.entries(counts).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${k}: ${v}`)];}if(arg==='activity'){const d=await fetchJSON(root+'/events/public?per_page=10');return ['Recent public events (GitHub may delay updates)',...d.map(e=>`${e.created_at?.slice(0,10)} | ${e.type} | ${e.repo?.name}`),...(!d.length?['No recent public events returned.']:[])];}return ['Usage: github stats | repos | activity | languages'];}
function runPython(name){return new Promise((resolve,reject)=>{const worker=new Worker('/ha-python-worker.js');const timer=setTimeout(()=>{worker.terminate();reject(Error('Python load timed out. Retry with a stable connection.'));},60000);const done=()=>{clearTimeout(timer);worker.terminate();};worker.onmessage=({data})=>{done();data.error?reject(Error(data.error)):resolve(data.lines);};worker.onerror=()=>{done();reject(Error('Python worker failed.'));};worker.postMessage(name);});}

export default function LabShell(){
  const [theme,setTheme]=useState(()=>saved('ha-theme',themes,'matrix'));
  const [font,setFont]=useState(()=>saved('ha-font',['small','normal','large'],'normal'));
  const [language,setLanguage]=useState('english');
  const [session,setSession]=useState(initialSession);
  const [entries,setEntries]=useState([]),[input,setInput]=useState(''),[history,setHistory]=useState([]),[position,setPosition]=useState(0);
  const [bootCount,setBootCount]=useState(0),[showBoot,setShowBoot]=useState(true),[busy,setBusy]=useState(false),[listening,setListening]=useState(false);
  const outputRef=useRef(null),inputRef=useRef(null),pageRef=useRef(null),speechRef=useRef(null),draft=useRef(''),lock=useRef(false),aiContext=useRef(null);
  const ready=bootCount>=boot.length;
  useEffect(()=>{const old=document.title;document.title='The Lab | HA-Shell 2.0';return()=>{document.title=old;speechRef.current?.abort();};},[]);
  useEffect(()=>{if(ready)return;const t=setTimeout(()=>setBootCount(c=>c+1),window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:150);return()=>clearTimeout(t);},[bootCount,ready]);
  useEffect(()=>{if(outputRef.current)outputRef.current.scrollTop=outputRef.current.scrollHeight;},[entries,bootCount,busy]);
  useEffect(()=>{if(ready&&matchMedia('(hover: hover) and (pointer: fine)').matches)inputRef.current?.focus({preventScroll:true});},[ready]);
  useEffect(()=>store('ha-theme',theme),[theme]);useEffect(()=>store('ha-font',font),[font]);
  const append=(output)=>setEntries(old=>[...old,{output}].slice(-150));
  function voiceStart(){const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;if(!Speech){append(['Speech recognition is not supported in this browser. Type your command instead.']);return;}if(speechRef.current)return;const rec=new Speech();rec.lang=languages[language];rec.continuous=false;rec.interimResults=false;rec.onstart=()=>setListening(true);rec.onend=()=>{setListening(false);speechRef.current=null;};rec.onerror=e=>append(['Voice input: '+e.error+'. Check microphone permission or type instead.']);rec.onresult=e=>{const text=e.results[0][0].transcript.trim();setInput(translated[text]||text);append(['Voice captured. Review the input and press Enter to run.']);};speechRef.current=rec;try{rec.start();}catch{speechRef.current=null;append(['Could not start microphone.']);}}
  async function submit(rawInput){if(!ready||lock.current)return;const raw=rawInput.trim().slice(0,4000);if(!raw)return;const [head]=raw.split(/\s+/),cmd=head.toLowerCase(),arg=raw.slice(head.length).trim(),lower=arg.toLowerCase();const nextHistory=[...history,raw].slice(-100);setHistory(nextHistory);setPosition(nextHistory.length);draft.current='';setInput('');if(cmd==='exit'||cmd==='home'){window.location.assign('/');return;}if(cmd==='clear'){setEntries([]);setShowBoot(false);return;}if(cmd==='reboot'){speechRef.current?.abort();setEntries([]);setSession(initialSession());setHistory([]);setPosition(0);aiContext.current=null;setShowBoot(true);setBootCount(0);return;}
    lock.current=true;setBusy(true);setEntries(old=>[...old,{command:raw,prompt:session.cwd,output:[]}].slice(-150));let output=[];
    try{switch(cmd){
      case 'theme':case 'matrix':{const t=cmd==='matrix'?'matrix':lower;if(themes.includes(t)){setTheme(t);output=['Theme: '+t];}else output=['Themes: '+themes.join(', ')];break;}
      case 'font':if(['small','normal','large'].includes(lower)){setFont(lower);output=['Font: '+lower];}else output=['Usage: font small|normal|large'];break;
      case 'language':if(Object.hasOwn(languages,lower)){setLanguage(lower);output=['Voice language: '+lower];}else output=['Usage: language english|hindi|marathi'];break;
      case 'voice':if(lower==='start'){voiceStart();output=['Microphone requested. Speech is processed by your browser/service.'];}else if(lower==='stop'){speechRef.current?.abort();output=['Voice input stopped.'];}else output=['Usage: voice start|stop'];break;
      case 'fullscreen':if(document.fullscreenElement){await document.exitFullscreen();output=['Fullscreen off.'];}else if(pageRef.current?.requestFullscreen){await pageRef.current.requestFullscreen();output=['Fullscreen on.'];}else output=['Fullscreen is unavailable on this device.'];break;
      case 'github':if(lower)output=await github(lower);else output=[link('GitHub profile','https://github.com/harshadahire77'),'Try github stats, github repos, github activity or github languages.'];break;
      case 'hash':{if(!arg){output=['Usage: hash <text>'];break;}const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(arg));output=[Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')];break;}
      case 'run':if(!Object.hasOwn(scripts,lower))output=['Available samples: '+Object.keys(scripts).join(', ')];else if(lower.endsWith('.py')){append(['Loading Python runtime…']);output=[scripts[lower],'--- output ---',...await runPython(lower)];}else{const values=[10,20,30,40,50];output=[scripts[lower],'--- output ---',lower==='hello.js'?'Hello from HA-Shell!':'Mean: '+values.reduce((a,b)=>a+b,0)/values.length];}break;
      case 'ai':if(lower==='reset'){aiContext.current=null;output=['AI context cleared.'];}else output=['Use ask <question> or ai reset.'];break;
      case 'ask':{if(!arg){output=['Usage: ask <portfolio question>'];break;}const d=await fetchJSON('/api/lab-ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:arg,previous:aiContext.current})});aiContext.current={question:arg.slice(0,600),answer:d.answer.slice(0,1200)};output=['AI answer (may be imperfect):',d.answer];break;}
      default:{const r=localCommand(raw,session,nextHistory);setSession(r.session);output=r.output;}
    }}catch(e){output=['Error: '+(e.message||'Something went wrong.'),...(cmd==='ask'?['AI needs the optional Vercel setup. Use about, projects or skills meanwhile.']:[])];}
    finally{if(output.length)append(output);lock.current=false;setBusy(false);if(matchMedia('(hover: hover) and (pointer: fine)').matches)requestAnimationFrame(()=>inputRef.current?.focus({preventScroll:true}));}
  }
  function handleKey(e){if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();if(position===history.length)draft.current=input;const next=Math.max(0,Math.min(history.length,position+(e.key==='ArrowUp'?-1:1)));setPosition(next);setInput(next===history.length?draft.current:history[next]);}else if(e.key==='Tab'&&input.trim()&&!/\s/.test(input.trim())){const matches=commands.filter(c=>c.startsWith(input.toLowerCase()));if(matches.length){e.preventDefault();if(matches.length===1)setInput(matches[0]+' ');else append([matches.join('  ')]);}}}
  return <main ref={pageRef} className={`ha-lab-page ha-theme-${theme} ha-font-${font}`}>
    <section className="ha-lab-terminal" aria-label="HA-Shell 2.0">
      <header className="ha-lab-header"><div className="ha-lab-brand"><span aria-hidden="true">&gt;_</span><div><h1>HA-Shell <small>2.0</small></h1><p>Developer Playground</p></div></div><a className="ha-lab-back" href="/">← Portfolio</a></header>
      <div className="ha-lab-quick" aria-label="Quick commands">{quick.map(c=><button key={c} disabled={!ready||busy} onClick={()=>submit(c)}>{c}</button>)}</div>
      <div ref={outputRef} className="ha-lab-output" role="log" aria-live="polite" aria-relevant="additions" tabIndex={0}>
        {showBoot&&boot.slice(0,bootCount).map((line,i)=><div className="ha-lab-line" key={i}>{line}</div>)}
        {entries.map((entry,i)=><div className="ha-lab-entry" key={i}>{entry.command&&<div className="ha-lab-line"><span className="ha-lab-prompt">~{entry.prompt==='/'?'':entry.prompt} ❯</span>{' '+entry.command}</div>}{entry.output.map((line,j)=><div className="ha-lab-line" key={j}>{typeof line==='string'?line:<a href={line.href} target={line.href.startsWith('https://')||line.href.endsWith('.pdf')?'_blank':undefined} rel="noopener noreferrer">{line.text} ↗</a>}</div>)}</div>)}
        {busy&&<div className="ha-lab-line ha-lab-muted">Running…</div>}
      </div>
      <form className="ha-lab-command" onSubmit={e=>{e.preventDefault();submit(input);}}><label className="ha-lab-prompt" htmlFor="ha-command">~{session.cwd==='/'?'':session.cwd} ❯</label><input id="ha-command" ref={inputRef} value={input} onChange={e=>setInput(e.target.value)} onKeyDown={handleKey} disabled={!ready||busy} maxLength={4000} autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false} enterKeyHint="go" placeholder="Type a command" aria-label="Terminal command"/><button type="button" onClick={()=>listening?speechRef.current?.abort():voiceStart()} disabled={!ready||busy} aria-label={listening?'Stop microphone':'Start voice input'}>{listening?'Stop':'Mic'}</button><button type="submit" disabled={!ready||busy}>Run ↵</button></form>
      <footer className="ha-lab-footer"><span>Virtual shell · {language} · {theme}</span><button type="button" disabled={!ready||busy} onClick={()=>submit('clear')}>Clear</button></footer>
    </section>
  </main>;
}
