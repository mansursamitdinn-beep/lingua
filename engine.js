const ACCOUNT_KEY="linguax.accounts.v1", SESSION_KEY="linguax.session.v1";
const POINTS=[0,1,5,10];
const totalLessons=DATA.reduce((n,l)=>n+l.length,0);
const coreLessons=DATA.slice(0,6).flat();
const clone=x=>JSON.parse(JSON.stringify(x));
const readJSON=(store,key,fallback)=>{try{return JSON.parse(store.getItem(key))??fallback}catch{return fallback}};
function accounts(){return readJSON(localStorage,ACCOUNT_KEY,[])}
function putAccounts(list){localStorage.setItem(ACCOUNT_KEY,JSON.stringify(list));}
function blankProgress(){return {lessons:{},rewards:{},favorites:[],bookmarks:{},read:[],cert:null};}
function newProgress(){return Object.fromEntries(Object.keys(LANGS).map(l=>[l,blankProgress()]));}
function currentSession(){return readJSON(sessionStorage,SESSION_KEY,null)||readJSON(localStorage,SESSION_KEY,null)}
function storeSession(id,remember){localStorage.removeItem(SESSION_KEY);sessionStorage.removeItem(SESSION_KEY);(remember?localStorage:sessionStorage).setItem(SESSION_KEY,JSON.stringify(id));}
function clearSession(){localStorage.removeItem(SESSION_KEY);sessionStorage.removeItem(SESSION_KEY);}
function randomHex(n=16){return Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>x.toString(16).padStart(2,"0")).join("");}
async function hashSecret(secret,salt){if(!globalThis.crypto?.subtle)throw new Error("cryptoUnavailable");let enc=new TextEncoder();const key=await crypto.subtle.importKey("raw",enc.encode(secret),"PBKDF2",false,["deriveBits"]);const bits=await crypto.subtle.deriveBits({name:"PBKDF2",salt:enc.encode(salt),iterations:210000,hash:"SHA-256"},key,256);return Array.from(new Uint8Array(bits),b=>b.toString(16).padStart(2,"0")).join("");}
async function recoveryData(){const code=randomHex(10).toUpperCase().match(/.{1,5}/g).join("-"),salt=randomHex();return {code,salt,hash:await hashSecret(code.replace(/-/g,""),salt)};}
function normalizedCode(s){return s.toUpperCase().replace(/[^A-Z0-9]/g,"");}
function localDay(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");}
function dayOffset(n){const d=new Date();d.setDate(d.getDate()+n);return localDay(d);}
function stats(progress){const all=Object.values(progress.lessons);const done=all.filter(x=>x.stars>0).length;const points=coreLessons.reduce((s,r)=>s+POINTS[progress.lessons[r.id]?.stars||0],0);return {done,coreDone:coreLessons.filter(r=>progress.lessons[r.id]?.stars>0).length,advancedDone:DATA.slice(6).flat().filter(r=>progress.lessons[r.id]?.stars>0).length,points,rating:Math.min(100,points/750*100),stars:all.reduce((n,x)=>n+x.stars,0),xp:all.reduce((n,x)=>n+POINTS[x.stars],0),perfect:all.some(x=>x.score===100)};}
function levelOpen(p,n){return n===0||DATA.slice(0,n).every(level=>level.every(r=>p.lessons[r.id]?.stars>0));}
function lessonOpen(p,n,i){return levelOpen(p,n)&&(i===0||DATA[n].slice(0,i).every(r=>p.lessons[r.id]?.stars>0));}
function levelInfo(p,n){const rows=DATA[n],done=rows.filter(r=>p.lessons[r.id]?.stars>0).length,score=rows.reduce((s,r)=>s+(p.lessons[r.id]?.score||0),0)/rows.length;return {done,total:rows.length,complete:done===rows.length,score,stars:done===rows.length?starCount(score):0};}
function starCount(score){return score>=90?3:score>=70?2:score>=50?1:0;}
function certificateEligible(p){let s=stats(p);return s.coreDone===75&&s.rating>=90;}
function nextLesson(p){for(let n=0;n<DATA.length;n++)for(let i=0;i<DATA[n].length;i++)if(!(p.lessons[DATA[n][i].id]?.stars>0))return {n,i};return null;}
function shuffle(arr){let a=arr.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function norm(s){return String(s??"").normalize("NFC").toLocaleLowerCase().replace(/[\p{P}\p{S}\s]+/gu," ").trim();}
function compare(a,b,lang){let x=norm(a),y=norm(b);return lang==="zh"?x.replace(/ /g,"")===y.replace(/ /g,""):x===y;}
function refLang(target,ui){return target===ui?(target==="en"?"ru":"en"):ui;}
function chunks(s,lang){if(lang==="zh"){let a=s.match(/[^，。！？、；：]+[，。！？、；：]?/g)||[s];return a.flatMap(v=>v.length>13?v.match(/.{1,5}/gu):[v]);}let words=s.split(" ");if(words.length>16){let n=Math.ceil(words.length/10);return Array.from({length:Math.ceil(words.length/n)},(_,i)=>words.slice(i*n,i*n+n).join(" "));}return words;}
function choices(correct,others){return shuffle([...new Set([correct,...shuffle(others)])].slice(0,4));}
function questions(lang,n,i,ui){const row=DATA[n][i], ref=refLang(lang,ui),pool=DATA[n].filter(r=>r.id!==row.id),target=row[lang],meaning=row[ref],explain=meaning+" ↔ "+target,alt=pool[(i+2)%pool.length];
 const qs=[
 {type:"choice",prompt:"chooseMeaning",text:target,options:choices(meaning,pool.map(x=>x[ref])),answer:meaning,explain},
 {type:"choice",prompt:"chooseTarget",text:meaning,options:choices(target,pool.map(x=>x[lang])),answer:target,explain},
 {type:"listen",prompt:"listenQuestion",audio:target,options:choices(target,pool.map(x=>x[lang])),answer:target,explain},
 ];
 let parts=chunks(target,lang);
 if(parts.length>1){
 const idx=Math.floor(parts.length/2),missing=parts[idx];
 const decoys=pool.flatMap(r=>chunks(r[lang],lang)).filter(x=>x!==missing);
 qs.push({type:"choice",prompt:"fillBlank",text:parts.map((x,j)=>j===idx?"_____":x).join(lang==="zh"?"":" "),sub:meaning,options:choices(missing,decoys),answer:missing,explain});
 qs.push({type:"order",prompt:"orderWords",text:meaning,parts:shuffle(parts.map((word,k)=>({word,k}))),answer:target,explain});
 }else{
 qs.push({type:"choice",prompt:"trueFalse",text:target,sub:alt[ref],options:["true","false"],answer:"false",explain});
 qs.push({type:"choice",prompt:"trueFalse",text:target,sub:meaning,options:["true","false"],answer:"true",explain});
 }
 qs.push({type:"write",prompt:"writeTarget",text:meaning,answer:target,explain});
 if(n<=1){
 const picture=PICTURES[n*10+i];
 qs.push({type:"picture",prompt:"pictureQuestion",text:picture.icon,options:choices(picture[lang],PICTURES.filter(x=>x!==picture).map(x=>x[lang])),answer:picture[lang],explain:picture[lang]+" ↔ "+picture[ref]});
 }
 const pairs=[row,pool[i%pool.length],pool[(i+2)%pool.length]].map((r,k)=>({id:k,target:r[lang],meaning:r[ref]}));
 qs.push({type:i%3===2&&n<=2?"memory":"pairs",prompt:i%3===2&&n<=2?"memoryQuestion":"pairQuestion",pairs,right:shuffle(pairs),cards:shuffle(pairs.flatMap(p=>[{id:p.id+"a",pair:p.id,text:p.target},{id:p.id+"b",pair:p.id,text:p.meaning}])),answer:"all",explain:pairs.map(p=>p.target+" ↔ "+p.meaning).join(" / ")});
 if(n===0&&i===4){return [...COLORS.map(c=>({type:"color",prompt:"colorQuestion",text:c[lang],answer:c.hex,options:shuffle(COLORS),explain:c[lang]+" · "+c[ref],color:c.hex})),...qs];}
 if(n>=5){qs.push({type:"choice",prompt:"trueFalse",text:target,sub:i%2?meaning:alt[ref],options:["true","false"],answer:i%2?"true":"false",explain});}
 return qs;
}
function booksFor(lang){let books=READING.map((b,i)=>({...b,id:"story-"+i,type:"story"}));DATA.forEach((rows,n)=>{books.push({id:"reader-"+n,type:"collection",level:n,title:null,lines:rows.slice(0,n===5?10:8)});books.push({id:"poem-"+n,type:"poetry",level:n,title:null,lines:POEMS[n]});});return books;}
function bookTitle(b,lang){return b.title?.[lang]|| (b.type==="poetry"?t("poetry")+" · "+LEVELS[b.level]:t("practiceReader")+" · "+LEVELS[b.level]);}
// Independent writing drafts live in IndexedDB; an unavailable database does not prevent lessons.
let dbPromise;
function draftDB(){if(!globalThis.indexedDB)return Promise.resolve(null);if(!dbPromise)dbPromise=new Promise(resolve=>{try{let req=indexedDB.open("linguax-writing",1);req.onupgradeneeded=()=>{req.result.createObjectStore("drafts");};req.onsuccess=()=>resolve(req.result);req.onerror=()=>resolve(null);req.onblocked=()=>resolve(null);}catch{resolve(null);}});return dbPromise;}
async function loadDraft(key){const db=await draftDB();if(!db)return "";return new Promise(resolve=>{try{let r=db.transaction("drafts","readonly").objectStore("drafts").get(key);r.onsuccess=()=>resolve(r.result||"");r.onerror=()=>resolve("");}catch{resolve("");}});}
async function storeDraft(key,text){const db=await draftDB();if(db)try{db.transaction("drafts","readwrite").objectStore("drafts").put(String(text).slice(0,20000),key);}catch{}}
async function deleteDrafts(id){const db=await draftDB();if(db)try{let s=db.transaction("drafts","readwrite").objectStore("drafts"),r=s.openCursor();r.onsuccess=()=>{let c=r.result;if(c){if(String(c.key).startsWith(id+"|"))c.delete();c.continue();}};}catch{}}
