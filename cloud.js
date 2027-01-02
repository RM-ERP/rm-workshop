// الربط بين السيستم وقاعدة البيانات السحابية: دخول، حفظ، شغل من غير نت، ونسخ احتياطي.
{
const COLS=['models','items','parties','log','meta','orders','photos','ads','leads','wants','debts','assets','web','posts','prods','cases','cust'];
const $=i=>document.getElementById(i);
const TXT={'auth/invalid-credential':'الإيميل أو الباسورد غلط.','auth/wrong-password':'الإيميل أو الباسورد غلط.','auth/user-not-found':'مفيش حساب بالإيميل ده.','auth/invalid-email':'الإيميل مكتوب غلط.','auth/email-already-in-use':'الإيميل ده عليه حساب. دوس دخول.','auth/weak-password':'الباسورد لازم 6 حروف أو أكتر.','auth/too-many-requests':'محاولات كتير. استنى شوية وجرّب تاني.','auth/network-request-failed':'مفيش نت. جرّب تاني.','auth/operation-not-allowed':'الدخول بالإيميل مش متفعّل في Firebase.','permission-denied':'قاعدة البيانات رافضة. راجع القواعد في Firebase.'};
const say=e=>TXT[e&&e.code]||'حصلت مشكلة، جرّب تاني.';
let fs=null,auth=null,user=null,give;
const got=new Promise(r=>give=r);
const base=()=>fs.collection('users').doc(user.uid);
const gate=h=>{$('gate').innerHTML=h;$('gate').hidden=false;$('view').hidden=$('nav').hidden=true;$('msg').hidden=true};
const ungate=()=>{$('gate').hidden=true;$('view').hidden=$('nav').hidden=false};
function bar(t){let b=$('warn');if(!b){b=document.createElement('div');b.id='warn';b.setAttribute('role','alert');b.style.cssText='background:#b3201a;color:#fff;padding:10px 16px;text-align:center';document.body.prepend(b)}b.textContent=t;b.hidden=!t}
// شريط ثابت لحد ما كل الحركات توصل للسحابة
const wait={};let bad='';
function status(){const n=Object.values(wait).some(Boolean);bar(bad||(n?(navigator.onLine?'بيبعت آخر حركات للسحابة…':'مفيش نت. حركاتك محفوظة على الموبايل ده بس، وهتتبعت لما النت يرجع.'):navigator.onLine?'':'مفيش نت. سجّل عادي، وهيتبعت لوحده لما النت يرجع.'))}
let sT;const later=()=>{clearTimeout(sT);sT=setTimeout(status,1200)};
// الكتابة بتتحفظ على الموبايل فوراً، وبتتبعت للسحابة أول ما النت ييجي
const write=p=>new Promise((ok,no)=>{let done=false;const t=setTimeout(()=>{done=true;ok()},1500);p.then(()=>{clearTimeout(t);if(!done)ok()},e=>{clearTimeout(t);if(done){bad='في حركة ما اتحفظتش على السحابة: '+say(e)+' راجع السجل.';status()}else no(e)})});
const api={collection:(c,o)=>({onSnapshot:(n,e)=>(o?base().collection(c).orderBy(o[0],o[1]).limit(o[2]):base().collection(c)).onSnapshot({includeMetadataChanges:true},s=>{wait[c]=!!s.metadata.hasPendingWrites;later();n(s)},e)}),
 doc:p=>{const [c,i]=p.split('/'),d=base().collection(c).doc(i);return{set:x=>write(d.set(x)),update:x=>write(d.set(x,{merge:true})),delete:()=>write(d.delete())}}};
self.claude={use:n=>n==='db'?got:Promise.resolve(null)};
// الموظفين: كل واحد حسابه في members/{uid}، وصاحب الشغل بس اللي بيضيف ويوقف
self.RM={role:'owner',say,
 uid0:()=>user.uid,
 // حفظ مجموعة مرة واحدة
 async many(col,w){for(let k=0;k<w.length;k+=400){const b=fs.batch();for(const [i,x] of w.slice(k,k+400))b.set(base().collection(col).doc(i),x);await write(b.commit())}},
 // نسخة الكتالوج العامة: pub/{uid}_w للجملة و pub/{uid}_r للقطاعي
 pub:(k,x)=>Promise.race([fs.collection('pub').doc(user.uid+'_'+k).set({...x,o:user.uid}),new Promise((_,n)=>setTimeout(()=>n({code:'slow'}),15000))]),
 onStaff:(n,e)=>fs.collection('members').where('o','==',user.uid).onSnapshot(s=>n(s.docs.map(d=>({id:d.id,...d.data()}))),e),
 setStaff:(id,on)=>fs.collection('members').doc(id).set({on},{merge:true}),
 async addStaff(o){const a=firebase.initializeApp(self.RM_CONFIG,'staff'+Date.now());try{const au=a.auth();await au.setPersistence('none');const r=await au.createUserWithEmailAndPassword(o.email,o.pw);await fs.collection('members').doc(r.user.uid).set({o:user.uid,n:o.n,email:o.email,role:'col',on:true});await au.signOut()}finally{a.delete().catch(()=>{})}},
 send:(id,x)=>write(fs.collection('users').doc(self.RM.me.o).collection('inbox').doc(id).set(x)),
 watch(b,m,e){const R=fs.collection('users').doc(self.RM.me.o);R.collection('board').onSnapshot(b,e);R.collection('inbox').where('by','==',user.uid).onSnapshot({includeMetadataChanges:true},s=>{wait.inbox=!!s.metadata.hasPendingWrites;later();m(s)},e)}};
function login(){gate(`<main style="padding-top:24px"><h2>دخول السيستم</h2><form id="lg"><label for="em">الإيميل<input id="em" type="email" autocomplete="username" inputmode="email" dir="ltr" required></label><label for="pw">الباسورد<input id="pw" type="password" autocomplete="current-password" dir="ltr" minlength="6" required></label><p id="le" class="bad" role="alert"></p><button class="pri save">دخول</button>${/[?&]new\b/.test(location.search)?'<p><button type="button" id="nu" style="width:100%">أول مرة: اعمل حساب</button></p>':''}<p><button type="button" id="fp" style="width:100%">نسيت الباسورد</button></p></form></main>`);
 const go=async f=>{$('le').textContent='';try{await f()}catch(e){$('le').textContent=say(e)}};
 $('lg').onsubmit=e=>{e.preventDefault();go(()=>auth.signInWithEmailAndPassword($('em').value.trim(),$('pw').value))};
 if($('nu'))$('nu').onclick=()=>{if($('lg').reportValidity())go(()=>auth.createUserWithEmailAndPassword($('em').value.trim(),$('pw').value))};
 $('fp').onclick=()=>{if(!$('em').reportValidity())return;go(async()=>{await auth.sendPasswordResetEmail($('em').value.trim());$('le').textContent='بعتنالك رسالة على الإيميل.'})}}
function check(j){const d=j&&j.app==='rm-workshop'&&j.data;if(!d||typeof d!=='object')return null;for(const c of COLS)if(d[c]&&typeof d[c]!=='object')return null;return d.models&&d.meta?d:null}
async function restore(file){const d=check(JSON.parse(await file.text()));if(!d)throw{code:'bad-file'};const w=[];for(const c of COLS)for(const [i,x] of Object.entries(d[c]||{}))if(c!=='meta')w.push([c,i,x]);for(const [i,x] of Object.entries(d.meta))w.push(['meta',i,x]);
 for(let k=0;k<w.length;k+=400){const b=fs.batch();for(const [c,i,x] of w.slice(k,k+400))b.set(base().collection(c).doc(i),x);await b.commit()}}
function first(){gate(`<main style="padding-top:24px"><h2>الدفتر لسه فاضي</h2><p>اختار ملف البداية أو آخر نسخة احتياطية عندك (بينتهي بـ json).</p><label for="rf">الملف<input id="rf" type="file" accept=".json,application/json" style="padding:10px"></label><p id="le" class="bad" role="alert"></p><p><button id="lo" style="width:100%">خروج</button></p></main>`);$('lo').onclick=()=>auth.signOut();
 $('rf').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;$('le').textContent='بيترفع…';try{await restore(f);ungate();$('msg').hidden=false;give(api)}catch(x){$('le').textContent=x&&x.code&&x.code!=='bad-file'?say(x):'الملف ده مش نسخة من السيستم.'}}}
async function enter(){$('gate').hidden=true;$('msg').hidden=false;let s;
 try{s=await base().collection('meta').get({source:'cache'});if(!s.empty){ungate();return give(api)}}catch(e){}
 try{s=await base().collection('meta').get()}catch(e){return gate(`<main style="padding-top:24px"><h2>مش قادر يفتح الدفتر</h2><p class="bad">${say(e)}</p><p><button onclick="location.reload()" style="width:100%">جرّب تاني</button></p></main>`)}
 if(!s.empty){ungate();return give(api)}
 try{const m=await fs.collection('members').doc(user.uid).get();if(m.exists&&m.data().o!==user.uid){self.RM.role='col';self.RM.uid=user.uid;self.RM.me=m.data();ungate();return give(api)}}catch(e){}
 if(s.metadata.fromCache)return gate('<main style="padding-top:24px"><h2>محتاج نت أول مرة</h2><p>افتح النت وجرّب تاني عشان ينزل الدفتر.</p><p><button onclick="location.reload()" style="width:100%">جرّب تاني</button></p></main>');
 first()}
async function backup(){const data={};for(const c of COLS){data[c]={};(await base().collection(c).get({source:'cache'})).docs.forEach(d=>data[c][d.id]=d.data())}
 const n=new Date(),nm=`RM_Backup_${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}.json`,f=new File([JSON.stringify({app:'rm-workshop',v:1,data})],nm,{type:'application/json'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{return await navigator.share({files:[f]})}catch(e){if(e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=nm;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
async function leave(b){b.textContent='بيتأكد إن كله اترفع…';const ok=await Promise.race([fs.waitForPendingWrites().then(()=>true,()=>false),new Promise(r=>setTimeout(()=>r(false),6000))]);if(ok)return auth.signOut();delete b.dataset.sure;b.textContent='خروج من الحساب';bad='مش هينفع تخرج دلوقتي: في حركات لسه ما وصلتش للسحابة. افتح النت وجرّب تاني.';status();setTimeout(()=>{bad='';status()},8000)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-cloud]');if(!b)return;if(b.dataset.cloud==='backup')backup().catch(x=>bar(say(x)));else if(b.dataset.sure)leave(b);else{b.dataset.sure=1;b.textContent='متأكد؟ دوس تاني عشان تخرج'}});
addEventListener('offline',status);addEventListener('online',status);
document.addEventListener('DOMContentLoaded',()=>{
 if(!self.RM_CONFIG)return gate('<main style="padding-top:24px"><h2>فاضل ربط قاعدة البيانات</h2><p>ملف config.js لسه فاضي.</p></main>');
 firebase.initializeApp(self.RM_CONFIG);auth=firebase.auth();fs=firebase.firestore();fs.enablePersistence({synchronizeTabs:true}).catch(()=>{});
 auth.onAuthStateChanged(u=>{if(u&&user&&u.uid===user.uid)return;if(!u){if(user)return location.reload();return login()}user=u;status();enter()});
 if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})});
}
