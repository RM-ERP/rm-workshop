'use strict';
{
const $=i=>document.getElementById(i);
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ar=s=>String(s??'').replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const N=x=>{if(typeof x==='number')return isFinite(x)?x:0;const v=parseFloat(String(x??'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/٫/g,'.').replace(/[,٬،\s]/g,''));return isFinite(v)?v:0};
const f=x=>{const r=Math.round(x*10)/10;const t=ar(Math.abs(r).toLocaleString('en-US'));return r<0?'\u2066-'+t+'\u2069':t};
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>iso(new Date());const D=s=>{const [y,m,d]=String(s).split('-').map(Number);return new Date(y,m-1,d)};
const dd=s=>s?h(D(s).toLocaleDateString('ar-EG',{weekday:'short',day:'numeric',month:'numeric'})):'';
const CAT={sole:'نعل',bt:'باطس',fab:'قماش أو جلد',acc:'اكسسوار',up:'وش جاهز',box:'كراتين',pap:'ورق وأكياس',oth:'كلة وغيره'};
const PT={c:'زبون',s:'مورد',w:'ورشة تفصيل',e:'عامل'};
const PM={c:'كاش',w:'محفظة',i:'انستاباي'};
const SRC={old:'زبون من عندنا',fb:'فيسبوك',tt:'تيك توك',gr:'جروبات',shop:'محلات',oth:'تاني'},CH={w:'جملة',r:'قطعة أونلاين'};
const srcOf=e=>e.src||S.parties[e.p]?.src||'old';
const LOAN=['دعم تشغيل','سلفة'],CIN=['دعم تشغيل','رصيد أول المدة','سلفة','دخل تاني'],WORK='عامل (يومية أو سلفة)',SUP=['كلة','غسول','لوازم تقفيل'],EXP=['إيجار','كهرباء','مياه','مصروف ورشة','نقل وشحن','إعلانات'],COUT=[WORK,'كهرباء','مياه','إيجار','مصروف ورشة',...SUP,'نقل وشحن','إعلانات','قسط','مصروف البيت','سداد سلفة'];
const S={models:{},items:{},parties:{},log:{},meta:{}};let db=null,ready={},tab='pos',seg={acc:'c',mod:'cost',stk:'m'},C={},find='',logK='',calcQ={};
const list=o=>Object.entries(o).map(([id,v])=>({id,...v}));
const byName=(a,b)=>String(a.n).localeCompare(String(b.n),'ar');
const X={inbox:[],staff:[],trash:[],board:{}};
const nm=(t,id)=>S[t][id]?.n||'محذوف';
const upCost=m=>N(m.fm)>0&&N(m.pm)>0?N(m.fm)/N(m.pm)+N(m.ac)+N(m.cut)+N(m.bk):N(m.up);
const cost=m=>m?N(m.sp)+N(m.bt)+upCost(m)+N(m.asm)+N(m.ct)+N(m.pp)+N(m.ex):0;
/* الفاتورة ممكن يبقى فيها كذا سطر (ln). الحركات القديمة سطر واحد. */
const LN=e=>e.ln&&e.ln.length?e.ln:[{m:e.m,i:e.i,q:e.q,u:e.u,c:e.c}];
const AL=e=>e.al||(e.a?[{i:e.a,q:e.aq}]:[]);
const qty=e=>LN(e).reduce((n,y)=>n+N(y.q),0),tot=e=>LN(e).reduce((n,y)=>n+N(y.q)*N(y.u),0)-N(e.disc),gainOf=e=>LN(e).reduce((n,y)=>n+N(y.q)*(N(y.u)-N(y.c)),0)-N(e.disc);
const ak=(p,w)=>p&&p!=='c'?p+'|'+(w||''):'c';
const an=k=>{const [p,w]=k.split('|');return PM[p]+(w?' '+w:p==='c'?'':' (من غير رقم)')};
const due=e=>e.k==='pay'?-N(e.amt):tot(e)-N(e.paid);
const set=()=>({lim:1e9,tgt:1,inst:0,bn:'ورشة RM',bp:'',...(S.meta.settings||{})});
function calc(skip){
 const L=list(S.log).filter(e=>e.id!==skip),bal={},M={},I={};let all=0,loan=0,earn=0,work=0,sup=0;const A={c:0},put=(e,v)=>{const k=ak(e.pm,e.wn);A[k]=(A[k]||0)+v;all+=v};
 for(const p of list(S.parties))bal[p.id]=N(p.op);
 for(const m of list(S.models))M[m.id]={up:N(m.ou),fin:N(m.of),shop:0,made:0,sold:0};
 for(const i of list(S.items))I[i.id]=N(i.op);
 const mm=id=>M[id]||(M[id]={up:0,fin:0,shop:0,made:0,sold:0});const use={bt:0,box:0},cat=(c,q)=>{use[c]+=q},last={};
 for(const e of L){const q=N(e.q);
  if(e.p&&['sale','buy','recv','pay'].includes(e.k))bal[e.p]=(bal[e.p]||0)+due(e);
  if(e.k==='sale'){put(e,N(e.paid));for(const y of LN(e)){const x=mm(y.m);x.fin-=N(y.q);x.sold+=N(y.q)}}
  else if(e.k==='buy'){put(e,-N(e.paid));for(const l of LN(e)){const y=last[l.i],w=e.d+String(N(e.ts)).padStart(15,'0'),c=S.items[l.i]?.c;if(!y||w>=y.w)last[l.i]={w,u:N(l.u)};if(c==='oth')sup+=N(l.q)*N(l.u);if(c==='up'&&l.m)mm(l.m).up+=N(l.q);else I[l.i]=(I[l.i]||0)+N(l.q)}}
  else if(e.k==='make'){put(e,-N(e.paid));earn+=q*N(e.u);work+=N(e.paid);const x=mm(e.m),m=S.models[e.m]||{};x.up-=q;x.fin+=q;x.made+=q;const z=e.z||{so:m.sole||'',bt:N(m.bt)>0,ct:N(m.ct)>0};if(z.so in I)I[z.so]-=q;if(z.bt)cat('bt',q);if(z.ct)cat('box',q);}
  else if(e.k==='send'){mm(e.m).shop+=q;if(e.i in I)I[e.i]-=N(e.mt);for(const y of AL(e))if(y.i in I)I[y.i]-=N(y.q)}
  else if(e.k==='recv'){put(e,-N(e.paid));const x=mm(e.m);x.shop-=q;x.up+=q}
  else if(e.k==='pay')put(e,(S.parties[e.p]?.t==='c'?1:-1)*N(e.amt));
  else if(e.k==='move'){put(e,-N(e.amt)-N(e.fee));put({pm:e.pm2,wn:e.wn2},N(e.amt))}
  else if(e.k==='cash'){const s=e.dir==='in'?1:-1;put(e,s*N(e.amt));if(s<0&&e.cat===WORK)work+=N(e.amt);if(s<0&&SUP.includes(e.cat))sup+=N(e.amt);if(LOAN.includes(e.cat)&&s>0)loan+=N(e.amt);if(e.cat==='سداد سلفة')loan-=N(e.amt)}}
 for(const c in use){const a=list(S.items).filter(i=>i.c===c);let q=use[c];a.forEach((i,n)=>{const t=n===a.length-1?q:Math.min(q,Math.max(0,I[i.id]));I[i.id]-=t;q-=t})}
 const sum=t=>list(S.items).filter(i=>i.c===t).reduce((a,i)=>a+I[i.id],0),box=sum('box'),bt=sum('bt');
 let stock=0;for(const i of list(S.items))if(i.c!=='oth')stock+=Math.max(0,I[i.id])*(last[i.id]?last[i.id].u:N(i.u));
 for(const m of list(S.models)){const x=M[m.id];x.can=Math.max(0,Math.min(x.up,m.sole in I?I[m.sole]:0,N(m.bt)>0?bt:1e9,N(m.ct)>0?box:1e9));stock+=Math.max(0,x.up)*upCost(m)+Math.max(0,x.fin)*cost(m)}
 const cash=A.c,left=earn-work-sup,wage=Math.max(0,left);let owed=0,owe=0,pre=0,adv=0;for(const p of list(S.parties)){if(p.t==='e')continue;const b=bal[p.id];if(p.t==='c')b>0?owed+=b:pre-=b;else b>0?owe+=b:adv-=b}
 return{wage,left,earn,work,sup,last,A,all,pre,adv,L,bal,M,I,cash,loan,box,stock,owed,owe,net:all+owed+adv+stock-owe-pre-wage-loan}}
const KN={sale:'بعت',buy:'اشتريت',make:'قفلت',pay:'سداد',send:'وديت للورشة',recv:'استلمت من الورشة',cash:'خزنة',move:'تحويل'};
const LT=(e,t)=>LN(e).map(y=>f(N(y.q))+' '+h(nm(t,t==='items'?y.i:y.m))+' × '+f(N(y.u))).join(' + ');
const wk=e=>(e.ln||[]).map(y=>h(nm('parties',y.p))+' '+f(N(y.amt))).join('، ');
function line(e){const P=()=>h(nm('parties',e.p)),Mo=()=>h(nm('models',e.m));let t,s,v;
 if(e.k==='sale')t='بعت لـ'+P(),s=(e.ch==='r'?'قطعة · ':'')+SRC[srcOf(e)]+' · '+LT(e,'models'),v=f(tot(e));
 else if(e.k==='buy')t='اشتريت من '+P(),s=LT(e,'items'),v=f(tot(e));
 else if(e.k==='make')t='قفلت '+Mo(),s=e.w?h(e.w):'تقفيل',v=f(N(e.q))+' جوز';
 else if(e.k==='send')t='وديت لـ'+P(),s=Mo()+(N(e.mt)?' · '+f(N(e.mt))+' متر':''),v=f(N(e.q))+' وش';
 else if(e.k==='recv')t='استلمت من '+P(),s=Mo(),v=f(N(e.q))+' وش';
 else if(e.k==='pay')t=(S.parties[e.p]?.t==='c'?'قبضت من ':'دفعت لـ')+P(),s='سداد حساب',v=f(N(e.amt));
 else if(e.k==='move')t='تحويل',s='من '+ar(h(an(ak(e.pm,e.wn))))+' إلى '+ar(h(an(ak(e.pm2,e.wn2))))+(N(e.fee)?' · رسوم '+f(N(e.fee)):''),v=f(N(e.amt));
 else t=h(e.cat),s=e.cat===WORK&&e.ln?wk(e):e.dir==='in'?'داخل':'خارج',v=(e.dir==='in'?'':'-')+f(N(e.amt));
 if(N(e.paid))s+=' · '+(e.k==='sale'?'دفع ':'دفعت ')+f(N(e.paid));if(e.k!=='move'&&e.pm&&e.pm!=='c')s+=' · '+ar(h(an(ak(e.pm,e.wn))));if(e.note)s+=' · '+ar(h(e.note));
 return`<button class="row" ${e.k==='sale'?'data-inv':'data-edit'}="${h(e.id)}"><span>${t}${e.no?' <small style="display:inline">#'+f(e.no)+'</small>':''}<small>${dd(e.d)} · ${s}${e.by?' · حصّلها '+h(e.by):''}</small></span><b class="n">${v}</b></button>`}
const srt=a=>a.sort((x,y)=>x.d<y.d?1:x.d>y.d?-1:N(y.ts)-N(x.ts));
const kv=(a,b,c='')=>`<div class="row"><span>${a}</span><b class="n ${c}">${b}</b></div>`;
/* الخطة */
function planDays(){const p=S.meta.plan;if(!p?.days)return[];let d=D(p.start),c=N(p.cash);return p.days.map((x,i)=>{if(i)do d.setDate(d.getDate()+1);while(d.getDay()===5);c+=N(x.i)-N(x.o);return{...x,on:p.on?.[i]||'',n:i,date:iso(d),c,done:!!p.done?.['d'+i]}})}
const dayCard=(x,now)=>`<article class="day ${now?'now':''} ${x.done?'done':''}"><header><b>يوم ${f(x.n+1)} · ${dd(x.date)}</b><button data-done="${x.n}" aria-pressed="${x.done}">${x.done?'رجّعه':'تم'}</button></header><p><b>النهار في الورشة</b>${ar(h(x.a))}</p><p><b>بالليل</b>${ar(h(x.b))}</p>${x.on?`<p><b>أونلاين</b>${ar(h(x.on))}</p>`:''}<small>تقفل ${f(x.m)} · تبيع ${f(x.s)} · المفروض معاك آخر اليوم ${f(x.c)}</small></article>`;
const V={
pos(){return`<div class="tools"><input id="ps" type="search" placeholder="دوّر على موديل" aria-label="دوّر على موديل" value="${h(POS.s)}"><div class="seg">${Object.entries({w:'جملة',r:'قطعة'}).map(([k,t])=>`<button data-ch="${k}" aria-pressed="${POS.ch===k}">${t}</button>`).join('')}</div></div><div class="tiles" id="tiles">${tiles()}</div>${cartBar()}`},
inv(){const a=srt(C.L.filter(e=>e.k==='sale'&&(!find||(nm('parties',e.p)+' '+(S.parties[e.p]?.ph||'')+' '+(e.no||'')).includes(tel(find)||find))));return`<div class="tools"><input id="iq" type="search" placeholder="اسم الزبون أو رقم الفاتورة" aria-label="دوّر في الفواتير" value="${h(find)}"><button class="pri" data-tab="pos" style="padding:6px 16px">فاتورة جديدة</button></div><div id="il">${invs(a)}</div>`},
pur(){const a=srt(C.L.filter(e=>e.k==='buy'));return`<p style="margin-top:14px"><button class="pri" style="width:100%;min-height:54px" data-new="buy">فاتورة شراء جديدة</button></p>${kv('عليك للموردين',f(C.owe))}<h2>آخر المشتريات</h2>${a.slice(0,100).map(line).join('')||'<p class="m">لسه مفيش مشتريات.</p>'}`},
cash(){const g=flows(),R=o=>Object.entries(o).filter(([,v])=>v).sort((a,b)=>b[1]-a[1]).map(([k,v])=>kv(h(k),f(v))).join('')||'<p class="m">لسه مفيش.</p>',T=o=>Object.values(o).reduce((n,v)=>n+v,0),pr=C.L.reduce((n,e)=>n+(e.k==='sale'?gainOf(e):e.k==='move'?-N(e.fee):e.k==='cash'&&e.dir!=='in'&&EXP.includes(e.cat)?-N(e.amt):0),0),tk=C.L.reduce((n,e)=>n+(e.k==='cash'&&e.dir!=='in'&&['قسط','مصروف البيت'].includes(e.cat)?N(e.amt):0),0);
 return`<div class="lid" style="margin:16px -16px 0"><div><button id="lid" data-cash><p>كل اللي معاك دلوقتي</p><strong id="all">${f(C.all)}</strong><p>دوس وعدّ فلوسك وطابقها</p></button></div></div>${money()}
 <div class="acts" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button data-new="cash" data-dir="in" class="d">دخّل فلوس للشغل</button><button data-new="cash" data-dir="out" class="d">صرفت مصروف</button><button data-new="payc">قبضت من زبون</button><button data-new="pays">دفعت لمورد</button></div>
 <h2>الفلوس جت منين: ${f(T(g.i))}</h2>${R(g.i)}
 <h2>واتصرفت في إيه: ${f(T(g.o))}</h2>${R(g.o)}${kv('يبقى الفاضل معاك',f(T(g.i)-T(g.o)),'ok')}
 <h2>اللي معاك ده مش كله مكسب</h2>${kv('دعم وسلف لازم ترجع',f(C.loan))}${kv('بضاعة وخامات في الورشة',f(C.stock))}${kv('ليك عند الزباين',f(C.owed))}${kv('عليك للموردين والورش',f(-C.owe))}${C.pre?kv('عربون عليك بضاعته',f(-C.pre)):''}${kv('مكسب البيع بعد مصاريف الورشة',f(pr),pr<0?'bad':'ok')}${kv('سحبت منه قسط وبيت',f(-tk))}${kv('باقي من المكسب',f(pr-tk),pr<tk?'bad':'ok')}${pr<tk?'<p class="bad">القسط والبيت أكتر من المكسب، يعني بيتاخدوا من فلوس الشغل.</p>':''}
 <h2>آخر حركات</h2>${srt(C.L.filter(e=>['pay','cash','move'].includes(e.k))).slice(0,30).map(line).join('')||'<p class="m">ابدأ من "دخّل فلوس للشغل": أول 50 ألف بند "دعم تشغيل"، واللي كان معاك أصلاً بند "رصيد أول المدة".</p>'}`},
more(){const A=(k,t,i,o='',n=0)=>`<button class="${o}" ${k}><span>${ic(i)}</span>${t}${n?`<em class="dot" style="font-style:normal">${f(n)}</em>`:''}</button>`,n=X.inbox.filter(y=>y.st==='new').length;
 return`<h2>الشغل اليومي</h2><div class="apps">${A('data-tab="plan"','المهام والخطة','task','o')}${A('data-tab="inv"','فواتير البيع','bill','o')}${A('data-tab="pur"','المشتريات','bag','o')}${A('data-tab="cash"','الخزنة','cash','o')}${A('data-tab="col"','تحصيل الموظفين','hand','o',n)}${A('data-tab="mod"','الموديلات والتكلفة','tag','o')}</div>
 <h2>الإدارة</h2><div class="apps">${A('data-tab="rep"','التقارير والمكسب','chart')}${A('data-log','السجل كله','list')}${A('data-tab="team"','الموظفين','user')}${A('data-tab="bin"','المحذوفات والتعديلات','bin')}${A('data-form="settings"','الإعدادات','gear')}${A('data-cloud="backup"','نسخة احتياطية','save')}</div><p><button data-cloud="out" style="width:100%">خروج من الحساب</button></p>`},
col(){const w=X.inbox.filter(y=>y.st==='new').sort((a,b)=>a.ts-b.ts),z=X.inbox.filter(y=>y.st!=='new').sort((a,b)=>b.ts-a.ts).slice(0,40),R=y=>`<div class="row" style="flex-wrap:wrap"><span>${h(nm('parties',y.p))}<small>${dd(y.d)} · حصّلها ${h(y.byn)} · ${ar(h(an(ak(y.pm,y.wn))))}${y.note?' · '+ar(h(y.note)):''}</small></span><b class="n">${f(N(y.amt))}</b>`;
 return`${w.length?`<h2>مستنية موافقتك</h2><p class="m">بتدخل الخزنة وحساب الزبون لما تدوس "استلمتها" بس.</p>`+w.map(y=>R(y)+`<div class="g" style="width:100%"><button class="pri" data-ok="${h(y.id)}">استلمتها</button><button data-no="${h(y.id)}" class="bad">مش مظبوطة</button></div></div>`).join(''):'<h2>مفيش تحصيل مستني</h2><p class="m">لما المحصّل يسجل فلوس هتظهر هنا، وإنت اللي توافق عليها.</p>'}${z.length?'<h2>اللي فات</h2>'+z.map(y=>R(y).replace('</span><b',` <span class="chip ${y.st==='ok'?'g':'r'}">${y.st==='ok'?'استلمتها':'مرفوضة'}</span></span><b`)+'</div>').join(''):''}`},
team(){return`<p style="margin-top:14px" class="m">الموظف بيشوف أسماء الزباين والباقي عليهم بس، ويسجل اللي حصّله. مش بيشوف خزنتك ولا مكسبك، ومش بيقدر يعدّل أو يمسح حاجة.</p>${X.serr?`<p class="bad">${h(X.serr)}</p>`:''}${X.staff.map(y=>`<div class="row"><span>${h(y.n)} <span class="chip ${y.on?'g':'r'}">${y.on?'شغال':'موقوف'}</span><small>${h(y.email)}</small></span><button data-staff="${h(y.id)}" style="padding:4px 16px;flex:none">${y.on?'وقّفه':'شغّله'}</button></div>`).join('')}<p><button class="pri" style="width:100%;min-height:54px" data-form="staff">إضافة محصّل</button></p>`},
bin(){const T={log:'حركة',parties:'حساب',items:'صنف',models:'موديل'};return`<p class="m" style="margin-top:14px">أي حاجة تتمسح أو تتعدل، نسختها القديمة بتفضل هنا.</p>${X.trash.map(y=>{let v;try{v=y.col==='log'?line({...y.d,id:y.id}).replace(/^<button[^>]*><span>/,'').replace(/<\/span><b class="n">([\s\S]*?)<\/b><\/button>$/,' <b>$1</b>'):h(y.d.n)}catch(e){v='حركة قديمة'}return`<div class="row"><span><span class="chip ${y.act==='del'?'r':'y'}">${y.act==='del'?'اتمسحت':'قبل التعديل'}</span> ${T[y.col]||''}: ${v}<small>${h(new Date(y.at).toLocaleString('ar-EG',{day:'numeric',month:'numeric',hour:'numeric',minute:'2-digit'}))}</small></span><button data-back="${h(y.id)}" style="padding:4px 14px;flex:none">رجّعها</button></div>`}).join('')||'<p>مفيش حاجة اتمسحت.</p>'}`},
rep(){const s=set(),t=new Date(),w=new Date(t.getFullYear(),t.getMonth(),t.getDate()-(t.getDay()+1)%7),ws=iso(w),ms=today().slice(0,8)+'01',td=today();
 const wk=C.L.filter(e=>e.d>=ws&&e.d<=td),mo=C.L.filter(e=>e.d>=ms&&e.d<=td);const q=(a,k)=>a.filter(e=>e.k===k).reduce((n,e)=>n+qty(e),0);
 const gain=mo.filter(e=>e.k==='sale').reduce((n,e)=>n+gainOf(e),0),exp=mo.reduce((n,e)=>n+(e.k==='cash'&&EXP.includes(e.cat)?N(e.amt):e.k==='move'?N(e.fee):0),0);
 const sold=q(wk,'sale'),al=[];
 for(const p of list(S.parties))if(p.t==='c'&&C.bal[p.id]>s.lim)al.push(`وقف البضاعة عن ${h(p.n)}: عليه ${f(C.bal[p.id])}`);
 if(s.idate){const n=Math.round((D(s.idate)-D(td))/864e5);if(n<=10)al.push(n<0?'ميعاد القسط عدّى. حدّثه من الإعدادات.':`القسط ${f(s.inst)} بعد ${f(n)} يوم، ومعاك ${f(C.all)}`)}else al.push('اكتب ميعاد القسط الجاي من المزيد > الإعدادات');
 if(C.box<200)al.push(`الكراتين قربت تخلص: ${f(C.box)}`);
 return`<h2>بيع الأسبوع: ${f(sold)} من ${f(s.tgt)} جوز</h2><div class="bar"><div style="width:${Math.min(100,sold/s.tgt*100||0)}%"></div></div><small>قفلت ${f(q(wk,'make'))} جوز من السبت</small>
 ${al.length?'<h2>خد بالك</h2>'+al.map(x=>`<p class="bad">${x}</p>`).join(''):''}
 <h2>الفلوس</h2><div class="two">${kv('ليك عند الزباين',f(C.owed))}${kv('عليك للموردين',f(C.owe))}${C.pre?kv('عربون عليك بضاعته',f(C.pre),'bad'):''}${C.adv?kv('دفعته مقدم لموردين',f(C.adv)):''}${C.wage?kv('باقي من فلوس التقفيل',f(C.wage)):''}${kv('بضاعة وخامات',f(C.stock))}${kv('باقي الدعم والسلف عليك',f(C.loan))}${kv('مكسب البيع الشهر ده',f(gain))}${kv('مصاريف الورشة',f(exp))}</div>${kv('المكسب ناقص القسط',f(gain-exp-s.inst),gain-exp<s.inst?'bad':'ok')}
`+report()},
acc(){const a=list(S.parties).filter(p=>seg.acc==='c'?p.t==='c':'sw'.includes(p.t)).sort((x,y)=>C.bal[y.id]-C.bal[x.id]||byName(x,y)),lim=set().lim;
 return sg('acc',{c:'زباين',s:'موردين وورش'})+kv(seg.acc==='c'?'ليك عندهم كلهم':'ليهم عندك كلهم',f(a.reduce((n,p)=>n+C.bal[p.id],0)))+a.map(p=>`<button class="row" data-party="${h(p.id)}"><span>${h(p.n)}<small>${p.t==='c'?SRC[p.src||'old']+' · '+(C.bal[p.id]>lim?'وقف البضاعة':C.bal[p.id]>0?'عليه باقي':C.bal[p.id]<0?'دافع عربون':'خالص'):PT[p.t]}${p.ph?' · '+ar(h(p.ph)):''}</small></span><b class="n ${p.t==='c'&&C.bal[p.id]>lim?'bad':''}">${f(C.bal[p.id])}</b></button>`).join('')+`<p><button class="pri" style="width:100%" data-form="party">إضافة ${seg.acc==='c'?'زبون':'مورد أو ورشة'}</button></p>`},
stk(){return sg('stk',{m:'الموديلات',i:'الخامات'})+(seg.stk==='m'?list(S.models).sort(byName).map(m=>{const x=C.M[m.id];return`<button class="row" data-form="model" data-id="${h(m.id)}"><span>${h(m.n)}<small>وش عندك ${f(x.up)} · عند الورشة ${f(x.shop)} · جاهز للبيع <span class="${x.fin<0?'bad':''}">${f(x.fin)}</span></small></span><span style="text-align:end"><b class="n ${x.can?'ok':''}">${f(x.can)}</b><small>تقدر تقفل</small></span></button>`}).join(''):Object.keys(CAT).map(c=>{const a=list(S.items).filter(i=>i.c===c).sort(byName);return a.length?`<h2>${CAT[c]}</h2>`+a.map(i=>`<button class="row" data-form="item" data-id="${h(i.id)}"><span>${h(i.n)}${N(i.u)?`<small>الواحدة بـ${f(N(i.u))}</small>`:''}</span><b class="n ${C.I[i.id]<0?'bad':''}">${f(C.I[i.id])}</b></button>`).join(''):''}).join('')+'<p><button class="pri" style="width:100%" data-form="item">إضافة صنف</button></p>')},
mod(){const a=list(S.models).sort(byName);return sg('mod',{cost:'التكلفة',calc:'حاسبة طلبية'})+(seg.mod==='cost'?a.map(m=>`<button class="row" data-form="model" data-id="${h(m.id)}"><span>${h(m.n)}<small>بيتكلف ${f(cost(m))} · بيتباع ${f(N(m.price))}</small></span><span style="text-align:end"><b class="n ${N(m.price)-cost(m)<20?'bad':'ok'}">${f(N(m.price)-cost(m))}</b><small>مكسب الجوز</small></span></button>`).join('')+'<p><button class="pri" style="width:100%" data-form="model">إضافة موديل جديد</button></p>':`<p>اكتب عايز كام جوز من كل موديل:</p>${a.map(m=>`<div class="row"><label for="q-${h(m.id)}" style="margin:0">${h(m.n)}</label><input id="q-${h(m.id)}" data-calc="${h(m.id)}" inputmode="numeric" style="width:110px;text-align:center" value="${h(calcQ[m.id]||'')}"></div>`).join('')}<div id="cres" class="day">${cres()}</div>`)},
fab(){const a=list(S.models).sort(byName).map(m=>({m,x:C.M[m.id]})),T=k=>a.reduce((n,y)=>n+Math.max(0,y.x[k]),0),st=[['عند الورشة',T('shop')],['وش عندك',T('up')],['جاهز للبيع',T('fin')]];
 const need={};for(const {m,x} of a)if(m.sole)need[m.sole]=(need[m.sole]||0)+Math.max(0,x.up)+Math.max(0,x.shop);const lack=Object.entries(need).map(([i,n])=>[i,n-Math.max(0,C.I[i]||0)]).filter(y=>y[1]>0);
 const mk=C.L.filter(e=>e.k==='make'),td=mk.filter(e=>e.d===today()).reduce((n,e)=>n+N(e.q),0),ms=today().slice(0,8)+'01',mm=mk.filter(e=>e.d>=ms&&e.d<=today()),W=workers();
 return`<h2>الشغل ماشي فين دلوقتي</h2><div class="pipe">${st.map(y=>`<div><strong>${f(y[1])}</strong>${y[0]}</div>`).join('')}</div>
 <div class="acts"><button data-new="send">وديت للورشة</button><button data-new="recv">استلمت من الورشة</button><button class="d" data-new="make">قفلت</button></div>
 ${lack.length?'<h2>محتاج تشتري نعل</h2>'+lack.map(y=>`<div class="row"><span>${h(nm('items',y[0]))}<small>عشان تقفل كل الوشاش اللي عندك وعند الورشة</small></span><span style="text-align:end"><b class="n bad">${f(y[1])} جوز</b><small>${f(y[1]*N(S.items[y[0]]?.u))} جنيه</small></span></div>`).join(''):''}
 <h2>كل موديل واصل لحد فين</h2><table><thead><tr><th>الموديل<th>عند الورشة<th>وش عندك<th>تقدر تقفل<th>جاهز</tr></thead><tbody>${a.filter(({x})=>x.shop||x.up||x.fin).map(({m,x})=>`<tr><td>${h(m.n)}${[x.shop,x.up].map(v=>`<td class="${v<0?'bad':''}">${f(v)}`).join('')}<td><b class="${x.can?'ok':''}">${f(x.can)}</b><td class="${x.fin<0?'bad':''}">${f(x.fin)}</tr>`).join('')||'<tr><td colspan="5">مفيش شغل داير. ابدأ بـ"وديت للورشة".'}</tbody></table>
 <h2>التقفيل</h2><div class="two">${kv('النهارده',f(td)+' جوز')}${kv('الشهر ده',f(mm.reduce((n,e)=>n+N(e.q),0))+' جوز')}</div><h2>فلوس التقفيل</h2>${kv('حقها من الجوز اللي اتقفل',f(C.earn))}${kv('اتدفع لعمال',f(-C.work))}${kv('كلة وغسول ولوازم',f(-C.sup))}${kv('الباقي منها',f(C.left),C.left<0?'bad':'ok')}${W.length?'<h2>العمال</h2>'+W.map(y=>`<button class="row" data-form="party" data-id="${h(y.p.id)}"><span>${h(y.p.n)}<small>شغله ${f(y.t)} · خد ${f(y.d)}</small></span><b class="n ${y.t-y.d<0?'bad':''}">${f(y.t-y.d)}</b></button>`).join(''):''}
 <h2>آخر حركات التصنيع</h2>${srt(C.L.filter(e=>['make','send','recv'].includes(e.k))).slice(0,10).map(line).join('')}`},
plan(){const p=planDays();if(!p.length)return'<h2>مفيش خطة محفوظة</h2>';const td=today(),n=p.find(x=>x.date===td&&!x.done)||p.find(x=>!x.done);return`${n?'<h2>شغل النهارده</h2>'+dayCard(n,1):''}<h2>خطة ${f(p.length)} يوم</h2><p class="m">من غير القسط ومصروف البيت. الجمعة إجازة.</p><button data-form="plan" style="width:100%">غيّر يوم البداية</button>${p.filter(x=>x!==n).map(x=>dayCard(x)).join('')}<h2>يومك بالساعة</h2>${(S.meta.plan.hours||[]).map(x=>`<div class="row"><b class="n">${ar(h(x.t))}</b><span style="flex:1">${ar(h(x.w))}</span></div>`).join('')}`}};
/* كل جنيه دخل أو خرج، متجمع بالبند. الداخل ناقص الخارج = اللي معاك */
function flows(){const i={},o={},a=(k,v)=>{if(!v)return;const t=v>0?i:o;t[k]=(t[k]||0)+Math.abs(v)};for(const e of C.L){const p=N(e.paid);if(e.k==='sale')a('من الزباين',p);else if(e.k==='buy')a('خامات ونعل',-p);else if(e.k==='make')a('عمال التقفيل',-p);else if(e.k==='recv')a('ورش التفصيل',-p);else if(e.k==='pay'){const t=S.parties[e.p]?.t;a(t==='c'?'من الزباين':t==='w'?'ورش التفصيل':'خامات ونعل',(t==='c'?1:-1)*N(e.amt))}else if(e.k==='move')a('رسوم تحويل',-N(e.fee));else if(e.k==='cash')a(e.cat===WORK?'عمال التقفيل':e.cat,(e.dir==='in'?1:-1)*N(e.amt))}return{i,o}}
function money(){const E=Object.entries(C.A).filter(([k,v])=>k==='c'||v||1).sort((a,b)=>a[0]==='c'?-1:b[0]==='c'?1:b[1]-a[1]);return E.map(([k,v])=>`<div class="row"><span>${ar(h(an(k)))}</span><b class="n ${v<0?'bad':''}" ${k==='c'?'id="cash"':''}>${f(v)}</b></div>`).join('')+'<p><button style="width:100%" data-new="move">تحويل بين الكاش والمحفظة</button></p><p class="m">رقم المحفظة بيتضاف لوحده أول ما تقبض أو تدفع عليه. ولو في محفظة فيها فلوس من قبل السيستم، سجّلها من "دخّل فلوس للشغل"، البند "رصيد أول المدة".</p>'}
const workers=()=>list(S.parties).filter(p=>p.t==='e').sort(byName).map(p=>{const L=C.L,g=L.filter(e=>e.k==='make'&&e.w===p.n),t=g.reduce((n,e)=>n+N(e.q)*N(e.u),0),d=g.reduce((n,e)=>n+N(e.paid),0)+L.filter(e=>e.k==='cash'&&e.cat===WORK).reduce((n,e)=>n+(e.ln||[]).filter(y=>y.p===p.id).reduce((a,y)=>a+N(y.amt),0),0);return{p,t,d}});
function report(){const ms=today().slice(0,8)+'01',a=C.L.filter(e=>e.k==='sale'&&e.d>=ms&&e.d<=today()),g=(key,o)=>Object.entries(o).map(([k,t])=>{const x=a.filter(e=>key(e)===k);return{k,t,q:x.reduce((n,e)=>n+qty(e),0),v:x.reduce((n,e)=>n+tot(e),0),g:x.reduce((n,e)=>n+gainOf(e),0),c:new Set(x.map(e=>e.p)).size}}),A=g(srcOf,SRC),T=(R,n)=>`<table><thead><tr><th>${n}<th>زباين<th>جوز<th>مبيعات<th>مكسب</tr></thead><tbody>${R.map(y=>`<tr><td>${y.t}<td>${f(y.c)}<td>${f(y.q)}<td>${f(y.v)}<td class="${y.g<0?'bad':y.g?'ok':''}">${f(y.g)}</tr>`).join('')}</tbody></table>`;
 const ad=C.L.filter(e=>e.k==='cash'&&e.cat==='إعلانات'&&e.d>=ms&&e.d<=today()).reduce((n,e)=>n+N(e.amt),0),net=A.filter(y=>['fb','tt','gr'].includes(y.k)).reduce((n,y)=>n+y.g,0);
 return`<h2>الشهر ده: كل بيعة جت منين</h2>${T(A,'المصدر')}<h2>جملة ولا قطعة</h2>${T(g(e=>e.ch||'w',CH),'النوع')}<h2>الإعلانات بتجيب همها؟</h2>${kv('مكسب بيع النت',f(net))}${kv('صرفت إعلانات',f(ad))}${kv('الفرق',f(net-ad),net-ad<0?'bad':'ok')}<p class="m">سجّل فلوس الإعلان من "سلفة أو مصروف"، والبند "إعلانات".</p>`}
function cres(){let up=0,so=0,as=0,re=0,g=0,q=0;for(const [id,v] of Object.entries(calcQ)){const m=S.models[id],n=N(v);if(!m||!n)continue;const x=C.M[id],need=Math.max(0,n-Math.max(0,x.up)-Math.max(0,x.shop));q+=n;up+=need*upCost(m);so+=n*N(m.sp);as+=n*N(m.asm);re+=n*N(m.price);g+=n*(N(m.price)-cost(m))}
 return kv('إجمالي الجوز',f(q))+kv('وشاش جديدة',f(up))+kv('نعل',f(so))+kv('تقفيل',f(as))+kv('محتاج كاش',f(up+so+as),up+so+as>C.all?'bad':'')+kv('هيرجعلك',f(re))+kv('المكسب',f(g),'ok')+'<small>الوش الموجود عندك أو عند الورشة مخصوم. مصنعية الورشة القديمة مش محسوبة هنا.</small>'}
const sg=(k,o)=>`<div class="seg">${Object.entries(o).map(([v,t])=>`<button data-seg="${k}" data-v="${v}" aria-pressed="${seg[k]===v}">${t}</button>`).join('')}</div>`;
const IC={pos:'M4 7h16l-1.5 9h-13zM4 7 3 4H1.5M8 20h.01M17 20h.01',acc:'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .8 3.200 2.700 3.500 5.500',fab:'M3 20V10l6 4v-4l6 4V5h4l2 15zM8 17h2M13 17h2',stk:'M3 8l9-5 9 5v9l-9 5-9-5zM3 8l9 5 9-5M12 13v9',more:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',task:'M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2',bill:'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',bag:'M5 8h14l1 13H4zM9 8V6a3 3 0 0 1 6 0v2',cash:'M3 6h18v12H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 9v.01M18 15v.01',hand:'M12 3v10M8 9l4 4 4-4M4 15v5h16v-5',tag:'M3 12V4h8l10 10-8 8zM7.500 8.500v.01',chart:'M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6',list:'M5 4h14v16H5zM8 9h8M8 13h8M8 17h5',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c.6-4.500 3.500-7 8-7s7.400 2.500 8 7',bin:'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6',gear:'M4 7h10M18 7h2M4 17h2M10 17h10M16 9.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM8 19.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z',save:'M12 3v12M8 11l4 4 4-4M4 17v4h16v-4'};
const ic=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k]}"/></svg>`;
const TABS={pos:'البيع',acc:'الحسابات',fab:'التصنيع',stk:'المخزون',more:'المزيد'};
const TT={pos:'نقطة البيع',plan:'المهام والخطة',inv:'فواتير البيع',pur:'المشتريات',cash:'الخزنة',col:'تحصيل الموظفين',mod:'الموديلات',rep:'التقارير',team:'الموظفين',bin:'المحذوفات'};
let dirty=0;
function draw(){if(!C.L)return;const n=X.inbox.filter(y=>y.st==='new').length,sub=!TABS[tab];$('ttl').textContent=TT[tab]||TABS[tab];$('bk').hidden=!sub;
 $('nav').innerHTML=Object.entries(TABS).map(([k,t])=>`<button data-tab="${k}" ${k===tab||(sub&&k==='more')?'aria-current="page"':''}>${ic(k)}${t}${k==='more'&&n?`<em class="dot" style="font-style:normal">${f(n)}</em>`:''}</button>`).join('');
 const a=document.activeElement;if(a?.dataset?.calc!=null&&$('cres')){$('cres').innerHTML=cres();return}
 if(a&&$('view').contains(a)&&/^(INPUT|SELECT)$/.test(a.tagName)){dirty=1;return}dirty=0;$('view').innerHTML=V[tab]()}
document.addEventListener('focusout',()=>setTimeout(()=>{if(dirty)draw()},80));
/* نقطة البيع: مفيهاش تكلفة ولا مكسب ولا خزنة، عشان تتفتح قدام الزبون */
const POS={s:'',ch:'w',cart:{}};try{Object.assign(POS,JSON.parse(localStorage.getItem('rm-cart')||'{}'),{s:''})}catch(e){}
const keep=()=>{try{localStorage.setItem('rm-cart',JSON.stringify({ch:POS.ch,cart:POS.cart}))}catch(e){}};
const pr=m=>POS.ch==='r'?N(m.rp)||N(m.price):N(m.price),stepQ=()=>POS.ch==='r'?1:10;
const cartL=()=>Object.entries(POS.cart).filter(([i,q])=>S.models[i]&&q>0).map(([m,q])=>({m,q,u:pr(S.models[m])}));
function tiles(){const a=list(S.models).filter(m=>!POS.s||m.n.includes(POS.s)).sort((x,y)=>(C.M[y.id].fin>0)-(C.M[x.id].fin>0)||byName(x,y));return a.map(m=>{const q=POS.cart[m.id]||0,r=C.M[m.id].fin;return`<div class="tile ${q?'on':''}"><button data-pick="${h(m.id)}"><span>${ar(h(m.n))}<small class="${q>r?'bad':''}">${r>0?'جاهز '+f(r):'بالحجز'}</small></span><strong>${f(pr(m))}</strong></button>${q?`<div class="step"><button data-dec="${h(m.id)}" aria-label="قلل">−</button><input inputmode="numeric" data-cq="${h(m.id)}" aria-label="عدد ${h(m.n)}" value="${ar(q)}"><button data-pick="${h(m.id)}" aria-label="زوّد">+</button></div>`:''}</div>`}).join('')||'<p>مفيش موديل بالاسم ده.</p>'}
function cartBar(){const L=cartL();if(!L.length)return'';return`<div id="cart"><span>${f(L.reduce((n,y)=>n+y.q,0))} جوز<strong>${f(L.reduce((n,y)=>n+y.q*y.u,0))}</strong></span><button data-pay>كمّل الفاتورة</button></div>`}
const stat=e=>{const t=tot(e),p=N(e.paid);return p>=t?['g','مدفوعة']:p>0?['y','جزء مدفوع']:['r','آجل']};
const invs=a=>a.slice(0,200).map(e=>{const [c,t]=stat(e);return`<button class="row" data-inv="${h(e.id)}"><span>${h(nm('parties',e.p))} <span class="chip ${c}">${t}</span><small>${e.no?'#'+f(e.no)+' · ':''}${dd(e.d)} · ${f(qty(e))} جوز</small></span><b class="n">${f(tot(e))}</b></button>`}).join('')||'<p class="m">مفيش فواتير.</p>';
/* شكل الفاتورة اللي بيتبعت للزبون */
function invD(id){const e={id,...S.log[id]},L=ledger(e.p),x=L.find(y=>y.e.id===id),after=x?x.b:due(e);return{e,p:S.parties[e.p]||{n:'محذوف'},t:tot(e),after,before:after-due(e)}}
function invSheet(){const d=S.log[sh.inv]?invD(sh.inv):null;if(!d){$('sheet').innerHTML='<div><p>بيجهز الفاتورة…</p><button data-close>رجوع</button></div>';return}const{e,p,t,after,before}=d,s=set();
 $('sheet').innerHTML=`<div><div class="dh np"><h2>الفاتورة</h2><button data-close>رجوع</button></div><article id="inv" style="margin-top:12px"><header><span><b>${h(s.bn)}</b>${s.bp?`<br><span dir="ltr">${h(s.bp)}</span>`:''}</span><i dir="ltr">RM</i></header><section><div class="row"><span>${h(p.n)}${p.ph?`<small dir="ltr" style="color:#6d5a50;text-align:right">${h(p.ph)}</small>`:''}</span><span style="text-align:end">${e.no?'فاتورة رقم '+f(e.no):'فاتورة'}<small style="color:#6d5a50">${h(D(e.d).toLocaleDateString('ar-EG',{day:'numeric',month:'long',year:'numeric'}))}</small></span></div>
 <table><thead><tr><th>الموديل<th>عدد<th>سعر<th>إجمالي</tr></thead><tbody>${LN(e).map(y=>`<tr><td>${h(nm('models',y.m))}<td>${f(N(y.q))}<td>${f(N(y.u))}<td>${f(N(y.q)*N(y.u))}</tr>`).join('')}</tbody></table>
 ${N(e.disc)?kv('خصم',f(-N(e.disc))):''}${kv('إجمالي الفاتورة',`<span style="font-size:24px">${f(t)}</span>`)}${kv('المدفوع',f(N(e.paid)))}${Math.abs(before)>=1?kv(before>0?'حساب سابق':'رصيد سابق ليك',f(Math.abs(before))):''}${kv(after<0?'رصيد ليك عندنا':'الباقي عليك',f(Math.abs(after)))}</section></article>
 <div class="acts np" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button class="d" data-share>ابعتها للزبون</button><button class="d" data-print>طباعة أو PDF</button><button data-new="payc" data-p="${h(e.p)}">قبضت منه</button><button data-fresh>فاتورة جديدة</button></div><p class="np"><button data-edit="${h(sh.inv)}" style="width:100%">تعديل أو مسح الفاتورة</button></p></div>`}
function invImg(id){const{e,p,t,after,before}=invD(id),s=set(),L=LN(e),W=1080,R=[...(N(e.disc)?[['خصم',f(-N(e.disc))]]:[]),['إجمالي الفاتورة',f(t),1],['المدفوع',f(N(e.paid))],...(Math.abs(before)>=1?[[before>0?'حساب سابق':'رصيد سابق ليك',f(Math.abs(before))]]:[]),[after<0?'رصيد ليك عندنا':'الباقي عليك',f(Math.abs(after)),1]],H=480+L.length*76+R.length*78+60,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),T=(x,X0,y,a,z,b,k='#1e1410')=>{g.font=(b?'700 ':'400 ')+z+'px Alexandria, Tahoma, sans-serif';g.fillStyle=k;g.textAlign=a;g.direction='rtl';g.fillText(x,X0,y,W-120)};
 g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle='#ee6a1f';g.fillRect(0,0,W,200);g.strokeStyle='#1e1410';g.lineWidth=6;g.strokeRect(24,24,W-48,152);T(s.bn,W-70,96,'right',46,1);if(s.bp)T(ar(s.bp),W-70,146,'right',30);g.font='600 76px Cinzel, serif';g.textAlign='left';g.direction='ltr';g.fillText('RM',70,126);
 T(p.n,W-60,272,'right',42,1);T(e.no?'فاتورة رقم '+f(e.no):'فاتورة',60,272,'left',32,1);if(p.ph)T(ar(p.ph),W-60,320,'right',30,0,'#6d5a50');T(D(e.d).toLocaleDateString('ar-EG',{day:'numeric',month:'long',year:'numeric'}),60,320,'left',30,0,'#6d5a50');
 let y=400;const cx=[W-60,520,330,60];['الموديل','عدد','سعر','إجمالي'].forEach((x,i)=>T(x,cx[i],y,i===0?'right':i===3?'left':'center',28,0,'#6d5a50'));g.lineWidth=2;g.strokeStyle='#e0d5cd';for(const l of L){y+=26;g.beginPath();g.moveTo(60,y);g.lineTo(W-60,y);g.stroke();y+=50;[nm('models',l.m),f(N(l.q)),f(N(l.u)),f(N(l.q)*N(l.u))].forEach((x,i)=>T(x,cx[i],y,i===0?'right':i===3?'left':'center',34,i===0))}
 y+=26;g.strokeStyle='#1e1410';g.lineWidth=4;g.beginPath();g.moveTo(60,y);g.lineTo(W-60,y);g.stroke();for(const [a,b,k] of R){y+=74;T(a,W-60,y,'right',k?40:34,k);T(b,60,y,'left',k?46:34,1)}return c}
let img=null;const prep=id=>{img=null;const go=()=>{try{invImg(id).toBlob(b=>{if(b)img={id,f:new File([b],`RM_Invoice_${S.log[id]?.no||id}.png`,{type:'image/png'})}},'image/png')}catch(e){}};document.fonts?.load?Promise.all([document.fonts.load('700 40px Alexandria','ف'),document.fonts.load('400 40px Alexandria','ف'),document.fonts.load('600 40px Cinzel','R')]).then(go,go):go()};
async function shareInv(){if(!img||img.id!==sh.inv)return toast('الصورة لسه بتتجهز، دوس تاني');const p={files:[img.f]};if(navigator.canShare&&navigator.canShare(p)){try{await navigator.share(p)}catch(e){if(e.name!=='AbortError')toast('المشاركة ما اشتغلتش')}}else{const a=document.createElement('a');a.href=URL.createObjectURL(img.f);a.download=img.f.name;a.click()}}
for(const g of[$('dlg'),$('sheet')])if(!g.showModal){g.style.cssText='display:none;position:fixed;left:0;right:0;bottom:0;z-index:4';g.showModal=()=>{g.open=true;g.setAttribute('open','');g.style.display='block'};g.close=()=>{g.open=false;g.removeAttribute('open');g.style.display='none'}}
let q0=0;function refresh(){if(Object.keys(S).some(k=>!ready[k]))return;$('msg').hidden=true;clearTimeout(q0);q0=setTimeout(()=>{C=calc();draw();board();if($('sheet').open){redrawSheet();seat()}},30)}
/* نسخة مختصرة للمحصّل: اسم ورقم وباقي بس */
let bT;function board(){if(!X.staff.length||!X.boardOK)return;clearTimeout(bT);bT=setTimeout(async()=>{const W={};for(const p of list(S.parties))if(p.t==='c')W[p.id]={n:p.n,ph:p.ph||'',b:Math.round(C.bal[p.id]*100)/100};try{for(const i in W){const o=X.board[i];if(!o||o.n!==W[i].n||o.ph!==W[i].ph||o.b!==W[i].b)await db.doc('board/'+i).set(W[i])}for(const i in X.board)if(!W[i])await db.doc('board/'+i).delete()}catch(e){}},1500)}
/* الخانات: [مفتاح, اسم, نوع, عرض كامل, اختيارات] */
const mdl=['m','الموديل','model',1],date=['d','التاريخ','date'],note=['note','ملاحظة','text'],qn=t=>['q',t,'num'],paid=t=>['paid',t,'num'],pay=(x='',a='الفلوس كاش ولا إيه')=>[['pm'+x,a,'sel',0,PM],['wn'+x,'رقم المحفظة','wal',0]];
const FM={
sale:['بعت',[['p','الزبون','party',1,'c'],['src','البيعة جاية منين','sel',0,SRC],['ph','رقم الزبون','tel'],['ch','نوع البيع','sel',0,CH],['ln','','lines',1,'s'],['disc','خصم على الفاتورة','num'],paid('دفع كام دلوقتي'),['fl','','quick',1],...pay(),date,note]],
buy:['اشتريت',[['p','المورد','party',1,'s'],['ph','رقم المورد','tel',1],['ln','','lines',1,'b'],paid('دفعت كام دلوقتي'),...pay(),date,note]],
make:['قفلت',[mdl,qn('قفلت كام جوز'),['u','أجر الجوز','num'],['w','مين قفل','wrk'],paid('الأجر اتدفع منه كام'),...pay(),date,note]],
payc:['قبضت من زبون',[['p','الزبون','party',1,'c'],['amt','قبضت كام','num'],...pay(),date,note]],
pays:['دفعت لمورد أو ورشة',[['p','المورد أو الورشة','party',1,'sw'],['amt','دفعت كام','num'],...pay(),date,note]],
send:['وديت للورشة',[['p','الورشة','party',1,'w'],mdl,['i','القماش','item',1,'fab'],['mt','كام متر','num'],['q','المفروض يطلّع كام وش','num'],['ln','','lines',1,'a'],date,['note','اللون أو ملاحظة','text']]],
recv:['استلمت من الورشة',[['p','الورشة','party',1,'w'],mdl,qn('استلمت كام وش'),['u','مصنعية الوش','num'],paid('دفعت كام دلوقتي'),...pay(),date,note]],
cash:['سلفة أو مصروف',[['dir','داخل ولا خارج','sel',1,{in:'فلوس دخلت',out:'فلوس خرجت'}],['cat','البند','cat',1],['ln','','lines',1,'w'],['amt','كام','num'],...pay(),date,note]],
move:['تحويل بين الكاش والمحفظة',[['pm','من','sel',0,PM],['wn','رقم المحفظة','wal',0],['pm2','إلى','sel',0,PM],['wn2','رقم المحفظة','wal',0],['amt','المبلغ','num'],['fee','رسوم التحويل','num'],date,note]],
party:['حساب',[['n','الاسم','text',1],['ph','رقم الموبايل','tel',1],['t','النوع','sel',1,PT],['src','جايلنا منين','sel',1,SRC],['op','باقي قديم من قبل السيستم','num',1]]],
item:['صنف',[['n','الاسم','text',1],['c','القسم','sel',1,CAT],['op','كان عندك كام أول المدة','num'],['u','سعر الواحدة','num']]],
model:['موديل',[['n','اسم الموديل','text',1],['price','سعر الجملة','num'],['rp','سعر القطعة أونلاين','num'],['sole','النعل','item',0,'sole'],['sp','سعر النعل','num'],['bt','الباطس','num'],['fm','سعر متر القماش','num'],['pm','المتر بيطلّع كام جوز','num'],['ac','اكسسوار الجوز','num'],['cut','قص وخياطة','num'],['bk','قفيز','num'],['up','أو سعر الوش كله','num'],['asm','تقفيل ولزق','num'],['ct','كرتونة','num'],['pp','ورقة أو كيس','num'],['ex','مصاريف تانية','num'],['ou','وش كان عندك أول المدة','num'],['of','جاهز كان عندك أول المدة','num']]],
staff:['محصّل جديد',[['n','اسمه','text',1],['email','إيميل يدخل بيه','mail',1],['pw','باسورد ليه (6 حروف أو أكتر)','mail',1]]],
settings:['الإعدادات',[['bn','الاسم على الفاتورة','text',1],['bp','رقمك على الفاتورة','tel',1],['idate','ميعاد القسط الجاي','date0'],['inst','القسط في الشهر','num'],['lim','أقصى آجل للزبون','num'],['tgt','هدف بيع الأسبوع','num']]],
plan:['بداية الخطة',[['start','يوم البداية','date0'],['cash','الفلوس أول يوم','num']]]};
let F=null;
const COL={party:'parties',item:'items',model:'models'};
function opts(t,o,v){const mk=a=>a.map(x=>`<option value="${h(x[0])}" ${x[0]===v?'selected':''}>${h(x[1])}</option>`).join('');
 if(t==='sel')return mk(Object.entries(o));
 if(t==='party')return'<option value="">اختار</option>'+mk(list(S.parties).filter(p=>o.includes(p.t)).sort(byName).map(p=>[p.id,p.n+(p.ph?' · '+ar(p.ph):'')]))+'<option value="+">اسم جديد…</option>';
 if(t==='model')return'<option value="">اختار</option>'+mk(list(S.models).sort(byName).map(p=>[p.id,p.n]));
 if(t==='item')return'<option value="">اختار</option>'+mk(list(S.items).filter(i=>!o||i.c===o).sort(byName).map(p=>[p.id,p.n]))+'<option value="+">صنف جديد…</option>'}
const tel=v=>String(v??'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[^\d+]/g,'');
const wals=(pm,v)=>{const a=[...new Set([...Object.keys(C.A||{}).filter(k=>k.startsWith(pm+'|')).map(k=>k.slice(2)),v||''])].filter(Boolean);return'<option value="">اختار</option>'+a.map(x=>`<option value="${h(x)}" ${x===v?'selected':''}>${ar(h(x))}</option>`).join('')+'<option value="+">رقم جديد…</option>'};
/* سطور الفاتورة: s بيع، b شراء، a اكسسوار للورشة، w عمال */
const LADD={s:'ضيف موديل تاني',b:'ضيف صنف تاني',a:'ضيف اكسسوار',w:'ضيف عامل تاني'};
function lineHtml(n,md,y={}){const id=x=>`L${n}-${x}`,num=(x,t,v)=>`<label for="${id(x)}"><span>${t}</span><input id="${id(x)}" inputmode="decimal" value="${v==null||v===''?'':ar(h(v))}"></label>`,nw=`<label class="w" id="l${id('nn')}" hidden>الاسم الجديد<input id="${id('nn')}"></label>`;
 const pick=md==='s'?['الموديل',opts('model',0,y.m)]:md==='w'?['العامل',opts('party','e',y.p)]:md==='a'?['الاكسسوار',opts('item','acc',y.i)]:['اشتريت إيه',opts('item',0,y.i)];
 return`<div class="ln" data-n="${n}"><div class="g"><label class="w" for="${id('x')}"><span>${pick[0]}</span><select id="${id('x')}">${pick[1]}</select></label>${md==='s'?'':nw}${md==='b'?`<label class="w" id="l${id('c')}" hidden>القسم<select id="${id('c')}">${opts('sel',CAT)}</select></label><label class="w" id="l${id('m')}" hidden>لأنهي موديل<select id="${id('m')}">${opts('model',0,y.m)}</select></label>`:''}${md==='w'?num('q','خد كام',y.amt):num('q',md==='s'?'كام جوز':md==='a'?'كام قطعة':'الكمية',y.q)+(md==='a'?'':num('u',md==='s'?'سعر الجوز':'سعر الواحدة',y.u))}</div><p class="m" id="${id('t')}"></p><button type="button" class="x" data-rm="${n}">شيل السطر ده</button></div>`}
const lv=(n,x)=>$(`L${n}-${x}`)?.value.trim()??'';
const lns=()=>[...document.querySelectorAll('#f-ln .ln')].map(e=>{const n=e.dataset.n,x=lv(n,'x'),md=F.md,q=N(lv(n,'q')),u=N(lv(n,'u'));return{n,x,nn:lv(n,'nn'),q,u,cat:md==='b'?(x==='+'?lv(n,'c'):S.items[x]?.c):'',m:md==='s'?x:md==='b'&&!$(`lL${n}-m`).hidden?lv(n,'m'):''}});
function addLine(y){const n=F.ln=(F.ln||0)+1;$('f-ln').insertAdjacentHTML('beforeend',lineHtml(n,F.md,y));rmBtn();return n}
const rmBtn=()=>{const b=document.querySelectorAll('#f-ln .x');b.forEach(x=>x.hidden=b.length<2&&F.md!=='a')};
const gid=()=>'x'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
function open(kind,id,vals,keep){const [title,fs]=FM[kind];const src=vals||(id?(COL[kind]?S[COL[kind]][id]:kind==='sale'?{...S.log[id],src:srcOf(S.log[id])}:S.log[id]):kind==='settings'?set():kind==='plan'?S.meta.plan:{})||{};
 F={kind,id:id||gid(),old:!!id,fs,touch:keep?.touch||{},src};if(keep){F.id=keep.id;F.old=keep.old}
 if(kind==='party'&&!id&&!vals)src.t=src.t||(seg.acc==='c'?'c':'s');
 $('dlg').innerHTML=`<form id="fm" autocomplete="off"><div class="dh"><h2 id="dt">${F.old?'تعديل: ':''}${title}</h2><button type="button" data-close>إلغاء</button></div><div class="g">${fs.map(([k,l,t,w,o])=>{const v=src[k]??'';let c;
  if(t==='num')c=`<input id="f-${k}" inputmode="decimal" value="${h(v===''?'':ar(v))}">`;else if(t==='text')c=`<input id="f-${k}" value="${h(v)}">`;
  else if(t==='mail')c=`<input id="f-${k}" dir="ltr" autocapitalize="none" autocomplete="off" spellcheck="false" ${k==='email'?'type="email" inputmode="email"':'type="text"'}>`;else if(t==='tel')c=`<input id="f-${k}" type="tel" inputmode="tel" dir="ltr" value="${h(v)}">`;else if(t==='wrk')c=`<input id="f-${k}" list="wl" value="${h(v)}"><datalist id="wl">${list(S.parties).filter(p=>p.t==='e').map(p=>`<option value="${h(p.n)}">`).join('')}</datalist>`;
  else if(t==='quick')return`<div class="w seg" id="l-fl" style="margin:10px 0 0"><button type="button" data-full="1">دفع الكل</button><button type="button" data-full="0">آجل</button></div>`;
  else if(t==='lines')return`<div class="w" id="l-ln"><div id="f-ln"></div><button type="button" class="add" style="width:100%" data-add>${LADD[o]}</button></div>`;
  else if(t==='wal')c=`<select id="f-${k}">${wals(src[k.replace('wn','pm')]||'c',v)}</select>`;
  else if(t==='date')c=`<input id="f-${k}" type="date" value="${h(v||today())}">`;else if(t==='date0')c=`<input id="f-${k}" type="date" value="${h(v)}">`;
  else if(t==='cat')c=`<select id="f-${k}"></select>`;else c=`<select id="f-${k}">${opts(t,o,v)}</select>`;
  return`<label class="${w?'w':''}" id="l-${k}" for="f-${k}"><span>${l}</span>${c}</label>`+(t==='wal'?`<label class="w" id="l-${k}_n" hidden>اكتب الرقم<input id="f-${k}_n" type="tel" inputmode="tel" dir="ltr"></label>`:'')+(t==='party'||t==='item'?`<label class="w" id="l-${k}_n" hidden>الاسم الجديد<input id="f-${k}_n" value="${h(src[k+'_n']||'')}"></label>`:'')}).join('')}</div><div id="live"></div><p id="er" class="bad" role="alert"></p><button class="pri save" id="sv">احفظ</button>${F.old&&!['settings','plan','staff'].includes(kind)?'<button type="button" class="del" data-del>امسح</button>':''}</form>`;
 if(kind==='cash')cats(src.cat);const lf=fs.find(x=>x[2]==='lines');if(lf){F.md=lf[4];F.lt={};const y=F.old?(F.md==='a'?AL(src):F.md==='w'?src.ln||[]:LN(src)):src.ln||[];(y.length?y:F.md==='a'?[]:[{}]).forEach(z=>{const n=addLine(z);if(z.u)F.lt[n]=1});rmBtn()}
 if(kind==='move'&&!F.old&&!vals){$('f-pm').value='w'}for(const x of['','2'])if($('f-pm'+x))$('f-wn'+x).innerHTML=wals($('f-pm'+x).value,src['wn'+x]);if(keep?.v)for(const k in keep.v)if($('f-'+k))$('f-'+k).value=keep.v[k];
 live();if(!$('dlg').open)$('dlg').showModal()}
const cats=v=>{$('f-cat').innerHTML=($('f-dir').value==='in'?CIN:COUT).map(x=>`<option ${x===v?'selected':''}>${x}</option>`).join('')};
const val=k=>$('f-'+k)?.value?.trim()??'';
const auto=(k,v)=>{if(!F.old&&!F.touch[k]&&$('f-'+k))$('f-'+k).value=v?ar(Math.round(v*100)/100):''};
function live(ch){const k=F.kind,m=S.models[val('m')],X=calc(F.old?F.id:null);
 for(const x of['p','i','sole'])if($('l-'+x+'_n'))$('l-'+x+'_n').hidden=val(x)!=='+';
 for(const x of['','2'])if($('f-pm'+x)){const w=val('pm'+x);if(ch==='pm'+x)$('f-wn'+x).innerHTML=wals(w);$('l-wn'+x).hidden=w==='c';$('l-wn'+x).firstElementChild.textContent=w==='i'?'رقم أو حساب انستاباي':'رقم المحفظة';$('l-wn'+x+'_n').hidden=w==='c'||val('wn'+x)!=='+'}
 if(k==='party')$('l-src').hidden=val('t')!=='c';
 if(ch==='p'){const p=S.parties[val('p')];if(k==='sale'&&!F.touch.src&&p)$('f-src').value=p.src||'old';if($('f-ph')&&!F.touch.ph)$('f-ph').value=p?.ph||''}
 if(!ch&&$('f-ph')&&k!=='party'&&!F.touch.ph)$('f-ph').value=S.parties[val('p')]?.ph||'';
 if(k==='cash'){const w=val('cat')===WORK&&val('dir')==='out';$('l-ln').hidden=!w;$('l-amt').hidden=w}
 const lm=/^L(\d+)-x$/.exec(ch||''),L=F.md?lns():[];
 if(F.md)for(const y of L){const A=(v)=>{if(!F.lt[y.n]&&$(`L${y.n}-u`)){$(`L${y.n}-u`).value=v?ar(Math.round(v*100)/100):'';y.u=v}};
  if($(`lL${y.n}-nn`))$(`lL${y.n}-nn`).hidden=y.x!=='+';
  if(k==='buy'){$(`lL${y.n}-c`).hidden=y.x!=='+';$(`lL${y.n}-m`).hidden=!['up','fab'].includes(y.cat);if(lm&&lm[1]===y.n)A(X.last[y.x]?X.last[y.x].u:N(S.items[y.x]?.u))}
  if(k==='sale'&&(lm&&lm[1]===y.n||ch==='ch')){const g=S.models[y.x];A(val('ch')==='r'?N(g?.rp)||N(g?.price):N(g?.price))}
  if($(`L${y.n}-u`))$(`L${y.n}-t`).textContent=y.q&&y.u?'السطر بـ'+f(y.q*y.u):''}
 if(ch==='m'){if(k==='make')auto('u',N(m?.asm));if(k==='recv')auto('u',N(m?.cut))}
 if(k==='send'&&(ch==='mt'||ch==='m')&&N(m?.pm))auto('q',Math.floor(N(val('mt'))*N(m.pm)));
 const o=[],q=N(val('q')),u=N(val('u')),t=['sale','buy'].includes(k)?L.reduce((n,y)=>n+y.q*y.u,0)-N(val('disc')):q*u,b=X.bal[val('p')]||0;
 if(k==='sale'){if(t)o.push(['الفاتورة كلها',f(t)]);const a=b+t-N(val('paid'));if(b&&t)o.push([b>0?'حساب سابق':'رصيد سابق ليه',f(Math.abs(b))]);if(val('p'))o.push(['الباقي عليه بعدها',f(a),a>set().lim?'bad':'']);
  const g={};for(const y of L)if(S.models[y.x])g[y.x]=(g[y.x]||0)+y.q;for(const i in g){const r=X.M[i]?.fin||0;if(g[i]>r)o.push([h(nm('models',i))+': الجاهز',f(r),'bad'])}}
 if(k==='buy'){if(t)o.push(['الفاتورة كلها',f(t)]);if(val('p'))o.push(['الباقي له بعدها',f(b+t-N(val('paid')))]);for(const y of L){const g=S.models[y.m];if(y.cat==='fab'&&N(g?.pm)&&y.q)o.push([h(g.n)+' المفروض يطلّع',f(Math.floor(y.q*N(g.pm)))+' وش'])}}
 if(k==='make'){if(m){const c=X.M[val('m')].can;o.push(['تقدر تقفل',f(c),q>c?'bad':''])}if(t)o.push(['الأجر',f(t)])}
 if(k==='recv'){if(m){const s=X.M[val('m')].shop;o.push(['لسه عند الورش منه',f(s-q),s-q<0?'bad':''])}if(t)o.push(['الحساب',f(t)]);if(val('p'))o.push(['الباقي ليها بعدها',f(b+t-N(val('paid')))])}
 if(k==='send'){if(m&&!N(m.pm))o.push(['اكتب في الموديل: المتر بيطلّع كام','عشان يحسب لوحده']);for(const y of L)if(S.items[y.x])o.push(['هيفضل عندك '+h(S.items[y.x].n),f((X.I[y.x]||0)-y.q),(X.I[y.x]||0)<y.q?'bad':''])}
 if((k==='payc'||k==='pays')&&val('p'))o.push(['الباقي قبلها',f(b)],['الباقي بعدها',f(b-N(val('amt')))]);
 const wv=x=>val('wn'+x)==='+'?tel(val('wn'+x+'_n')):val('wn'+x),acc=x=>ak(val('pm'+x),wv(x)),work=k==='cash'&&!$('l-ln').hidden,amt=work?L.reduce((n,y)=>n+y.q,0):N(val('amt'))||N(val('paid'));
 if(work&&L.length>1)o.push(['إجمالي العمال',f(amt)]);
 if(k!=='sale'&&$('f-pm')&&amt){const sg=k==='sale'||k==='payc'||(k==='cash'&&val('dir')==='in')?1:-1,a=(X.A[acc('')]||0)+sg*amt-(k==='move'?N(val('fee')):0);o.push([ar(h(an(acc(''))))+' بعدها',f(a),a<0?'bad':'']);if(k==='move')o.push([ar(h(an(acc('2'))))+' بعدها',f((X.A[acc('2')]||0)+amt)])}
 if(k==='cash'&&val('dir')==='out'&&(work||SUP.includes(val('cat'))))o.push(['باقي من فلوس التقفيل بعدها',f(X.left-amt),X.left<amt?'bad':'']);
 if(k==='model'){const g={};for(const [x,,ty] of F.fs)g[x]=ty==='num'?N(val(x)):val(x);o.push(['تكلفة الوش',f(upCost(g))],['تكلفة الجوز',f(cost(g))],['مكسب الجوز',f(N(g.price)-cost(g)),N(g.price)-cost(g)<20?'bad':'ok'])}
 $('live').innerHTML=o.map(x=>kv(...x)).join('')}
const err=e=>e?.code==='quota_exceeded'?'المساحة خلصت، امسح حركات قديمة.':e?.code==='invalid_argument'?'الحساب ده مش مسموحله يكتب هنا.':'ما اتحفظش. اتأكد من النت ودوس احفظ تاني.';
const uses=(e,id)=>[e.p,e.m,e.i,e.a].includes(id)||[...(e.ln||[]),...(e.al||[])].some(y=>[y.p,y.m,y.i].includes(id));
async function save(ev){ev.preventDefault();const k=F.kind,o={},bad=t=>{$('er').textContent=t};bad('');
 for(const [x,,t] of F.fs){const v=val(x);if(t==='lines'||t==='wal'||t==='quick'||$('l-'+x).hidden)continue;if(t==='tel'){const w=tel(v);if(w)o[x]=w;continue}if(t==='num'){if(v!=='')o[x]=N(v)}else if(v!==''&&v!=='+')o[x]=v}
 if(!['settings','plan','staff'].includes(k)&&!COL[k]){if(!F.old&&!F.touch.d)o.d=today();if(!o.d)return bad('اكتب التاريخ')}
 const need=(x,t)=>{const v=val(x);if(!v||(v==='+'&&!val(x+'_n'))){bad(t);return 1}};
 if($('f-p')&&need('p','اختار الاسم'))return;
 let L=[];if(F.md&&!$('l-ln').hidden){L=lns();if(F.md==='a')L=L.filter(y=>y.x||y.q);if(L.length>1)L=L.filter(y=>y.x||y.q||y.u&&F.lt[y.n]);const w=i=>L.length>1?` في السطر رقم ${ar(i+1)}`:'';
  if(!L.length&&F.md!=='a')return bad('ضيف سطر واحد على الأقل');
  for(let i=0;i<L.length;i++){const y=L[i];if(!y.x||(y.x==='+'&&!y.nn))return bad((F.md==='s'?'اختار الموديل':F.md==='w'?'اختار العامل':'اختار الصنف')+w(i));
   if(!(y.q>0))return bad((F.md==='w'?'اكتب خد كام':'اكتب العدد')+w(i)+(F.md==='s'||F.md==='b'?`. لو سداد بس، استخدم زرار "${F.md==='s'?'قبضت من زبون':'دفعت لمورد'}".`:''));if((F.md==='s'||F.md==='b')&&!(y.u>0))return bad('اكتب السعر'+w(i));if(y.cat==='up'&&!y.m)return bad('اختار الوش لأنهي موديل'+w(i))}}
 const work=k==='cash'&&F.md==='w'&&L.length;if(work)o.amt=L.reduce((n,y)=>n+y.q,0);
 if(['make','send','recv'].includes(k)&&!N(o.q))return bad('اكتب العدد');
 if(['make','send','recv'].includes(k)&&need('m','اختار الموديل'))return;
 if($('f-amt')&&!N(o.amt))return bad('اكتب المبلغ');if(COL[k]&&!o.n)return bad('اكتب الاسم');if(k==='plan'&&!o.start)return bad('اكتب يوم البداية');if(k==='staff'&&(!o.n||!/^\S+@\S+\.\S+$/.test(o.email||'')||(o.pw||'').length<6))return bad('اكتب الاسم وإيميل صحيح وباسورد 6 حروف أو أكتر');
 for(const x of['','2'])if($('f-pm'+x)){const p=o['pm'+x],w=val('wn'+x)==='+'?tel(val('wn'+x+'_n')):val('wn'+x);delete o['pm'+x];if(!p||p==='c'||(k!=='move'&&!N(o.paid)&&!N(o.amt)))continue;if(p==='w'&&!w)return bad('اكتب رقم المحفظة');o['pm'+x]=p;if(w)o['wn'+x]=w}
 if(k==='sale'&&N(o.disc)>L.reduce((n,y)=>n+y.q*y.u,0))return bad('الخصم أكبر من الفاتورة');
 if(k==='move'&&ak(o.pm,o.wn)===ak(o.pm2,o.wn2))return bad('اختار حسابين مختلفين');
 const nums=F.fs.filter(x=>x[2]==='num').map(x=>x[0]);if(nums.some(x=>o[x]<0)&&!COL[k])return bad('مفيش رقم بالسالب');
 if(k==='party'&&F.old&&F.src.t!==o.t&&list(S.log).some(e=>e.p===F.id||(e.ln||[]).some(y=>y.p===F.id)))return bad('عليه حركات مسجلة، فمش هينفع تغيّر نوعه. ضيف اسم جديد.');
 if(k==='item'&&F.old&&F.src.c!==o.c&&(list(S.log).some(e=>uses(e,F.id))||['bt','box'].includes(F.src.c)&&list(S.log).some(e=>e.k==='make')))return bad('الصنف عليه حركات، فمش هينفع تغيّر قسمه.');
 if(k==='settings'||k==='plan'){if(nums.some(x=>o[x]==null))return bad('ما تسيبش رقم فاضي');if(k==='settings'&&!o.idate)o.idate=''}
 $('sv').disabled=true;$('sv').textContent='بيتحفظ…';
 try{F.nw=F.nw||{};if(k==='staff'){await self.RM.addStaff(o);$('dlg').close();F=null;toast('المحصّل اتضاف');return}
  const ph=o.ph;if(!COL[k])delete o.ph;
  for(const [x,,t,,op] of F.fs)if(['party','item'].includes(t)&&val(x)==='+'&&!$('l-'+x).hidden){const name=val(x+'_n');if(!name)continue;const col=t==='party'?'parties':'items',ty=t==='party'?op[0]:(op||'oth');
   const ex=list(S[col]).find(y=>y.n===name&&(t==='party'?op.includes(y.t):y.c===ty));let id=ex?.id||(F.nw[x]=F.nw[x]||gid());
   if(!ex)await db.doc(col+'/'+id).set(t==='party'?{n:name,t:ty,op:0,...(ph?{ph}:{}),...(ty==='c'&&o.src?{src:o.src}:{})}:{n:name,c:ty,op:0,u:0});o[x]=id}
  if(ph&&!COL[k]&&S.parties[o.p]&&S.parties[o.p].ph!==ph)await db.doc('parties/'+o.p).update({ph});
  for(const y of L)if(y.x==='+'){const w=F.md==='w',col=w?'parties':'items',c=w?'e':F.md==='a'?'acc':y.cat,ky=c+'|'+y.nn,ex=list(S[col]).find(z=>z.n===y.nn&&(w?z.t:z.c)===c);let id=ex?.id||F.nw[ky];if(!id){id=gid();await db.doc(col+'/'+id).set(w?{n:y.nn,t:'e',op:0}:{n:y.nn,c,op:0,u:y.u});F.nw[ky]=id}y.x=id}
  const om=F.old?LN(F.src):[];if(F.md==='s')o.ln=L.map(y=>{const z=om.find(z=>z.m===y.x&&z.c!=null);return{m:y.x,q:y.q,u:y.u,c:z?z.c:cost(S.models[y.x])}});
  if(F.md==='b')o.ln=L.map(y=>({i:y.x,q:y.q,u:y.u,...(y.m?{m:y.m}:{})}));if(F.md==='a'&&L.length)o.al=L.map(y=>({i:y.x,q:y.q}));if(work)o.ln=L.map(y=>({p:y.x,amt:y.q}));
  if(k==='settings'||k==='plan'){const path='meta/'+k;S.meta[k]?await db.doc(path).update(o):await db.doc(path).set(o)}
  else if(COL[k])await db.doc(COL[k]+'/'+F.id).set(o);
  else{o.k=k==='payc'||k==='pays'?'pay':k;o.ts=F.src.ts||Date.now();if(k==='make'){const m=S.models[o.m]||{};o.z=F.old&&F.src.m===o.m&&F.src.z?F.src.z:{so:m.sole||'',bt:N(m.bt)>0,ct:N(m.ct)>0}}if(k==='sale')o.no=F.src.no||Math.max(0,...list(S.log).map(e=>N(e.no)))+1;if(F.src.by)o.by=F.src.by;if(F.old&&S.log[F.id])await bury('log',F.id,S.log[F.id],'edit');await db.doc('log/'+F.id).set(o)}
  const nw=k==='sale'&&!F.old&&F.id,ps=F.src.pos;$('dlg').close();F=null;if(ps){POS.cart={};keep()}if(nw){openSheet({inv:nw});prep(nw)}draw();toast('اتحفظ')
 }catch(e){$('sv').disabled=false;$('sv').textContent='احفظ';bad(k==='staff'?self.RM.say(e):err(e))}}
const bury=(col,id,d,act)=>db.doc('trash/'+gid()).set({col,d_id:id,d,act,at:Date.now()});
const TO=$('toast');const seat=()=>($('sheet').open?$('sheet'):document.body).append(TO);
let tt;function toast(t,undo){seat();$('toast').innerHTML=`<span>${t}</span>`;if(undo){const b=document.createElement('button');b.textContent='رجّعه';b.onclick=()=>{TO.hidden=true;undo()};$('toast').append(b)}$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>TO.hidden=true,undo?8000:2500)}
async function del(){const col=COL[F.kind]||'log',id=F.id,old={...S[col][id]};
 if(col!=='log'){if(list(S.log).some(e=>uses(e,id)||(old.t==='e'&&e.k==='make'&&e.w===old.n))||(col==='items'&&(list(S.models).some(m=>m.sole===id)||['bt','box'].includes(old.c)&&list(S.log).some(e=>e.k==='make')))){$('er').textContent='عليه حركات مسجلة، فمش هينفع يتمسح. غيّر اسمه لو عايز.';return}}
 try{await bury(col,id,old,'del');await db.doc(col+'/'+id).delete();$('dlg').close();F=null;if(sh?.inv===id){$('sheet').close();sh=null}toast('اتمسح',()=>db.doc(col+'/'+id).set(old).catch(e=>toast(err(e))))}catch(e){$('er').textContent=err(e)}}
/* كشف حساب والسجل */
let sh=null;
function ledger(id){let b=N(S.parties[id]?.op);return C.L.filter(e=>e.p===id&&e.k!=='send').sort((x,y)=>x.d<y.d?-1:x.d>y.d?1:N(x.ts)-N(y.ts)).map(e=>({e,b:b+=due(e)}))}
function cashSheet(){const g={};const a=(k,v)=>{if(v)g[k]=(g[k]||0)+v};for(const e of C.L){const p=N(e.paid);if(e.k==='sale')a('اتقبض مع الفواتير',p);else if(e.k==='buy')a('اتدفع مع المشتريات',-p);else if(e.k==='make')a('أجور تقفيل',-p);else if(e.k==='recv')a('اتدفع للورش عند الاستلام',-p);else if(e.k==='pay')S.parties[e.p]?.t==='c'?a('سداد من الزباين',N(e.amt)):a('سداد للموردين والورش',-N(e.amt));else if(e.k==='cash')a(e.cat,(e.dir==='in'?1:-1)*N(e.amt));else if(e.k==='move')a('رسوم تحويل',-N(e.fee))}
 const E=Object.entries(g).sort((x,y)=>y[1]-x[1]);$('sheet').innerHTML=`<div><div class="dh"><h2>الخزنة</h2><button data-close>رجوع</button></div>${E.map(([k,v])=>kv(h(k),f(v),v<0?'bad':'ok')).join('')||'<p class="m">لسه مفيش فلوس متسجلة.</p>'}${Object.keys(C.A).length>1?kv('كل اللي معاك',f(C.all))+Object.entries(C.A).filter(([k])=>k!=='c').map(([k,v])=>kv(ar(h(an(k))),f(v),v<0?'bad':'')).join(''):''}${kv('المفروض كاش في إيدك',`<span style="font-size:24px">${f(C.cash)}</span>`)}<label for="cnt">عدّ الكاش اللي معاك واكتبه<input id="cnt" inputmode="decimal"></label><div id="cd"></div></div>`}
function redrawSheet(){if(sh?.inv)invSheet();else if(sh?.cash){if(document.activeElement?.id!=='cnt')cashSheet()}else if(sh?.party){const p=S.parties[sh.party];if(!p)return $('sheet').close();const L=ledger(sh.party),c=p.t==='c';
  $('sheet').innerHTML=`<div><div class="dh"><h2>${h(p.n)}</h2><button data-close>رجوع</button></div>${p.ph?`<p><a href="tel:${h(p.ph)}" dir="ltr" style="color:inherit">${h(p.ph)}</a> · <a href="https://wa.me/${h(p.ph.replace(/^\+/,'').replace(/^00/,'').replace(/^0/,'20'))}" target="_blank" rel="noopener" style="color:inherit">واتساب</a></p>`:''}${kv(c?'الباقي عليه':'الباقي ليه',`<span style="font-size:26px">${f(C.bal[sh.party])}</span>`)}<div class="acts"><button class="d" data-new="${c?'payc':'pays'}" data-p="${h(sh.party)}">${c?'قبضت منه':'دفعتله'}</button><button data-new="${c?'sale':p.t==='w'?'recv':'buy'}" data-p="${h(sh.party)}">${c?'فاتورة جديدة':p.t==='w'?'استلمت منها':'شروة جديدة'}</button><button data-copy>انسخ الكشف</button></div>${N(p.op)?kv('باقي قديم',f(N(p.op))):''}${L.reverse().map(x=>line(x.e)+`<small>الباقي بعدها ${f(x.b)}</small>`).join('')||'<p class="m">لسه مفيش حركات.</p>'}<p><button data-form="party" data-id="${h(sh.party)}" style="width:100%">تعديل الاسم والرقم والباقي القديم</button></p></div>`}
 else if(sh?.log){if(document.activeElement?.id!=='lf')$('sheet').innerHTML=`<div><div class="dh"><h2>السجل</h2><button data-close>رجوع</button></div><div class="g"><label for="lf">دوّر باسم أو موديل<input id="lf" value="${h(find)}"></label><label for="lk">النوع<select id="lk"><option value="">الكل</option>${Object.entries(KN).map(([k,t])=>`<option value="${k}" ${k===logK?'selected':''}>${t}</option>`).join('')}</select></label></div><div id="ll"></div></div>`;
  const a=srt([...C.L]).filter(e=>(!logK||e.k===logK)&&(!find||[e.p&&nm('parties',e.p),S.parties[e.p]?.ph,...LN(e).flatMap(y=>[y.m&&nm('models',y.m),y.i&&nm('items',y.i),y.p&&nm('parties',y.p)]),e.wn,e.cat,e.note,e.w,e.k==='sale'&&SRC[srcOf(e)]].join(' ').includes(find)));$('ll').innerHTML=a.slice(0,200).map(line).join('')+(a.length>200?`<p class="m">بيظهر آخر ${f(200)} من ${f(a.length)}. دوّر بالاسم عشان تلاقي الأقدم.</p>`:'')||'<p class="m">مفيش حركات.</p>'}}
const openSheet=o=>{sh=o;redrawSheet();if(!$('sheet').open)$('sheet').showModal()};
function copy(){const p=S.parties[sh.party];const t=[`كشف حساب ${p.n}`,...(N(p.op)?[`باقي قديم: ${f(N(p.op))}`]:[]),...ledger(sh.party).map(({e,b})=>`${dd(e.d)}: ${e.k==='pay'?'سداد '+f(e.amt):LN(e).map(y=>f(N(y.q))+' '+nm(e.k==='buy'?'items':'models',e.k==='buy'?y.i:y.m)+' × '+f(N(y.u))).join(' + ')+' = '+f(tot(e))+(N(e.paid)?'، مدفوع '+f(e.paid):'')} (الباقي ${f(b)})`),`الباقي: ${f(C.bal[sh.party])}`].join('\n');navigator.clipboard.writeText(t).then(()=>toast('اتنسخ، الزقه في واتساب'),()=>toast('النسخ مش شغال هنا'))}
document.addEventListener('click',async ev=>{const b=ev.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tab){tab=d.tab;find='';document.activeElement?.blur();draw();scrollTo(0,0)}
 else if(d.seg){seg[d.seg]=d.v;draw()}
 else if(d.new){if(!db)return toast('الدفتر لسه ما فتحش');open(d.new,null,d.dir?{dir:d.dir}:d.p?{p:d.p,...(d.new==='sale'?{src:S.parties[d.p]?.src||'old'}:{})}:null);}
 else if(d.form)open(d.form,d.id);
 else if(d.edit){const e=S.log[d.edit];if(e)open(e.k==='pay'?(S.parties[e.p]?.t==='c'?'payc':'pays'):e.k,d.edit)}
 else if(d.pick||d.dec){const i=d.pick||d.dec,z=stepQ();POS.cart[i]=Math.max(0,(POS.cart[i]||0)+(d.pick?z:-z));if(!POS.cart[i])delete POS.cart[i];keep();document.activeElement?.blur();draw()}
 else if(d.ch){POS.ch=d.ch;keep();draw()}
 else if('pay'in d)open('sale',null,{ch:POS.ch,ln:cartL(),pos:1});
 else if(d.full){const T=lns().reduce((n,y)=>n+y.q*y.u,0)-N(val('disc'));$('f-paid').value=d.full==='1'?ar(Math.max(0,T)):'';live('paid')}
 else if(d.inv){openSheet({inv:d.inv});prep(d.inv)}
 else if('share'in d)shareInv();else if('print'in d)print();
 else if('fresh'in d){$('sheet').close();sh=null;tab='pos';draw();scrollTo(0,0)}
 else if(d.ok||d.no){const y=X.inbox.find(z=>z.id===(d.ok||d.no));if(!y)return;if(d.no&&!d.sure){b.dataset.sure=1;b.textContent='متأكد؟ دوس تاني';return}b.disabled=true;try{if(d.ok)await db.doc('log/'+y.id).set({k:'pay',p:y.p,amt:N(y.amt),d:y.d,ts:y.ts,by:y.byn,...(y.pm&&y.pm!=='c'?{pm:y.pm}:{}),...(y.wn?{wn:y.wn}:{}),...(y.note?{note:y.note}:{})});await db.doc('inbox/'+y.id).update({st:d.ok?'ok':'no'});toast(d.ok?'دخلت الخزنة وحساب الزبون':'اترفضت')}catch(e){b.disabled=false;toast(err(e))}}
 else if(d.staff){const y=X.staff.find(z=>z.id===d.staff);b.disabled=true;try{await self.RM.setStaff(y.id,!y.on)}catch(e){b.disabled=false;toast(self.RM.say(e))}}
 else if(d.back){const y=X.trash.find(z=>z.id===d.back);if(!d.sure){b.dataset.sure=1;b.textContent='متأكد؟';return}try{if(S[y.col][y.d_id])await bury(y.col,y.d_id,S[y.col][y.d_id],'edit');await db.doc(y.col+'/'+y.d_id).set(y.d);await db.doc('trash/'+y.id).delete();toast('رجعت مكانها')}catch(e){toast(err(e))}}
 else if(d.party)openSheet({party:d.party});
 else if('add'in d){const n=addLine();live();$(`L${n}-x`).focus()}
 else if(d.rm){b.closest('.ln').remove();rmBtn();live()}
 else if('log'in d)openSheet({log:1});else if('cash'in d){if(C.L)openSheet({cash:1})}else if('copy'in d)copy();
 else if('close'in d){const g=b.closest('dialog');g.close();seat();if(g.id==='dlg')F=null;else sh=null}
 else if('del'in d){if(b.dataset.sure)del();else{b.dataset.sure=1;b.textContent='متأكد؟ دوس تاني عشان يتمسح'}}
 else if(d.done!=null){b.disabled=true;try{await db.doc('meta/plan').update({done:{['d'+d.done]:b.getAttribute('aria-pressed')!=='true'}})}catch(e){b.disabled=false;toast(err(e))}}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.calc){calcQ[t.dataset.calc]=t.value;$('cres').innerHTML=cres()}else if(t.id==='cnt'){const v=N(t.value)-C.cash;$('cd').innerHTML=t.value?(Math.abs(v)<1?'<p class="ok">مظبوطة بالجنيه.</p>':`<p class="bad">${v>0?'زيادة':'ناقص'} ${f(Math.abs(v))}. في حركة ما اتسجلتش أو اتكتبت غلط، راجع السجل.</p>`):''}else if(t.id==='ps'){POS.s=t.value.trim();$('tiles').innerHTML=tiles()}else if(t.id==='iq'){find=t.value.trim();$('il').innerHTML=invs(srt(C.L.filter(e=>e.k==='sale'&&(!find||(nm('parties',e.p)+' '+(S.parties[e.p]?.ph||'')+' '+(e.no||'')).includes(tel(find)||find)))))}else if(t.dataset.cq){POS.cart[t.dataset.cq]=Math.max(0,Math.floor(N(t.value)));keep();$('cart')?.remove();$('view').insertAdjacentHTML('beforeend',cartBar());dirty=1}else if(t.id==='lf'){find=t.value.trim();redrawSheet()}else if(t.id==='lk'){logK=t.value;redrawSheet()}else if(F&&/^L\d+-/.test(t.id)){const [,n,x]=/^L(\d+)-(\w+)$/.exec(t.id);if(x==='u')F.lt[n]=1;live(t.id)}else if(F&&t.id.startsWith('f-')){const k=t.id.slice(2);if(e.isTrusted||1)F.touch[k]=1;if(k==='dir')cats();live(k)}});
document.addEventListener('submit',e=>{if(e.target.id==='fm')save(e)});
$('dlg').addEventListener('cancel',()=>F=null);$('sheet').addEventListener('cancel',()=>sh=null);
/* شاشة المحصّل */
function colApp(){let B=null,M=[],pick=null,q='',sent=0;const R=self.RM;$('ttl').textContent='تحصيل '+(R.me.n||'');$('nav').hidden=true;
 const mine=i=>M.filter(y=>y.p===i&&y.st==='new').reduce((n,y)=>n+N(y.amt),0);
 const rows=()=>B?Object.entries(B).map(([id,v])=>({id,...v})).filter(p=>!q||p.n.includes(q)||(p.ph||'').includes(tel(q)||q)).sort((a,b)=>b.b-a.b||byName(a,b)).map(p=>`<button class="row" data-cp="${h(p.id)}"><span>${h(p.n)}<small>${p.ph?ar(h(p.ph)):'من غير رقم'}${mine(p.id)?' · حصّلت '+f(mine(p.id))+' مستنية':''}</small></span><b class="n">${f(p.b)}</b></button>`).join('')||'<p class="m">مفيش زباين.</p>':'<p>بيفتح…</p>';
 const paint=()=>{const a=document.activeElement;if(pick||a?.id==='cq'){if($('cr'))$('cr').innerHTML=rows();return}const td=M.filter(y=>y.d===today()&&y.st!=='no').reduce((n,y)=>n+N(y.amt),0);
  $('view').innerHTML=`<h2>حصّلت النهارده: ${f(td)}</h2><input id="cq" type="search" placeholder="اسم الزبون أو رقمه" aria-label="دوّر على زبون"><div id="cr">${rows()}</div><h2>تحصيلاتي</h2>${[...M].sort((a,b)=>b.ts-a.ts).slice(0,60).map(y=>`<div class="row"><span>${h(y.pn)} <span class="chip ${y.st==='ok'?'g':y.st==='no'?'r':'y'}">${y.st==='ok'?'اتسلمت':y.st==='no'?'مرفوضة':'مستنية'}</span><small>${dd(y.d)} · ${ar(h(an(ak(y.pm,y.wn))))}</small></span><b class="n">${f(N(y.amt))}</b></div>`).join('')||'<p class="m">لسه ما سجلتش حاجة.</p>'}<p><button data-cloud="out" style="width:100%">خروج</button></p>`};
 const form=p=>{pick=p;const id=gid();$('dlg').innerHTML=`<form id="cf"><div class="dh"><h2 id="dt">قبضت من ${h(p.n)}</h2><button type="button" id="cx">إلغاء</button></div>${kv('الباقي عليه',f(p.b-mine(p.id)))}<label for="ca">قبضت كام<input id="ca" inputmode="decimal"></label><label for="cm">كاش ولا محفظة<select id="cm">${opts('sel',PM)}</select></label><label for="cw" id="cwl" hidden>رقم المحفظة اللي اتحول عليها<input id="cw" type="tel" dir="ltr"></label><label for="cn">ملاحظة<input id="cn"></label><p id="er" class="bad" role="alert"></p><button class="pri save" id="sv">سجّل التحصيل</button></form>`;
  const off=()=>{$('dlg').close();pick=null;paint()};$('cx').onclick=off;$('cm').onchange=()=>$('cwl').hidden=$('cm').value==='c';
  $('cf').onsubmit=async ev=>{ev.preventDefault();ev.stopPropagation();const amt=N($('ca').value),pm=$('cm').value,wn=tel($('cw').value);if(!(amt>0))return $('er').textContent='اكتب المبلغ';if(pm==='w'&&!wn)return $('er').textContent='اكتب رقم المحفظة';$('sv').disabled=true;
   try{await R.send(id,{p:p.id,pn:p.n,amt,pm,wn:pm==='c'?'':wn,note:$('cn').value.trim().slice(0,200),d:today(),ts:Date.now(),by:R.uid,byn:R.me.n||'',st:'new'});off();toast('اتسجلت، ومستنية موافقة صاحب الشغل')}catch(e){$('sv').disabled=false;$('er').textContent=R.say(e)}};$('dlg').showModal()};
 $('dlg').addEventListener('cancel',()=>{pick=null});
 document.addEventListener('click',e=>{const b=e.target.closest('[data-cp]');if(b)form({id:b.dataset.cp,...B[b.dataset.cp]})});document.addEventListener('input',e=>{if(e.target.id==='cq'){q=e.target.value.trim();$('cr').innerHTML=rows()}});
 const bad=()=>{$('view').innerHTML='<h2>الحساب ده موقوف</h2><p>كلم صاحب الشغل.</p><p><button data-cloud="out" style="width:100%">خروج</button></p>'};
 R.watch(s=>{B=Object.fromEntries(s.docs.map(x=>[x.id,x.data()]));paint()},s=>{M=s.docs.map(x=>({id:x.id,...x.data()}));paint()},bad)}
const hot=self.claude?.hot;hot?.snapshot?.(()=>({tab,seg,calcQ,sh,form:F&&{kind:F.kind,id:F.id,old:F.old,touch:F.touch,v:Object.fromEntries([...$('dlg').querySelectorAll('input,select')].map(x=>[x.id.slice(2),x.value]))}}));
let back=null;const start=d=>{if(d?.tab){tab=d.tab;seg=d.seg||seg;calcQ=d.calcQ||{};back=d}boot()};
async function boot(){const T=setTimeout(()=>$('msg').textContent='النت بطيء، لسه بيحاول يفتح الدفتر…',10000);
 db=await(self.claude?.use?.('db')??null);if(!db){clearTimeout(T);$('msg').textContent='الدفتر مش فاتح. ادخل بحسابك.';return}
 if(self.RM?.role==='col'){clearTimeout(T);$('msg').hidden=true;return colApp()}
 const soft=(k,n)=>db.collection(k,k==='trash'?['at','desc',100]:null).onSnapshot(n,()=>{});
 soft('inbox',s=>{X.inbox=s.docs.map(x=>({id:x.id,...x.data()}));if(C.L)draw()});soft('trash',s=>{X.trash=s.docs.map(x=>({id:x.id,...x.data()}));if(C.L&&tab==='bin')draw()});soft('board',s=>{X.board=Object.fromEntries(s.docs.map(x=>[x.id,x.data()]));if(!s.metadata.fromCache&&!X.boardOK){X.boardOK=1;if(C.L)board()}});
 self.RM?.onStaff?.(a=>{X.staff=a;X.serr='';if(C.L){board();if(tab==='team')draw()}},()=>{X.serr='عشان الموظفين يشتغلوا، لازم تحدّث قواعد الحماية في Firebase مرة واحدة.';if(C.L&&tab==='team')draw()});
 for(const k of Object.keys(S))db.collection(k).onSnapshot(s=>{S[k]=Object.fromEntries(s.docs.map(x=>[x.id,x.data()]));if(!s.metadata.fromCache||s.size)ready[k]=1;if(Object.keys(S).every(x=>ready[x]))clearTimeout(T);refresh();
   if(back&&Object.keys(S).every(x=>ready[x])){const b=back;back=null;C=calc();draw();if(b.sh)openSheet(b.sh);if(b.form)open(b.form.kind,b.form.old?b.form.id:null,null,b.form)}},
  e=>{clearTimeout(T);$('msg').hidden=false;$('msg').textContent='الاتصال بالدفتر وقف. اقفل الصفحة وافتحها تاني.'})}
hot?.ready?hot.ready(start):start(hot?.data??{});
}
