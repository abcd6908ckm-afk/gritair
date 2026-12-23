/* GRIT AIR — FIDS (Flight Information Display System) */
const FIDS_NM={
 DSN:{ko:'서울/도산',en:'SEOUL/DOSAN',ja:'ソウル/ドサン',th:'โซล/โดซาน'},
 NRT:{ko:'도쿄/나리타',en:'TOKYO/NARITA',ja:'東京/成田',th:'โตเกียว/นาริตะ'},
 KIX:{ko:'오사카/간사이',en:'OSAKA/KANSAI',ja:'大阪/関西',th:'โอซากะ/คันไซ'},
 BKK:{ko:'방콕/수완나품',en:'BANGKOK',ja:'バンコク',th:'กรุงเทพฯ/สุวรรณภูมิ'},
 GUM:{ko:'괌',en:'GUAM',ja:'グアム',th:'กวม'},
 LAX:{ko:'로스앤젤레스',en:'LOS ANGELES',ja:'ロサンゼルス',th:'ลอสแอนเจลิส'},
 SFO:{ko:'샌프란시스코',en:'SAN FRANCISCO',ja:'サンフランシスコ',th:'ซานฟรานซิสโก'},
 EWR:{ko:'뉴욕/뉴어크',en:'NEW YORK/NEWARK',ja:'ニューヨーク/ニューアーク',th:'นิวยอร์ก/นวร์ก'},
 LHR:{ko:'런던/히드로',en:'LONDON/HEATHROW',ja:'ロンドン/ヒースロー',th:'ลอนดอน/ฮีทโธรว์'},
};
const FIDS_ST={ // key: [ko,en,ja,th]
 sch:['예정','Scheduled','定刻','ตามกำหนด'],ck:['수속 중','Check-in','搭乗手続中','เช็คอิน'],cc:['수속 마감','Check-in Closed','手続終了','ปิดเช็คอิน'],
 bd:['탑승 중','Boarding','搭乗中','กำลังขึ้นเครื่อง'],fc:['마감 임박','Final Call','最終案内','เรียกครั้งสุดท้าย'],gc:['탑승 마감','Gate Closed','搭乗締切','ปิดประตู'],
 dp:['출발','Departed','出発済','ออกแล้ว'],dl:['지연','Delayed','遅延','ล่าช้า'],
 ar:['도착','Arrived','到着済','ถึงแล้ว'],ld:['착륙','Landed','着陸','ลงจอดแล้ว'],ap:['도착 예정','Expected','到着予定','กำลังมาถึง'],ex:['수하물 수취','Baggage','手荷物受取中','รับกระเป๋า'],
};
const FIDS_H={ // headers by lang
 ko:{dep:'출발',arr:'도착',t:'시간',c:'변경',f:'편명',to:'목적지',fr:'출발지',ck:'체크인',g:'탑승구',bl:'수취대',r:'현황'},
 en:{dep:'Departures',arr:'Arrivals',t:'Time',c:'Revised',f:'Flight',to:'Destination',fr:'Origin',ck:'Check-in',g:'Gate',bl:'Belt',r:'Remarks'},
 ja:{dep:'出発',arr:'到着',t:'定刻',c:'変更',f:'便名',to:'行先',fr:'出発地',ck:'カウンター',g:'搭乗口',bl:'ターンテーブル',r:'備考'},
 th:{dep:'ขาออก',arr:'ขาเข้า',t:'เวลา',c:'เวลาใหม่',f:'เที่ยวบิน',to:'ไปยัง',fr:'จาก',ck:'เคาน์เตอร์',g:'ประตู',bl:'สายพาน',r:'หมายเหตุ'},
};
const FIDS_ZONE={
 kr:{n:'기본 (한국)',ap:['DSN'],langs:['ko','en'],title:{ko:'도산국제공항 제1터미널',en:'Dosan International Airport T1'}},
 jp:{n:'일본',ap:['NRT','KIX'],langs:['ja','en','ko'],title:{ja:'第1ターミナル',en:'Terminal 1',ko:'제1터미널'}},
 th:{n:'태국',ap:['BKK'],langs:['th','en','ko'],title:{th:'อาคารผู้โดยสาร',en:'Main Terminal',ko:'여객터미널'}},
};
const FIDS_LANG_LBL={ko:'한국어',en:'English',ja:'日本語',th:'ไทย'};
let fidsT=null,fidsOff=0;
function fidsRows(ap,date,dir,span=1){ // dir dep|arr ; times are airport local
 const z=AP[ap].tz,rows=[];
 [-1,...Array.from({length:span+1},(_,i)=>i)].forEach(off=>{const d=addD(date,off);
  FL.forEach(f=>{
   if(dir==='dep'&&f.f===ap&&runs(f,d))rows.push({f,date:d,t:d+' '+f.d,o:f.t});
   if(dir==='arr'&&f.t===ap){const sd=addD(d,-f.o);if(runs(f,sd))rows.push({f,date:sd,t:d+' '+f.a,o:f.f})}
  })});
 return rows.map(r=>{const dl=rnd(r.f.no+r.date+'dl')<.15?Math.round(15+rnd(r.f.no+r.date)*75/5)*5:0;return {...r,dl}}).sort((a,b)=>a.t<b.t?-1:1);
}
function fidsNow(ap,date){ // local "YYYY-MM-DD HH:MM" at airport using real time-of-day on chosen date
 const n=new Date(Date.now()+fidsOff*6e4),utc=n.getTime()+n.getTimezoneOffset()*6e4,loc=new Date(utc+AP[ap].tz*36e5);
 return {date,hm:pad(loc.getHours())+':'+pad(loc.getMinutes()),s:pad(loc.getSeconds())};
}
const mins=s=>{const[d,t]=s.split(' ');return Math.round(pd(d).getTime()/6e4)+(+t.slice(0,2))*60+(+t.slice(3,5))};
function fidsStatus(r,dir,now){const n=mins(now.date+' '+now.hm),t=mins(r.t)+r.dl,diff=t-n;
 if(dir==='dep'){if(diff<-1)return 'dp';if(diff<=5)return 'gc';if(diff<=15)return 'fc';if(diff<=45)return 'bd';if(diff<=60)return 'cc';if(diff<=180)return r.dl?'dl':'ck';return r.dl?'dl':'sch'}
 if(diff<-40)return 'ar';if(diff<-5)return 'ex';if(diff<=0)return 'ld';return r.dl?'dl':'ap'}
function fidsCounter(r){return r.f.f==='DSN'?(AP[r.o].us?'H01–H08':'H11–H18'):({NRT:'K',KIX:'C',BKK:'M'}[r.f.f]||'')+(10+hash(r.f.no)%20)}
function fidsGate(r){return gateOf({f:r.f.f,no:r.f.no,date:r.date})}
function fidsBelt(r){return String(1+hash(r.f.no+r.date)%(r.f.t==='DSN'?18:8))}
function vFids(q){const P=new URLSearchParams(q||'');const zk=FIDS_ZONE[P.get('z')]?P.get('z'):'kr',Z=FIDS_ZONE[zk];const ap=Z.ap.includes(P.get('ap'))?P.get('ap'):Z.ap[0];const dir=P.get('dir')==='arr'?'arr':'dep';
 const date=P.get('d')||(TODAY<'2027-04-05'?'2027-04-05':TODAY);
 const link=(o)=>'#/fids?'+new URLSearchParams({z:zk,ap,dir,d:date,...o}).toString();
 return `<div class="fids f-${zk}" id="fids" data-z="${zk}" data-ap="${ap}" data-dir="${dir}" data-d="${date}">
 <div class="fx-bar"><a href="#/" class="fx-home">${LOGO(22,1)}<b>GRIT AIR</b><span>FIDS</span></a>
  <nav>${Object.entries(FIDS_ZONE).map(([k,v])=>`<a class="${k===zk?'on':''}" href="#/fids?z=${k}&d=${date}">${v.n}</a>`).join('')}</nav>
  ${Z.ap.length>1?`<nav>${Z.ap.map(a=>`<a class="${a===ap?'on':''}" href="${link({ap:a})}">${a}</a>`).join('')}</nav>`:''}
  <nav><a class="${dir==='dep'?'on':''}" href="${link({dir:'dep'})}">출발 DEP</a><a class="${dir==='arr'?'on':''}" href="${link({dir:'arr'})}">도착 ARR</a></nav>
  <label class="fx-d">기준일 <input type="date" id="fxD" value="${date}" min="2027-01-08"></label><label class="fx-d" style="margin-left:0">시각 <input type="time" id="fxT"></label>
  <a class="fx-fs" href="#/fia?z=${zk}&d=${date}" style="display:inline-flex;align-items:center">카운터 화면(FIA)</a><button class="fx-fs" id="fxFs">전체 화면</button></div>
 <div class="fx-board"><header class="fx-hd"><div class="l"><span class="ic">${dir==='dep'?'✈︎':'✈︎'}</span><div><h1 data-i18n="${dir}"></h1><p data-i18n="title"></p></div></div><div class="r"><b id="fxClock">--:--</b><small id="fxDate"></small></div></header>
 <div class="fx-th"><span data-i18n="t"></span><span data-i18n="c"></span><span data-i18n="f"></span><span data-i18n="${dir==='dep'?'to':'fr'}"></span><span data-i18n="${dir==='dep'?'ck':'bl'}"></span>${dir==='dep'?'<span data-i18n="g"></span>':'<span></span>'}<span data-i18n="r"></span></div>
 <div class="fx-rows" id="fxRows"></div>
 <footer class="fx-ft"><span id="fxLang"></span><span>${zk==='kr'?'도산국제공항 FACE PASS 전용 출국장 · 3층 1·6번 게이트':zk==='jp'?'国際線出発は出発時刻の60分前に搭乗手続を締め切ります · Check-in closes 60 min before departure':'เคาน์เตอร์เช็คอินปิด 60 นาทีก่อนออกเดินทาง · Check-in closes 60 min before departure'}</span><span>시연용 화면 · 실제 운항 정보가 아닙니다</span></footer></div></div>`}
function bFids(){const el=$('#fids');if(!el)return;const {z,ap,dir,d}=el.dataset,Z=FIDS_ZONE[z];let li=0,page=0;
 document.body.classList.add('fids-on');
 $('#fxD').onchange=e=>go(`#/fids?z=${z}&ap=${ap}&dir=${dir}&d=${e.target.value}`);
 $('#fxT').value=fidsNow(ap,d).hm;$('#fxT').onchange=e=>{const [h,m]=e.target.value.split(':').map(Number);const c=fidsNow(ap,d).hm.split(':').map(Number);fidsOff+=(h*60+m)-(c[0]*60+c[1]);draw()};
 $('#fxFs').onclick=()=>{const b=$('.fx-board');(b.requestFullscreen?b.requestFullscreen():Promise.reject()).catch(()=>{el.classList.toggle('max');})};
 const rows=fidsRows(ap,d,dir,z==='kr'?1:6);const PER=10;
 const draw=()=>{if(!document.body.contains(el)){clearInterval(fidsT);document.body.classList.remove('fids-on');return}
  const L=Z.langs[li],H=FIDS_H[L],now=fidsNow(ap,d),li_=['ko','en','ja','th'].indexOf(L);
  $('#fxClock').innerHTML=`${now.hm}<i>:${now.s}</i>`;$('#fxDate').textContent=`${d.replace(/-/g,'.')} (${['일','월','화','수','목','금','토'][pd(d).getDay()]}) · UTC${AP[ap].tz>=0?'+':''}${AP[ap].tz}`;
  $$('#fids [data-i18n]').forEach(x=>{const k=x.dataset.i18n;x.textContent=k==='title'?`${AP[ap].e} · ${Z.title[L]||Z.title.en}`:H[k]});
  const n=mins(now.date+' '+now.hm);
  const vis=rows.filter(r=>{const t=mins(r.t)+r.dl;return t>n-(dir==='dep'?20:60)}).slice(0,40);
  const pages=Math.max(1,Math.ceil(vis.length/PER));if(page>=pages)page=0;
  const cur=vis.slice(page*PER,page*PER+PER);
  $('#fxRows').innerHTML=cur.length?cur.map(r=>{const st=fidsStatus(r,dir,now),stt=FIDS_ST[st][li_];const tt=r.t.slice(11),rev=r.dl?addMin(tt,r.dl):'';const dd=Math.round((pd(r.t.slice(0,10))-pd(d))/864e5);const dayTag=dd?`<sup>${dd>0?'+':''}${dd}</sup>`:'';
   return `<div class="fx-r s-${st}"><span class="xtm">${tt}${dayTag}</span><span class="xrv">${rev}</span><span class="xfn"><i>${LOGO(18,1)}</i>${r.f.no}</span><span class="xds"><small class="mno">${r.f.no}</small>${FIDS_NM[r.o][L]}</span><span class="xck">${dir==='dep'?fidsCounter(r):fidsBelt(r)}</span><span class="xgt">${dir==='dep'?(['ck','sch','dl','cc'].includes(st)&&mins(r.t)-n>90?'':fidsGate(r)):''}</span><span class="xst"><em>${stt}${st==='dl'&&r.dl?` ${rev}`:''}</em></span></div>`}).join(''):`<div class="fx-empty">${dir==='dep'?['예정된 출발편이 없습니다','No more departures today','本日の出発便はありません','ไม่มีเที่ยวบินขาออก'][li_]:['예정된 도착편이 없습니다','No more arrivals today','本日の到着便はありません','ไม่มีเที่ยวบินขาเข้า'][li_]}</div>`;
  $('#fxLang').innerHTML=Z.langs.map(l=>`<b class="${l===L?'on':''}">${FIDS_LANG_LBL[l]}</b>`).join('')+(pages>1?` <em>${page+1}/${pages}</em>`:'');
 };
 clearInterval(fidsT);let tick=0;draw();
 fidsT=setInterval(()=>{tick++;if(tick%8===0){li=(li+1)%Z.langs.length;if(li===0)page++;el.classList.add('flip');setTimeout(()=>el.classList.remove('flip'),400)}draw()},1000);
}
