/* GRIT AIR — FIA: check-in counter display */
const FIA_L=['ko','en','ja','th'];
const FIA_ROLE={
 pr:['그릿 프리미엄','GRIT PREMIUM','グリット プレミアム','กริท พรีเมียม'],
 lt:['그릿 라이트','GRIT LITE','グリット ライト','กริท ไลท์'],
 bd:['수하물 위탁 전용','Baggage Drop','手荷物お預け専用','จุดฝากสัมภาระ'],
 us:['미주 노선 서류 확인','U.S. Document Check','米国路線 書類確認','ตรวจเอกสารเส้นทางสหรัฐฯ'],
 as:['도움이 필요한 손님','Special Assistance','お手伝いが必要なお客様','ช่วยเหลือพิเศษ'],
};
const FIA_ROLE_SUB={
 pr:['프리미엄 손님 · 우선 수속','Premium passengers · Priority','プレミアムのお客様 · 優先','ผู้โดยสารพรีเมียม · ลำดับแรก'],
 lt:['라이트 손님','Lite passengers','ライトのお客様','ผู้โดยสารไลท์'],
 bd:['온라인 체크인을 마친 손님','Online check-in completed','オンラインチェックイン済みのお客様','เช็คอินออนไลน์แล้ว'],
 us:['ESTA · 여권 확인 후 탑승권 발급','ESTA & passport check before boarding pass','ESTA・旅券確認後に搭乗券発行','ตรวจ ESTA และหนังสือเดินทาง'],
 as:['휠체어 · 유아 동반 · 혼자 여행하는 어린이','Wheelchair · Infants · Unaccompanied minors','車いす · 乳幼児連れ · お子様のひとり旅','รถเข็น · เด็กเล็ก · เด็กเดินทางคนเดียว'],
};
const FIA_ST={
 op:['수속 중','Check-in Open','受付中','เปิดเช็คอิน'],cs:['곧 마감','Closing Soon','まもなく締切','กำลังจะปิด'],
 cl:['수속 마감','Check-in Closed','受付終了','ปิดเช็คอินแล้ว'],pp:['수속 준비 중','Opening Soon','受付準備中','เตรียมเปิดเช็คอิน'],
};
const FIA_TX={dep:['출발','Departure','出発','ออกเดินทาง'],close:['수속 마감','Check-in closes','受付締切','ปิดเช็คอิน'],open:['수속 시작','Check-in opens','受付開始','เปิดเช็คอิน'],idle:['다음 수속 안내','Next check-in','次の受付','เช็คอินถัดไป'],none:['오늘 수속이 모두 끝났습니다','Check-in has closed for today','本日の受付は終了しました','ปิดให้บริการสำหรับวันนี้'],welcome:['그릿에어에 오신 것을 환영합니다','Welcome to GRIT AIR','グリットエアへようこそ','ยินดีต้อนรับสู่กริทแอร์'],gate:['탑승구','Gate','搭乗口','ประตู']};
const FIA_COUNTERS={
 DSN:[['H01','pr','us'],['H02','pr','us'],['H03','lt','us'],['H04','lt','us'],['H05','lt','us'],['H06','lt','us'],['H07','bd','us'],['H08','us','us'],['H11','pr','x'],['H12','pr','x'],['H13','lt','x'],['H14','lt','x'],['H15','lt','x'],['H16','lt','x'],['H17','bd','x'],['H18','as','x']],
 NRT:[['K21','pr','*'],['K22','lt','*'],['K23','lt','*'],['K24','lt','*'],['K25','bd','*'],['K26','as','*']],
 KIX:[['C11','pr','*'],['C12','lt','*'],['C13','lt','*'],['C14','bd','*'],['C15','as','*']],
 BKK:[['M11','pr','*'],['M12','lt','*'],['M13','lt','*'],['M14','lt','*'],['M15','bd','*'],['M16','as','*']],
};
const FIA_ZONE={kr:{n:'기본 (한국)',ap:['DSN'],langs:['ko','en']},jp:{n:'일본',ap:['NRT','KIX'],langs:['ja','en','ko']},th:{n:'태국',ap:['BKK'],langs:['th','en','ko']}};
let fiaT=null,fiaOff=0;
function fiaFlights(ap,ctr,date,now){const [,role,grp]=ctr;const n=mins(now.date+' '+now.hm);
 const L=fidsRows(ap,date,'dep',1).filter(r=>grp==='*'||(grp==='us')===!!AP[r.o].us).filter(r=>!(role==='us'&&!AP[r.o].us));
 const rel=L.map(r=>{const dep=mins(r.t)+r.dl,open=dep-180,close=dep-60,dh=addMin(r.t.slice(11),r.dl),ch=addMin(dh,-60),oh=addMin(dh,-180);const st=n<open-30?null:n<open?'pp':n<close-15?'op':n<close?'cs':n<dep?'cl':null;return {...r,dep,open,close,st,dh,ch,oh}});
 const act=rel.filter(r=>r.st&&r.st!=='cl'),cl=rel.filter(r=>r.st==='cl'),nx=rel.find(r=>r.open-30>n);
 return {act:act.length?act:cl.slice(-1),nx};}
const hmOf=m=>pad(Math.floor(((m%1440)+1440)%1440/60))+':'+pad(((m%1440)+1440)%1440%60);
function vFia(q){const P=new URLSearchParams(q||'');const zk=FIA_ZONE[P.get('z')]?P.get('z'):'kr',Z=FIA_ZONE[zk];const ap=Z.ap.includes(P.get('ap'))?P.get('ap'):Z.ap[0];
 const C=FIA_COUNTERS[ap];const cn=C.find(c=>c[0]===P.get('c'))?P.get('c'):'all';const date=P.get('d')||(TODAY<'2027-04-05'?'2027-04-05':TODAY);
 const link=o=>'#/fia?'+new URLSearchParams({z:zk,ap,c:cn,d:date,...o}).toString();
 return `<div class="fids fia f-${zk}" id="fia" data-z="${zk}" data-ap="${ap}" data-c="${cn}" data-d="${date}">
 <div class="fx-bar"><a href="#/" class="fx-home">${LOGO(22,1)}<b>GRIT AIR</b><span>FIA</span></a>
  <nav>${Object.entries(FIA_ZONE).map(([k,v])=>`<a class="${k===zk?'on':''}" href="#/fia?z=${k}&d=${date}">${v.n}</a>`).join('')}</nav>
  ${Z.ap.length>1?`<nav>${Z.ap.map(a=>`<a class="${a===ap?'on':''}" href="${link({ap:a,c:'all'})}">${a}</a>`).join('')}</nav>`:''}
  <label class="fx-d" style="margin-left:0">카운터 <select id="fiaC"><option value="all">전체 보기</option>${C.map(c=>`<option value="${c[0]}" ${c[0]===cn?'selected':''}>${c[0]} · ${FIA_ROLE[c[1]][0]}</option>`).join('')}</select></label>
  <label class="fx-d">기준일 <input type="date" id="fiaD" value="${date}" min="2027-01-08"></label><label class="fx-d" style="margin-left:0">시각 <input type="time" id="fiaT"></label>
  <a class="fx-fs" href="#/fids?z=${zk}&d=${date}" style="display:inline-flex;align-items:center">출발 안내판</a><button class="fx-fs" id="fiaFs">전체 화면</button></div>
 <div class="fia-wrap ${cn==='all'?'grid':'one'}" id="fiaW">${(cn==='all'?C:C.filter(c=>c[0]===cn)).map(c=>`<div class="fia-s" data-c="${c[0]}"></div>`).join('')}</div>
 <p class="fia-cap">${cn==='all'?'카운터를 누르면 한 화면으로 크게 볼 수 있습니다. ':''}언어는 8초마다 바뀝니다 (${Z.langs.map(l=>FIDS_LANG_LBL[l]).join(' · ')}). 시연용 화면으로 실제 운항 정보가 아닙니다.</p></div>`}
function fiaScreen(ap,ctr,date,now,L,z){const li=FIA_L.indexOf(L),[cid,role]=ctr,{act,nx}=fiaFlights(ap,ctr,date,now);const t=k=>FIA_TX[k][li];
 const sub=L==='en'?'':FIA_ROLE[role][1];
 const head=`<div class="fs-top"><span class="fs-lg">${LOGO(30,z!=='jp')}<b>GRIT AIR</b></span><span class="fs-no">${cid}</span></div><div class="fs-role r-${role}"><b>${FIA_ROLE[role][li]}</b>${sub?`<i>${sub}</i>`:''}<small>${FIA_ROLE_SUB[role][li]}</small></div>`;
 if(!act.length){return head+`<div class="fs-idle"><p>${nx?t('idle'):t('none')}</p>${nx?`<b>${nx.f.no} · ${FIDS_NM[nx.o][L]}${L!=='en'?` <i>${FIDS_NM[nx.o].en}</i>`:''}</b><span>${t('open')} ${nx.oh}</span>`:`<span>${t('welcome')}</span>`}</div>`}
 return head+`<div class="fs-fl n${Math.min(act.length,3)}">${act.slice(0,3).map(r=>`<div class="fs-f s-${r.st}"><div class="fsa"><b class="fsno">${r.f.no}</b><span class="fsds">${FIDS_NM[r.o][L]}${L!=='en'?`<i>${FIDS_NM[r.o].en}</i>`:''}</span></div><div class="fsb"><span><small>${t('dep')}</small><b>${r.dh}</b></span><span><small>${t('close')}</small><b>${r.ch}</b></span><em>${FIA_ST[r.st][li]}${L!=='en'?` · ${FIA_ST[r.st][1]}`:''}</em></div></div>`).join('')}</div>`+
  `<div class="fs-ft">${z==='kr'?(L==='ko'?'FACE PASS: 체크인하면 바로 등록됩니다 · 보조배터리는 위탁 불가':'FACE PASS registers at check-in · No power banks in checked bags'):z==='jp'?(L==='ja'?'モバイルバッテリーはお預けになれません':L==='ko'?'보조배터리는 위탁할 수 없습니다':'Power banks are not allowed in checked baggage'):(L==='th'?'ห้ามโหลดพาวเวอร์แบงก์ใต้ท้องเครื่อง':L==='ko'?'보조배터리는 위탁할 수 없습니다':'Power banks are not allowed in checked baggage')}</div>`}
function bFia(){const el=$('#fia');if(!el)return;const {z,ap,c,d}=el.dataset,Z=FIA_ZONE[z],C=FIA_COUNTERS[ap];let li=0,tick=0;
 document.body.classList.add('fids-on');const now=()=>{const o=fidsOff;fidsOff=fiaOff;const r=fidsNow(ap,d);fidsOff=o;return r};
 $('#fiaC').onchange=e=>go(`#/fia?z=${z}&ap=${ap}&c=${e.target.value}&d=${d}`);
 $('#fiaD').onchange=e=>go(`#/fia?z=${z}&ap=${ap}&c=${c}&d=${e.target.value}`);
 $('#fiaT').value=now().hm;$('#fiaT').onchange=e=>{const [h,m]=e.target.value.split(':').map(Number);const cc=now().hm.split(':').map(Number);fiaOff+=(h*60+m)-(cc[0]*60+cc[1]);draw()};
 $('#fiaFs').onclick=()=>{const b=$('#fiaW');(b.requestFullscreen?b.requestFullscreen():Promise.reject()).catch(()=>el.classList.toggle('max'))};
 $$('.fia-wrap.grid .fia-s').forEach(s=>s.onclick=()=>go(`#/fia?z=${z}&ap=${ap}&c=${s.dataset.c}&d=${d}`));
 const draw=()=>{if(!document.body.contains(el)){clearInterval(fiaT);return}const L=Z.langs[li],nw=now();
  $$('#fiaW .fia-s').forEach(s=>{const ctr=C.find(x=>x[0]===s.dataset.c);s.innerHTML=fiaScreen(ap,ctr,d,nw,L,z)})};
 clearInterval(fiaT);draw();fiaT=setInterval(()=>{tick++;if(tick%8===0){li=(li+1)%Z.langs.length;el.classList.add('flip');setTimeout(()=>el.classList.remove('flip'),350)}if(tick%8===0||tick%30===0)draw()},1000);
}
