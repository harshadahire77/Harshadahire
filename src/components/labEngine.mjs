import { projects, whatsapp, link } from './labData.mjs';
export const themes = ['matrix','cyberpunk','dracula','ubuntu','light'];
export const groups = {
  info: {whoami:'Show portfolio owner',about:'Professional introduction',projects:'List seven projects',open:'open <project-id>',skills:'Technical skills',education:'Education overview',experience:'Experience overview',contact:'Contact links',hire:'Recruiter mode',resume:'Open résumé',whatsapp:'WhatsApp contact'},
  github: {github:'github [stats|repos|activity|languages] — live public data'},
  files: {ls:'ls [path]',cd:'cd <directory>',pwd:'Current virtual directory',cat:'cat <file>',tree:'Virtual directory tree'},
  utility: {calc:'calc 2*(3+4) — arithmetic',json:'json <JSON> — format',base64:'base64 encode|decode <text>',uuid:'Generate UUID',hash:'hash <text> — SHA-256',echo:'echo <text>',date:'Local date',time:'Local time'},
  ai: {ask:'ask <portfolio question> — Gemini, optional',ai:'ai reset — clear last answer context',voice:'voice start|stop — browser speech input',language:'language english|hindi|marathi'},
  data: {dataset:'dataset — synthetic example',analyze:'analyze — sample statistics',datafix:'datafix demo — sample cleaning',predict:'predict <number> — sample linear regression',ml:'ml demo — model explanation',python:'python — list runnable Python samples',javascript:'javascript — list runnable JavaScript samples',run:'run hello.py|stats.py|hello.js|stats.js'},
  fun: {quiz:'quiz — start technical quiz',answer:'answer <a|b|c>',tictactoe:'tictactoe — start game',move:'move <1-9>',joke:'Programming joke',matrix:'Apply Matrix theme',hack:'Harmless simulated diagnostics',sudo:'Simulated permissions'},
  system: {help:'help [category]',man:'man <command>',theme:'theme <name>',font:'font small|normal|large',fullscreen:'Toggle fullscreen',neofetch:'Shell information',history:'Session history',clear:'Clear terminal',reboot:'Restart simulated shell',exit:'Return to portfolio',home:'Return to portfolio'}
};
export const commands = [...new Set(Object.values(groups).flatMap(Object.keys))].sort();
const manuals = Object.assign({},...Object.values(groups));
export const skills = 'Java, Python, SQL, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Node.js, Express, FastAPI, PostgreSQL, MongoDB, MySQL, Supabase, NumPy, Pandas, Scikit-learn, TensorFlow, PyTorch, LangGraph, Git, GitHub, Vercel, Power BI';
const about = 'Harshad Ahire — Web Developer & AI Enthusiast. AI and Data Science student building intelligent applications and meaningful digital experiences.';
const dirs = ['/','/projects','/profile','/tools'];
const files = {'/profile/about.txt':about,'/profile/skills.txt':skills,'/profile/contact.txt':'Use contact or hire for public contact links.','/profile/resume.txt':'Use resume to open the PDF.','/tools/readme.txt':'Try calc, json, base64, uuid, hash, dataset, python or javascript.',...Object.fromEntries(projects.map(p=>['/projects/'+p.id+'.md',p.title+'\n'+p.summary+(p.live?'\nLive: '+p.live:'')+(p.code?'\nCode: '+p.code:'')]))};
export function resolvePath(cwd,arg='.') {const result=[]; for(const part of (arg.startsWith('/')?arg:cwd+'/'+arg).split('/')){if(part==='..')result.pop();else if(part&&part!=='.')result.push(part);}return '/'+result.join('/');}
export function listPath(path){if(!dirs.includes(path))return null;const prefix=path==='/'?'/':path+'/';return [...dirs.filter(d=>d!==path&&d.startsWith(prefix)&&!d.slice(prefix.length).includes('/')).map(d=>d.slice(prefix.length)+'/'),...Object.keys(files).filter(f=>f.startsWith(prefix)&&!f.slice(prefix.length).includes('/')).map(f=>f.slice(prefix.length))];}
// Arithmetic only: no eval, functions, identifiers or JavaScript execution.
export function calculate(expression){if(expression.length>200)throw Error('Expression too long.');const compact=expression.replace(/\s+/g,'');const tokens=compact.match(/(?:\d+(?:\.\d*)?|\.\d+)|[()+*/%\-]/g)||[];if(!tokens.length||tokens.join('')!==compact)throw Error('Use numbers and + - * / % ( ).');let i=0;function atom(){const t=tokens[i++];if(t==='+'||t==='-')return (t==='-'?-1:1)*atom();if(t==='('){const x=add();if(tokens[i++]!==')')throw Error('Missing )');return x;}if(t===undefined||!/^\d|^\./.test(t))throw Error('Expected number');return Number(t);}function mul(){let x=atom();while(['*','/','%'].includes(tokens[i])){const op=tokens[i++],y=atom();x=op==='*'?x*y:op==='/'?x/y:x%y;}return x;}function add(){let x=mul();while(['+','-'].includes(tokens[i])){const op=tokens[i++],y=mul();x=op==='+'?x+y:x-y;}return x;}const result=add();if(i!==tokens.length||!Number.isFinite(result))throw Error('Invalid or non-finite result.');return result;}
const sample=[10,20,30,40,50];
export const scripts = {'hello.py':'print("Hello from HA-Shell!")','stats.py':'import statistics\nvalues = [10, 20, 30, 40, 50]\nprint("Mean:", statistics.mean(values))\nprint("Median:", statistics.median(values))','hello.js':'console.log("Hello from HA-Shell!")','stats.js':'const values = [10, 20, 30, 40, 50];\nconsole.log("Mean:", values.reduce((a,b)=>a+b,0)/values.length);'};
const questions=[['What does SQL stand for?','a) Structured Query Language','b) Software Quality Logic','c) Sequential Query List','a'],['Which tool is used for version control?','a) Pandas','b) Git','c) Tailwind CSS','b'],['What is supervised learning trained on?','a) Only random noise','b) No data','c) Labelled examples','c']];
const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const winner=b=>wins.find(w=>b[w[0]]&&w.every(i=>b[i]===b[w[0]]))?.map(i=>b[i])[0]||'';
const board=b=>[0,3,6].map(i=>b.slice(i,i+3).map((x,j)=>x||String(i+j+1)).join(' | ')).join('\n---------\n');
export function initialSession(){return {cwd:'/',quiz:null,game:null};}
export function localCommand(raw,session,history){const [head,...words]=raw.trim().split(/\s+/);const cmd=head.toLowerCase(), arg=raw.trim().slice(head.length).trim(), lower=arg.toLowerCase();const s={...session};let out;switch(cmd){
case 'help':out=lower?(Object.hasOwn(groups,lower)?Object.entries(groups[lower]).map(([k,v])=>`${k.padEnd(12)} ${v}`):['Unknown category. Type help.']):['HA-Shell 2.0 — command groups',...Object.keys(groups).map(k=>`help ${k}`),'Use man <command> for details.'];break;
case 'man':out=[Object.hasOwn(manuals,lower)?manuals[lower]:'Unknown command. Type help.'];break;
case 'whoami':out=['Harshad Ahire'];break;
case 'about':out=[about];break;
case 'skills':out=[skills];break;
case 'education':out=['AI and Data Science student.',link('Education section','/#education')];break;
case 'experience':out=[link('Experience section','/#experience')];break;
case 'projects':out=['FEATURED PROJECTS',...projects.map(p=>`${p.id.padEnd(12)} ${p.title} — ${p.summary}`),'open <project-id> for links'];break;
case 'open':{const p=projects.find(p=>p.id===lower||p.title.toLowerCase()===lower);out=p?[p.title,p.summary,...[p.live&&link('Live Site',p.live),p.code&&link('Source Code',p.code)].filter(Boolean),...(!p.live&&!p.code?['No public links supplied.']:[])]:['Project not found. Type projects.'];break;}
case 'contact':case 'hire':out=["LET'S BUILD SOMETHING TOGETHER",about,link('Résumé','/resume.pdf'),link('LinkedIn','https://www.linkedin.com/in/harshad-ahire/'),link('WhatsApp',whatsapp),link('Contact section','/#contact')];break;
case 'whatsapp':out=[link('Chat on WhatsApp',whatsapp)];break;
case 'resume':out=[link('View résumé (PDF)','/resume.pdf')];break;
case 'github':out=[link('GitHub profile','https://github.com/harshadahire77')];break;
case 'ls':{const items=listPath(resolvePath(s.cwd,arg||'.'));out=items?[items.join('   ')||'(empty)']:['Directory not found.'];break;}
case 'cd':{const path=resolvePath(s.cwd,arg||'/');if(dirs.includes(path)){s.cwd=path;out=[];}else out=['Directory not found.'];break;}
case 'pwd':out=[s.cwd];break;
case 'cat':{const p=resolvePath(s.cwd,arg);out=[Object.hasOwn(files,p)?files[p]:'File not found.'];break;}
case 'tree':out=['/',...dirs.slice(1).flatMap(d=>['├── '+d.slice(1)+'/',...listPath(d).map(f=>'│   ├── '+f)])];break;
case 'calc':out=[String(calculate(arg))];break;
case 'json':out=[JSON.stringify(JSON.parse(arg),null,2)];break;
case 'base64':{const m=arg.match(/^(encode|decode)\s+([\s\S]+)$/i);if(!m){out=['Usage: base64 encode|decode <text>'];break;}out=[m[1].toLowerCase()==='encode'?btoa(String.fromCharCode(...new TextEncoder().encode(m[2]))):new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(m[2]),c=>c.charCodeAt(0)))];break;}
case 'uuid':out=[crypto.randomUUID()];break;
case 'echo':out=[arg];break;
case 'date':out=[new Date().toLocaleDateString(undefined,{dateStyle:'full'})];break;
case 'time':out=[new Date().toLocaleTimeString()];break;
case 'history':out=history.map((x,i)=>`${i+1}  ${x}`);break;
case 'dataset':out=['SYNTHETIC DATASET — not real customer data','[10, 20, 30, 40, 50]','Try analyze, datafix demo or ml demo.'];break;
case 'analyze':out=[`Count: ${sample.length}`,`Mean: ${sample.reduce((a,b)=>a+b,0)/sample.length}`,'Median: 30','Min: 10 | Max: 50','Population standard deviation: '+Math.sqrt(sample.reduce((a,b)=>a+(b-30)**2,0)/sample.length).toFixed(3)];break;
case 'datafix':out=['DATAFIX CONCEPT DEMO — local synthetic rules, not the full AI product','Raw: [10, null, 20, 20, "bad", 30]','Remove missing and nonnumeric values → [10, 20, 20, 30]','Demo policy: remove exact duplicates → [10, 20, 30]','Verified: 3 numeric values. Real duplicates may be valid.',link('Open DataFix AI','https://datafix-ai.streamlit.app/')];break;
case 'ml':out=['Toy linear regression: training points (1,2), (2,4), (3,6).','Learned slope = 2, intercept = 0.','Try predict 5. This is illustrative, not a deployed ML model.'];break;
case 'predict':{const n=Number(arg);out=arg&&Number.isFinite(n)&&Number.isFinite(2*n)?[`Toy model y=2x: ${2*n}`]:['Usage: predict <finite number>'];break;}
case 'python':out=['Python samples (Pyodide; downloads runtime on first use)','run hello.py','run stats.py'];break;
case 'javascript':out=['JavaScript samples','run hello.js','run stats.js'];break;
case 'quiz':s.quiz={index:0,score:0};out=questions[0].slice(0,4).concat('Type answer a, b or c.');break;
case 'answer':{if(!s.quiz){out=['Type quiz first.'];break;}if(!/^[abc]$/.test(lower)){out=['Type answer a, b or c.'];break;}const q=questions[s.quiz.index],correct=lower===q[4],score=s.quiz.score+Number(correct),index=s.quiz.index+1;out=[correct?'Correct!':'Correct answer: '+q[4]];if(index===questions.length){out.push(`Final score: ${score}/${questions.length}`);s.quiz=null;}else{s.quiz={index,score};out.push(...questions[index].slice(0,4));}break;}
case 'tictactoe':s.game=Array(9).fill('');out=['You are X. Enter move 1–9.',board(s.game)];break;
case 'move':{if(!s.game){out=['Type tictactoe first.'];break;}const i=Number(arg)-1,b=s.game.slice();if(!/^[1-9]$/.test(arg)||b[i]){out=['Choose an empty square 1–9.'];break;}b[i]='X';if(!winner(b)&&b.includes('')){const empty=b.map((v,j)=>v?-1:j).filter(j=>j>=0);const choose=empty.find(j=>winner(b.map((v,k)=>k===j?'O':v))==='O')??empty.find(j=>winner(b.map((v,k)=>k===j?'X':v))==='X')??(empty.includes(4)?4:empty[0]);b[choose]='O';}const w=winner(b);out=[board(b)];if(w||!b.includes('')){out.push(w?`${w} wins!`:'Draw.');s.game=null;}else{s.game=b;out.push('Your move.');}break;}
case 'joke':out=['Why do programmers prefer dark mode? Because light attracts bugs.'];break;
case 'hack':out=['[SIMULATION] Checking virtual modules…','[ OK ] No real systems were accessed.'];break;
case 'sudo':out=['Nice try. This is a virtual shell, not an operating system.'];break;
case 'neofetch':out=['HA  | HA-DOS 2.0','    | React + Vite','    | 7 featured projects','    | Virtual shell · no OS access'];break;
default:out=[`Command not found: ${head}. Type help.`];}
return {session:s,output:out};}
