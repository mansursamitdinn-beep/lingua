/* Run with Node.js: node tests/check.cjs. No dependencies. Uses a lightweight DOM stub, not a real browser. */
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('node:assert/strict'),{webcrypto}=require('node:crypto');
const root=path.join(__dirname,'..');
const elements={};
function element(){return {innerHTML:"",textContent:"",dataset:{},classList:{add(){},remove(){}},style:{},showModal(){this.open=true},close(){this.open=false},addEventListener(){}}}
function storage(){const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)};}
const doc={querySelector:s=>elements[s]||(elements[s]=element()),documentElement:element(),addEventListener(){},body:element()};
const context=vm.createContext({console,crypto:webcrypto,localStorage:storage(),sessionStorage:storage(),document:doc,window:{scrollTo(){}},FormData:class{constructor(f){this.data=f.data;}get(k){return this.data[k]??null;}has(k){return k in this.data;}},TextEncoder,Date,Math,setTimeout,clearTimeout,URL,Blob,assert});
const scripts=['data.js','i18n.js','engine.js','app.js'].map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n');
vm.runInContext(scripts,context,{filename:'linguax-bundle.js'});
async function run(){
 await vm.runInContext(`(async()=>{
 assert.equal(totalLessons,105);assert.equal(coreLessons.length,75);assert.equal(DATA.flat().length*Object.keys(LANGS).length,525);
 assert.equal(DATA[5].length,25);assert.equal(POEMS.length,9);
 for(let n=0;n<DATA.length;n++)for(let r of DATA[n]){
  for(let l of Object.keys(LANGS))assert.ok(r[l]&&r[l].length);assert.ok(r.pinyin);
 }
 for(let l of Object.keys(LANGS)){
  assert.equal(new Set(DATA.flat().map(r=>r[l])).size,105);
  assert.equal(booksFor(l).length,21);
  for(let u of UI_LANGS)for(let n=0;n<DATA.length;n++)for(let i=0;i<DATA[n].length;i++){
   let qs=questions(l,n,i,u);assert.ok(qs.length>=7);
   for(let q of qs){
    assert.ok(q.answer!==undefined&&q.explain&&STR[q.prompt],JSON.stringify(q));
    if(["choice","picture","listen"].includes(q.type))assert.ok(q.options.includes(q.answer));
    if(q.type==="order")assert.ok(compare(q.parts.slice().sort((a,b)=>a.k-b.k).map(x=>x.word).join(l==="zh"?"":" "),q.answer,l));
    if(q.type==="pairs"||q.type==="memory")assert.equal(q.pairs.length,3);
   }
  }
 }
 const p=blankProgress();
 assert.ok(lessonOpen(p,0,0));assert.ok(!lessonOpen(p,0,1));assert.ok(!levelOpen(p,1));
 p.lessons["A-1"]={score:0,stars:0};assert.ok(!lessonOpen(p,0,1));
 p.lessons["A-1"]={score:55,stars:1};assert.ok(lessonOpen(p,0,1));assert.equal(stats(p).points,1);
 p.lessons["A-1"]={score:80,stars:2};assert.equal(stats(p).points,5);
 p.lessons["A-1"]={score:100,stars:3};assert.equal(stats(p).points,10);
 assert.equal(starCount(49),0);assert.equal(starCount(50),1);assert.equal(starCount(70),2);assert.equal(starCount(90),3);
 for(let r of coreLessons)p.lessons[r.id]={score:100,stars:3};
 assert.equal(stats(p).rating,100);assert.equal(stats(p).coreDone,75);assert.ok(certificateEligible(p));assert.ok(levelOpen(p,6));
 for(let r of coreLessons.slice(0,15))p.lessons[r.id]={score:80,stars:2};
 assert.equal(stats(p).rating,90);assert.ok(certificateEligible(p));
 p.lessons[coreLessons[15].id]={score:80,stars:2};assert.ok(!certificateEligible(p));
 p.lessons[coreLessons[15].id]={score:100,stars:3};delete p.lessons[coreLessons[0].id];assert.ok(!certificateEligible(p));
 let salt=randomHex(),h=await hashSecret("Example-pass123",salt);assert.equal(h,await hashSecret("Example-pass123",salt));assert.notEqual(h,await hashSecret("Wrong-pass",salt));
 let rec=await recoveryData();assert.equal(rec.hash,await hashSecret(normalizedCode(rec.code),rec.salt));
 console.log("PASS: 525 lessons, 1,575 lesson/language-interface combinations, books, gates, rating, certification and cryptography");
 // Render authenticated screens, learn states and every question type in the lightweight DOM.
 user={id:"test",first:"Davlat",last:"Test",email:"test@example.invalid",created:"2026-12-09",settings:{ui:"en",theme:"light",goal:15,sound:false,motion:false},progress:newProgress(),days:{},history:[],totalSeconds:0,lastLang:"en",avatar:""};
 putAccounts([user]);storeSession(user.id,true);assert.equal(currentSession(),user.id);
 for(let u of UI_LANGS){uiLang=u;
  for(let page of ["dashboard","courses","library","certs","achievements","profile","settings"]){go(page);assert.ok(document.querySelector("#app").innerHTML.length>1000,page);}
  for(let l of Object.keys(LANGS)){
   go("course",{lang:l});go("level",{lang:l,n:0});startLesson(l,0,0);assert.ok(document.querySelector("#app").innerHTML.includes('data-action="begin"'));
   for(let i of [0,2,4]){study={lang:l,n:0,i,phase:"quiz",qs:questions(l,0,i,u),idx:0,answers:[],selected:null,order:[],checked:false,begin:Date.now()};route={page:"lesson"};
    for(let j=0;j<study.qs.length;j++){study.idx=j;render();assert.ok(document.querySelector("#app").innerHTML.includes('data-action="checkAnswer"'));}
   }
   go("reader",{lang:l,id:"story-0"});assert.ok(document.querySelector("#app").innerHTML.includes('data-action="readingQuiz"'));
  }
 }
 assert.ok(Object.values(STR).every(s=>s.length===3&&s.every(Boolean)));
 console.log("PASS: all screen render paths, all quiz types, all UI translations and sessions (DOM stub)");
 // Exercise real application handlers against stub storage and form objects.
 function form(kind,data){return {dataset:{form:kind},data,querySelector(){return {disabled:false,textContent:"Submit"}},reset(){}}}
 user=null;clearSession();go("register");
 await submitForm(form("register",{first:"Test",last:"Learner",email:"new@example.invalid",pw:"LongPass123!",pw2:"different"}));
 assert.equal(document.querySelector("#form-error").textContent,t("mismatch"));
 assert.equal(accounts().length,1);
 await submitForm(form("register",{first:"Test",last:"Learner",email:"new@example.invalid",pw:"LongPass123!",pw2:"LongPass123!"}));
 assert.ok(user&&user.email==="new@example.invalid");
 assert.ok(!JSON.stringify(accounts()).includes("LongPass123!"));
 const newId=user.id;
 const code=document.querySelector("#modal").innerHTML.match(/[A-F0-9]{5}(?:-[A-F0-9]{5}){3}/)[0];
 closeModal();clearSession();user=null;go("login");
 await submitForm(form("login",{email:"new@example.invalid",pw:"wrong"}));assert.equal(user,null);
 await submitForm(form("login",{email:"new@example.invalid",pw:"LongPass123!"}));assert.equal(user.id,newId);
 user.settings.motion=false;user.settings.sound=false;
 const row=DATA[0][0],qs=questions("tr",0,0,uiLang);
 study={lang:"tr",n:0,i:0,phase:"quiz",qs,begin:Date.now(),answers:qs.map(q=>({correct:true,value:q.answer}))};finishStudy();
 assert.equal(stats(progress("tr")).points,10);assert.equal(progress("tr").lessons[row.id].score,100);
 study={lang:"tr",n:0,i:0,phase:"quiz",qs,begin:Date.now(),answers:qs.map(q=>({correct:false,value:"x"}))};finishStudy();
 assert.equal(stats(progress("tr")).points,10);assert.equal(progress("tr").lessons[row.id].score,100);
 clearSession();user=null;go("forgot");
 await submitForm(form("forgot",{email:"new@example.invalid",code,pw:"ChangedPass321!",pw2:"ChangedPass321!"}));
 assert.equal(route.page,"login");
 closeModal();
 await submitForm(form("login",{email:"new@example.invalid",pw:"LongPass123!"}));assert.equal(user,null);
 await submitForm(form("login",{email:"new@example.invalid",pw:"ChangedPass321!"}));assert.equal(user.id,newId);
 assert.equal(stats(progress("tr")).points,10);
 assert.notEqual(accounts().find(x=>x.id==="test").progress.tr.lessons["A-1"],user.progress.tr.lessons["A-1"]);
 console.log("PASS: actual register/login/recovery handlers, per-account state and non-duplicating best score (DOM stub)");

 })()`,context);
}
run().catch(e=>{console.error(e);process.exitCode=1});
