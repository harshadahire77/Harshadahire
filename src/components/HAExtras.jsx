import {useEffect,useRef,useState} from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import './HAExtras.css';
const CONSENT='ha-analytics-consent-v1';
const SESSION='ha-analytics-session-v1';
const pages=['/','/lab','/certifications'];
const projectNames=['Naap Bol','DataFix AI','CurrencyFlow','LifeOS AI','KrushiAI','Sanjivani ResolveX','FinStock','Sharvix Technologies'];
const currentPage=()=>window.location.pathname.replace(/\/+$/,'')||'/';
const privacySignal=()=>navigator.globalPrivacyControl===true||navigator.doNotTrack==='1';
const loadConsent=()=>{if(privacySignal())return 'no';try{return localStorage.getItem(CONSENT)||'';}catch{return '';}};
function sessionId(){try{let id=sessionStorage.getItem(SESSION);if(!id){id=crypto.randomUUID();sessionStorage.setItem(SESSION,id);}return id;}catch{return null;}}
function source(){try{const h=new URL(document.referrer).hostname;if(h===location.hostname)return 'Internal';if(h==='linkedin.com'||h.endsWith('.linkedin.com')||h==='lnkd.in')return 'LinkedIn';if(h==='github.com'||h.endsWith('.github.com'))return 'GitHub';if(/(^|\.)google\.[a-z.]+$/.test(h))return 'Google';if(/(^|\.)(bing\.com|duckduckgo\.com|search\.yahoo\.com)$/.test(h))return 'Other search';return 'Other website';}catch{return 'Direct / unknown';}}
function device(){const w=window.screen.width;return w<768?'Mobile':w<1024?'Tablet':'Desktop';}
function targetOf(e){if(!(e.target instanceof Element))return '';const el=e.target.closest('a,button');if(!el)return '';const card=el.closest('.pt-card');if(card){const name=card.querySelector('h3')?.textContent.trim();if(projectNames.includes(name)){if(el.matches('a.pt-live'))return name+' · Live Site';if(el.matches('a.pt-secondary'))return name+' · Code';if(el.matches('button.pt-secondary'))return name+' · View Details';}}
 if(el.tagName!=='A')return '';try{const u=new URL(el.href);if(u.hostname==='wa.me'||u.hostname==='api.whatsapp.com')return 'WhatsApp';if(u.origin===location.origin&&/resume[^/]*\.pdf$/i.test(u.pathname))return 'Résumé';if(el.closest('.ha-cert-card'))return 'Certification post';if(u.hostname==='www.linkedin.com'&&u.pathname.startsWith('/in/'))return 'LinkedIn profile';}catch{}return '';}
function emit(type,target=''){const page=currentPage();if(!pages.includes(page)||privacySignal()||loadConsent()!=='yes')return;const session=sessionId();if(!session)return;const data=JSON.stringify({action:'event',consent:true,session,page,type,target,device:device(),source:source()});fetch('/api/ha-analytics',{method:'POST',headers:{'Content-Type':'application/json'},body:data,keepalive:true}).catch(()=>{});}
function Privacy(){const [consent,setConsent]=useState(loadConsent);const [open,setOpen]=useState(false);const tracked=useRef(false);
 useEffect(()=>{if(consent!=='yes'||privacySignal()){tracked.current=false;return;}if(!tracked.current){tracked.current=true;emit('pageview');}function onClick(e){const target=targetOf(e);if(target)emit('click',target);}document.addEventListener('click',onClick,true);return()=>document.removeEventListener('click',onClick,true);},[consent]);
 function choose(value){try{localStorage.setItem(CONSENT,value);if(value==='no')sessionStorage.removeItem(SESSION);}catch{}setConsent(value);setOpen(false);}
 return <>{(!consent||open)&&<section className="ha-privacy-panel" aria-label="Analytics preferences"><strong>Portfolio analytics</strong><p>Allow optional analytics to record anonymous tab sessions, visit times, approximate city/country, device category, traffic source and selected clicks. Records expire after 30 days. No names, raw IP addresses or exact locations are stored. Vercel Web Analytics is separate. Declining does not affect the site.</p>{privacySignal()?<p>Your browser privacy signal disables custom analytics.</p>:<div className="ha-extra-actions"><button type="button" onClick={()=>choose('no')}>Decline</button><button className="ha-extra-primary" type="button" onClick={()=>choose('yes')}>Allow analytics</button></div>}{open&&<button className="ha-extra-link" onClick={()=>setOpen(false)}>Close preferences</button>}</section>}<button type="button" className="ha-privacy-toggle" onClick={()=>setOpen(v=>!v)}>Privacy preferences</button></>;
}
const suggestions=['What are Harshad’s best projects?','Tell me about CurrencyFlow','What skills does Harshad have?','Explain DataFix AI'];
function SafeMarkdownLink({href, children}) {
  try {
    const url = new URL(href);
    if (url.protocol === 'https:') {
      return <a href={url.href} target="_blank" rel="noopener noreferrer">{children}</a>;
    }
  } catch {}
  return <span>{children}</span>;
}
function AssistantReply({text}) {
  const [copied,setCopied]=useState(false);
  async function copy(){
    try { await navigator.clipboard.writeText(text); setCopied(true); }
    catch { setCopied(false); }
  }
  useEffect(()=>{if(!copied)return;const timer=setTimeout(()=>setCopied(false),1800);return()=>clearTimeout(timer);},[copied]);
  return <><div className="ha-ai-markdown"><ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml components={{a:SafeMarkdownLink,img:({alt})=><span>{alt||'Image omitted'}</span>}}>{text}</ReactMarkdown></div><button type="button" className="ha-ai-copy" onClick={copy}>{copied?'Copied ✓':'Copy response'}</button></>;
}
function Assistant(){
  const dialog=useRef(null),launcher=useRef(null),chat=useRef(null),previous=useRef(null),busyRef=useRef(false),abortRef=useRef(null),nextId=useRef(0);
  const [messages,setMessages]=useState([]),[question,setQuestion]=useState(''),[busy,setBusy]=useState(false);
  useEffect(()=>{if(chat.current)chat.current.scrollTop=chat.current.scrollHeight;},[messages,busy]);
  useEffect(()=>()=>abortRef.current?.abort(),[]);
  function add(role,text){const id=++nextId.current;setMessages(m=>[...m.slice(-19),{id,role,text}]);}
  async function ask(raw){
    const q=raw.trim();if(!q||busyRef.current||q.length>600)return;
    busyRef.current=true;setBusy(true);setQuestion('');add('user',q);
    const controller=new AbortController();abortRef.current=controller;
    const timeout=setTimeout(()=>controller.abort(),40000);
    try{
      const res=await fetch('/api/lab-ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q,previous:previous.current}),signal:controller.signal});
      const d=await res.json();if(!res.ok||typeof d.answer!=='string')throw new Error(d.error||'Assistant unavailable.');
      previous.current={question:q,answer:d.answer};add('assistant',d.answer);
    }catch(e){add('error',e.name==='AbortError'?'Request timed out. Try again.':e.message||'Assistant unavailable.');}
    finally{clearTimeout(timeout);busyRef.current=false;setBusy(false);}
  }
  function close(){dialog.current?.close();launcher.current?.focus({preventScroll:true});}
  function open(){dialog.current?.showModal();if(chat.current)chat.current.scrollTop=chat.current.scrollHeight;}
  return <>
    <button ref={launcher} className="ha-ai-launcher" aria-label="Open Ask Harshad AI" aria-haspopup="dialog" onClick={open}><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="4"/><path d="M12 7V3M9 3h6M8 13h.01M16 13h.01M9 17h6" strokeLinecap="round"/></svg><span>Ask AI</span></button>
    <dialog className="ha-ai-dialog" ref={dialog} aria-labelledby="ha-ai-heading" onClose={()=>launcher.current?.focus({preventScroll:true})}>
      <div className="ha-ai-shell">
        <header className="ha-ai-header"><div className="ha-ai-mark">HA</div><div><h2 id="ha-ai-heading">Ask Harshad AI</h2><p>Portfolio assistant</p></div><button type="button" className="ha-ai-close" aria-label="Close chat" onClick={close}>×</button></header>
        <div className="ha-ai-chat" ref={chat} role="log" aria-live="polite">
          <div className="ha-ai-message ha-ai-assistant">Hi! I can answer questions about Harshad's public projects, skills and certifications.</div>
          {messages.length===0&&<div className="ha-ai-suggestions">{suggestions.map(q=><button type="button" key={q} onClick={()=>ask(q)}>{q}</button>)}</div>}
          {messages.map(m=><div key={m.id} className={'ha-ai-message ha-ai-'+m.role}>{m.role==='assistant'?<AssistantReply text={m.text}/>:m.text}</div>)}
          {busy&&<div className="ha-ai-message ha-ai-assistant ha-ai-typing" role="status"><span>Thinking</span><span className="ha-ai-dots" aria-hidden="true"><i/><i/><i/></span></div>}
        </div>
        <form className="ha-ai-form" onSubmit={e=>{e.preventDefault();ask(question);}}><input autoComplete="off" aria-label="Your portfolio question" placeholder="Ask about my work…" maxLength={600} value={question} onChange={e=>setQuestion(e.target.value)} disabled={busy}/><button className="ha-extra-primary" type="submit" disabled={busy||!question.trim()}>Send</button></form>
        <div className="ha-ai-disclaimer"><span>AI may be inaccurate. Questions are sent to Gemini; do not include private information.</span><button type="button" className="ha-extra-link" disabled={busy} onClick={()=>{setMessages([]);previous.current=null;setQuestion('');}}>Clear</button></div>
      </div>
    </dialog>
  </>;
}
export default function HAExtras(){return <><Privacy/><Assistant/></>;}
