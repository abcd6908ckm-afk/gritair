/* GRIT AIR — core */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const I=(n,c='')=>`<svg class="i ${c}" aria-hidden="true"><use href="#gi-${n}"/></svg>`;
const pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const pd=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const addD=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return iso(d)};
const DW='일월화수목금토';
const fmtD=s=>{const d=pd(s);return `${d.getMonth()+1}.${d.getDate()}(${DW[d.getDay()]})`};
const fmtDL=s=>{const d=pd(s);return `${d.getFullYear()}.${pad(d.getMonth()+1)}.${pad(d.getDate())} (${DW[d.getDay()]})`};
const hm=m=>`${Math.floor(m/60)}시간 ${pad(m%60)}분`;
const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}h^=h>>>16;h=Math.imul(h,0x85ebca6b);h^=h>>>13;h=Math.imul(h,0xc2b2ae35);h^=h>>>16;return h>>>0};
const rnd=s=>hash(s)/4294967295;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem('grit2.'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('grit2.'+k,JSON.stringify(v))}catch(e){}}};
const TODAY=iso(new Date());
const nowStamp=()=>new Date().toISOString();

// currency
const CUR={KRW:{s:'원',r:1},USD:{s:'USD',r:1/1450},JPY:{s:'JPY',r:1/9.3}};
let cur=store.get('cur','KRW');
const won=n=>Math.round(n).toLocaleString('ko-KR')+'원';
const money=n=>cur==='KRW'?won(n):(cur==='USD'?'$'+(n*CUR.USD.r).toLocaleString('en-US',{maximumFractionDigits:0}):'¥'+Math.round(n*CUR.JPY.r).toLocaleString('ja-JP'));
const man=n=>cur==='KRW'?(Math.round(n/1000)/10).toFixed(1).replace('.0','')+'만':money(n);

// flights
const rinfo=f=>RT[f.f==='DSN'?f.t:f.f];
const destOf=f=>f.f==='DSN'?f.t:f.f;
const runs=(f,date)=>date>=f.s&&f.days.includes(pd(date).getDay());
const flightsOn=(a,b,date)=>FL.filter(f=>f.f===a&&f.t===b&&runs(f,date));
const routeExists=(a,b)=>FL.some(f=>f.f===a&&f.t===b);
const firstDate=(a,b)=>{const fs=FL.filter(f=>f.f===a&&f.t===b);return fs.length?fs.map(f=>f.s).sort()[0]:null};
const fareOf=k=>FARES.find(x=>x.k===k);
const fno=n=>FL.find(f=>f.no===n);
function baseFare(f,date){const r=rinfo(f);const d=pd(date);let m=.86+rnd(f.no+date)*.42;if(d.getDay()===5||d.getDay()===0)m+=.12;if(date<addD(f.s,14))m*=.8;return Math.round(r.b*m/1000)*1000}
function farePrice(f,date,k){const b=baseFare(f,date),r=rinfo(f),fr=fareOf(k);if(fr.mul)return Math.round(b*fr.mul/1000)*1000;return b+fr.add[r.sh?0:1]}
const soldOut=(f,date,k)=>rnd(f.no+date+k)<(k==='LS'?.08:k==='PF'?.06:.02);
const seatsLeft=(f,date,c)=>3+Math.floor(rnd(f.no+date+c)*9);
function fareRules(k,f){
  const r=rinfo(f),sh=r.sh,us=r.us,P=k[0]==='P';
  return [
   {i:'baggage',l:'위탁 수하물',t:P?`32kg × ${us?2:1}개`:(k==='LS'?(sh?'미포함':'15kg 1개'):(sh?'15kg 1개':'23kg 1개')),x:k==='LS'&&sh},
   {i:'carry-on',l:'휴대 수하물',t:P?'10kg × 2개':'10kg 1개'},
   {i:'meal',l:'기내식',t:P?'무료 (와인 2종 포함)':(sh?'사전 구매':'가벼운 식사 1회'),x:!P&&sh},
   {i:'seat',l:'사전 좌석',t:P?'무료':(k==='LS'?'유료':k==='LC'?'일반 좌석 무료':'전 좌석 무료'),x:k==='LS'},
   {i:'round-trip',l:'여정 변경',t:changeFee(k)?won(changeFee(k)):'무료'},
   {i:'receipt',l:'환불',t:k==='LS'?'불가 (세금 환급)':refundFee(k)?won(refundFee(k)):'무료',x:k==='LS'},
   {i:'priority',l:'공항',t:P?'전용 카운터·우선 탑승':'일반 카운터',x:!P},
  ];
}
const changeFee=k=>({LS:60000,LC:30000,PC:30000,LF:0,PF:0}[k]);
const refundFee=k=>({LS:0,LC:80000,PC:50000,LF:20000,PF:0}[k]);
const bagUnit=sh=>sh?20000:35000;

// seats
const PCOL=['A','B',null,'C','D','E',null,'F','G'];
const LCOL=['A','B',null,'C','D','E','F',null,'G','H'];
const PROWS=[1,2,3,4,5,6,7,8],LROWS=[];for(let r=21;r<=53;r++)LROWS.push(r);
const EXIT=[38],FRONT=[21,22,23,24,25];
const seatExists=(r,c)=>!(r>=50&&(c==='A'||c==='H'));
const isTaken=(f,date,s)=>rnd(f+date+s)<.34;
function seatPrice(seat,k,sh){const r=parseInt(seat);if(r<10||k==='LF')return 0;const ex=EXIT.includes(r),fr=FRONT.includes(r);if(k==='LC'&&!ex&&!fr)return 0;if(k==='LC')return ex?(sh?35000:70000):(sh?10000:25000);return ex?(sh?45000:90000):fr?(sh?25000:55000):(sh?15000:35000)}
const zoneOf=(seat,assist)=>assist?0:parseInt(seat)<10?1:parseInt(seat)>=38?2:3;
const ZONE={0:['ZONE 0','#0E9F8E'],1:['ZONE 1','#B8892B'],2:['ZONE 2','#3E8ED0'],3:['ZONE 3','#13306B']};
const seatKind=s=>{const c=s.slice(-1),P=parseInt(s)<10;return (P?['A','G']:['A','H']).includes(c)?'창가':(P?['B','C','E','F']:['B','C','F','G']).includes(c)?'통로':'가운데'};

// time
function tzOf(c,date){let t=AP[c].tz;if(AP[c].us&&date>='2027-03-14'&&date<'2027-11-07')t+=1;if(c==='LHR'&&date>='2027-03-28'&&date<'2027-10-31')t+=1;return t}
function depUTC(s){const[h,m]=s.d.split(':').map(Number);const[y,mo,d]=s.date.split('-').map(Number);return Date.UTC(y,mo-1,d,h,m)-tzOf(s.f,s.date)*36e5}
const gateOf=s=>s.f==='DSN'?`${101+hash(s.no+s.date)%38}`:({NRT:'7',KIX:'11',BKK:'D3',GUM:'12',LAX:'148',SFO:'A9',EWR:'C92',LHR:'B44'}[s.f]||'-');
const addMin=(t,m)=>{const[h,mm]=t.split(':').map(Number);const v=((h*60+mm+m)%1440+1440)%1440;return `${pad(Math.floor(v/60))}:${pad(v%60)}`};

// promo
const ageOn=(birth,date)=>{if(!/^\d{8}$/.test(birth||''))return 0;const y=+birth.slice(0,4),m=+birth.slice(4,6),d=+birth.slice(6);const t=pd(date);let a=t.getFullYear()-y;if(t.getMonth()+1<m||(t.getMonth()+1===m&&t.getDate()<d))a--;return a};
function promoSegOK(P,s){if(!s.sel)return false;const dest=s.f==='DSN'?s.t:s.f;return TODAY>=P.sale[0]&&TODAY<=P.sale[1]&&s.date>=P.fly[0]&&s.date<=P.fly[1]&&!(P.ex||[]).includes(s.sel.k)&&(!P.only||P.only.includes(s.sel.k))&&(!P.routes||P.routes.includes(dest))&&s.date>=addD(TODAY,P.lead||0)}
function promoCalc(D){
  const code=D.promo;const P=PROMOS[code];if(!P)return {v:0,why:''};
  const p=D.pax;if(P.minPax&&p.a+p.c<P.minPax)return {v:0,why:`성인·소아 ${P.minPax}명 이상일 때 적용됩니다.`};
  let v=0,okSeg=0;
  D.segs.forEach((s,si)=>{if(!promoSegOK(P,s))return;okSeg++;const f=fno(s.sel.no);
    if(P.kind==='bag'){v+=bagUnit(rinfo(f).sh)*(p.a+p.c);return}
    const list=(D.P&&D.P.length?D.P:[...Array(p.a).fill({type:'성인'}),...Array(p.c).fill({type:'소아'})]).filter(x=>x.type!=='유아');
    list.forEach(x=>{if(P.age){const a=ageOn(x.birth,s.date);if(!(a>=P.age[0]&&a<=P.age[1]))return}const fare=x.type==='소아'?Math.round(s.sel.price*.75/100)*100:s.sel.price;v+=Math.min(Math.round(fare*P.r/100)*100,P.cap)})});
  return {v,why:okSeg?'':'적용 조건에 맞는 구간이 없습니다.'};
}
const MEAL_SALE=TODAY<='2027-02-28'?.85:1;
function priceCalc(D){
  const p=D.pax;let fare=0,fuel=0,tax=0,anc=0;const kinds=new Set();const lines=[];
  D.segs.forEach((s,si)=>{if(!s.sel)return;const f=fno(s.sel.no),r=rinfo(f),fp=s.sel.price;
    fare+=fp*p.a+Math.round(fp*.75/100)*100*p.c+Math.round(fp*.1/100)*100*p.i;fuel+=r.fuel*(p.a+p.c);tax+=(KR_TAX+r.tax)*(p.a+p.c);
    const sh=r.sh;Object.values(D.seats[si]||{}).forEach(x=>{const v=seatPrice(x,s.sel.k,sh);if(v){anc+=v;kinds.add('seat')}});
    Object.values(D.bags[si]||{}).forEach(kg=>{if(kg){anc+=kg/5*bagUnit(sh);kinds.add('bag')}});
    Object.values(D.meals[si]||{}).forEach(m=>{const mm=MEALS.find(x=>x.k===m);if(mm&&mm.p&&sh&&s.sel.k[0]==='L'){anc+=Math.round(mm.p*MEAL_SALE/100)*100;kinds.add('meal')}});
    if(D.prio&&s.sel.k[0]==='L'){anc+=(sh?8000:15000)*(p.a+p.c);kinds.add('prio')}
  });
  if(D.ins)anc+=D.segs.length*9900*(p.a+p.c+p.i);
  const bundle=kinds.size>=2?Math.round(anc*.15/100)*100:0;
  const pr=D.promo?promoCalc(D):{v:0};
  const cp=D.coupon?Math.min(10000,fare):0;
  const sub=Math.max(0,fare+fuel+tax+anc-bundle-pr.v-cp);const card=D.pm?payDisc(D.pm,sub):0;const total=sub-card;
  return {fare,fuel,tax,anc,bundle,promo:pr.v,promoWhy:pr.why||'',coupon:cp,card,sub,total,kinds:kinds.size};
}

// ui
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2600)}
function loading(msg,ms=1100){return new Promise(res=>{const l=document.createElement('div');l.className='loader';l.innerHTML=`<div class="ld"><span class="spin"></span><p>${msg}</p></div>`;document.body.appendChild(l);setTimeout(()=>{l.remove();res()},ms)})}
let sheetCur=null;
function sheet(title,body,foot='',size=''){
  return new Promise(res=>{
    const ov=document.createElement('div');ov.className='ov';
    ov.innerHTML=`<div class="sheet ${size}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="grab"></div><div class="sh-h"><h3>${title}</h3><button class="ib" data-x aria-label="닫기">${I('close')}</button></div><div class="sh-b">${body}</div>${foot?`<div class="sh-f">${foot}</div>`:''}</div>`;
    document.body.appendChild(ov);document.body.classList.add('lock');requestAnimationFrame(()=>ov.classList.add('on'));
    const close=v=>{ov.classList.remove('on');document.body.classList.remove('lock');setTimeout(()=>ov.remove(),280);sheetCur=null;res(v)};
    ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('[data-x]'))close(null);const b=e.target.closest('[data-v]');if(b&&ov.contains(b))close(b.dataset.v)});
    const sh=ov.querySelector('.sheet');let y0=null;
    ['.grab','.sh-h'].forEach(sel=>sh.querySelector(sel).addEventListener('touchstart',e=>y0=e.touches[0].clientY,{passive:true}));
    sh.addEventListener('touchmove',e=>{if(y0==null)return;const dy=e.touches[0].clientY-y0;if(dy>0)sh.style.transform=`translateY(${dy}px)`},{passive:true});
    sh.addEventListener('touchend',e=>{if(y0==null)return;const dy=e.changedTouches[0].clientY-y0;y0=null;sh.style.transform='';if(dy>110)close(null)});
    document.addEventListener('keydown',function k(e){if(e.key==='Escape'){document.removeEventListener('keydown',k);if(ov.isConnected)close(null)}});
    ov._close=close;sheetCur=ov;
  });
}
const closeSheet=v=>sheetCur&&sheetCur._close(v);
const confirmBox=(t,msg,ok='확인',danger)=>sheet(t,`<p class="p">${msg}</p>`,`<button class="btn line" data-x>취소</button><button class="btn ${danger?'danger':'pri'}" data-v="ok">${ok}</button>`,'sm').then(v=>v==='ok');
const go=h=>{location.hash=h};
const copy=(t,msg)=>{try{navigator.clipboard.writeText(t).then(()=>toast(msg||'복사했습니다.'),()=>toast('복사하지 못했습니다.'))}catch(e){toast('복사하지 못했습니다.')}};
const LOGO=(h=28,inv)=>`<svg class="lg-sym" viewBox="0 0 40 56" style="height:${h}px" aria-hidden="true"><rect width="40" height="56" rx="20" fill="${inv?'#fff':'#13306B'}"/><rect x="4.5" y="4.5" width="31" height="47" rx="15.5" fill="${inv?'#13306B':'#fff'}"/><rect x="8" y="8" width="24" height="40" rx="12" fill="#13306B"/><path d="M8 40.5C13 33 21 29.6 32 29V36C32 42.6 26.6 48 20 48S8 42.6 8 36z" fill="#FF7A2F"/><path d="M8 44C14 37.2 21.5 34 32 33.4V36C32 42.6 26.6 48 20 48S8 42.6 8 36z" fill="#FFB347"/></svg>`;
const WORD=(inv)=>`<span class="lg">${LOGO(30,inv)}<b>GRIT AIR</b></span>`;
