/* GRIT AIR — shell, home, search */
let S=store.get('search',null)||{trip:'rt',segs:[{f:'DSN',t:'NRT',d:null},{f:'NRT',t:'DSN',d:null}],pax:{a:1,c:0,i:0},cab:'all',promo:''};
let D=store.get('draft',null);
let bookings=store.get('bookings',[]);
let user=store.get('user',null);
const saveB=()=>store.set('bookings',bookings), saveS=()=>store.set('search',S), saveD=()=>store.set('draft',D), saveU=()=>store.set('user',user);
const upcoming=()=>bookings.filter(b=>b.status==='confirmed'&&b.segs.some(s=>s.date>=TODAY)).sort((a,b)=>a.segs[0].date.localeCompare(b.segs[0].date));
const CABN={all:'전체 좌석',P:'그릿 프리미엄',L:'그릿 라이트'};
const paxLabel=p=>[`성인 ${p.a}`,p.c?`소아 ${p.c}`:'',p.i?`유아 ${p.i}`:''].filter(Boolean).join(', ');

/* ---------- navigation ---------- */
const NAV=[
 ['예약','#/',[['예약하기',[['항공권 예매','#/'],['운임 캘린더','#/fare-calendar'],['다구간 예매','#/?trip=mc'],['단체 예약 문의','#/support/group']]],['예약 관리',[['예약 조회','#/manage'],['여정 변경·취소','#/manage'],['영수증·탑승 확인서','#/manage']]],['운임 안내',[['운임 종류','#/info/fares'],['소아·유아 운임','#/info/fares'],['스마트 번들','#/info/bundle']]]],'img/nrt.jpg','도쿄 첫 비행 특가\n편도 89,000원부터','#/event/tokyo'],
 ['프로모션','#/events',[['프로모션',[['진행 중인 프로모션','#/events'],['두근두근 첫 그릿플라이트','#/event/firstgrit'],['미주 얼리버드','#/event/usaearly'],['종료된 프로모션','#/events?s=end']]],['혜택',[['회원 쿠폰','#/event/signup'],['대학생 할인','#/event/student'],['가족 여행 할인','#/event/family']]]],'img/lax.jpg','미주 얼리버드\n프리미엄 10% 할인','#/event/usaearly'],
 ['체크인·탑승','#/checkin',[['체크인',[['온라인 체크인','#/checkin'],['모바일 탑승권','#/checkin'],['미주 노선 카운터 발권','#/info/us']]],['공항',[['탑승 수속 안내','#/info/airport'],['취항지 공항 안내','#/info/airports'],['출입국 서류','#/info/entry']]]],'img/lite2.jpg','모바일 탑승권\n바코드·NFC 겸용','#/checkin'],
 ['운항정보','#/status',[['운항정보',[['출도착 조회','#/status'],['운항 스케줄','#/schedule'],['노선도','#/network'],['항공기 소개','#/fleet']]]],'img/aircraft.jpg','B787-9 10대\n그릿에어 항공기','#/fleet'],
 ['서비스','#/info/premium',[['클래스',[['그릿 프리미엄','#/info/premium'],['그릿 라이트','#/info/lite'],['좌석 배치도','#/info/seatmap']]],['기내',[['기내식 메뉴','#/info/meal'],['기내 판매','#/shop'],['기내판매 매거진','#/magazine'],['스타링크 와이파이','#/info/wifi'],['엔터테인먼트','#/info/ife'],['좌석 모니터 화면','#/ife']]],['수하물',[['무료 수하물','#/info/baggage'],['수하물 계산기','#/info/baggage'],['운송 제한 물품','#/info/restricted']]],['도움이 필요한 고객',[['특별 서비스','#/info/assist']]]],'img/premium.jpg','그릿 프리미엄\n좌석 간격 최대 46인치','#/info/premium'],
 ['고객지원','#/notice',[['소식',[['공지사항','#/notice'],['프로모션','#/events']]],['고객센터',[['자주 묻는 질문','#/faq'],['고객의 말씀','#/support/voice'],['기내 유실물 신고','#/support/lost'],['단체 예약 문의','#/support/group']]],['안내',[['사이트맵','#/sitemap'],['약관 및 정책','#/info/terms']]]],'img/ewr.jpg','고객센터 1688-0108\n매일 08:00~20:00','#/faq'],
];
function renderShell(){
  $('#util').innerHTML=`<div class="wrap"><a href="#/notice">공지사항</a><a href="#/faq">고객센터</a>${user?`<a href="#/my">${esc(user.name)}님</a><button id="logout">로그아웃</button>`:`<a href="#/login">로그인</a><a href="#/signup">회원가입</a>`}<label class="sr" for="curSel">통화</label><select id="curSel">${Object.keys(CUR).map(k=>`<option value="${k}" ${k===cur?'selected':''}>한국어 · ${k}</option>`).join('')}</select></div>`;
  $('#hdr').innerHTML=`<div class="wrap"><a href="#/" aria-label="그릿에어 홈">${WORD()}</a><nav class="gnb">${NAV.map(([t,u,gs,im,cap,cu])=>`<div><a href="${u}">${t}</a><div class="mega"><div class="wrap">${gs.map(([h,ls])=>`<div><h4>${h}</h4>${ls.map(([n,l])=>`<a href="${l}">${n}</a>`).join('')}</div>`).join('')}${'<div></div>'.repeat(4-gs.length)}<a class="bn" href="${cu}"><img src="${im}" alt="" loading="lazy"><span>${cap.replace('\n','<br>')}</span></a></div></div></div>`).join('')}</nav>
  <div class="hdr-r"><button class="ib" id="srch" aria-label="검색">${I('search')}</button><button class="ib" id="bell" aria-label="알림">${I('notification')}${upcoming().length?'<i class="dot"></i>':''}</button><a class="ib hide-m" href="${user?'#/my':'#/login'}" aria-label="마이페이지">${I('user')}</a><button class="ib" id="mnu" aria-label="전체 메뉴">${I('menu')}</button></div></div>`;
  $('#bnav').innerHTML=[['home','홈','#/'],['search','예매','#/book'],['my-trips','나의 예약','#/manage'],['qr','탑승권','#/checkin'],['user','MY','#/my']].map(([i,t,u])=>`<a href="${u}" data-r="${u}">${I(i)}${t}</a>`).join('');
  $('#mnu').onclick=openDrawer;$('#srch').onclick=openSearch;
  $('#bell').onclick=()=>{const up=upcoming();sheet('알림',up.length?up.map(b=>{const s=b.segs.find(x=>x.date>=TODAY)||b.segs[0];return `<a class="li" href="#/manage/${b.pnr}" onclick="closeSheet()"><span class="t"><b>${s.no} ${s.f} → ${s.t} · ${fmtD(s.date)} ${s.d}</b><small>${AP[s.f].us||AP[s.t].us?'미주 노선은 출발 3시간 전까지 카운터에서 발권해야 합니다.':'출발 24시간 전부터 온라인 체크인할 수 있습니다.'}</small></span>${I('chevron-right','sm')}</a>`}).join(''):`<div class="empty">${I('notification')}<p>새 알림이 없습니다.</p></div>`)};
  $('#curSel').onchange=e=>{cur=e.target.value;store.set('cur',cur);route()};
  $('#logout')&&($('#logout').onclick=()=>{user=null;saveU();toast('로그아웃했습니다.');renderShell();route()});
}
function openDrawer(){
  const d=$('#drw');
  d.innerHTML=`<div class="sc"></div><div class="pn"><div class="dh">${WORD()}<button class="ib" data-c aria-label="닫기">${I('close')}</button></div><div class="db">
  <div class="me"><div><b>${user?esc(user.name)+'님':'로그인해 주세요'}</b><div class="tiny">${user?esc(user.email):'회원은 예약 내역과 쿠폰을 한곳에서 관리할 수 있습니다.'}</div></div>${user?'<a class="btn s line" href="#/my">MY</a>':'<a class="btn s dark" href="#/login">로그인</a>'}</div>
  <div class="q">${[['search','항공권 예매','#/'],['my-trips','예약 조회','#/manage'],['qr','체크인','#/checkin'],['flight-status','출도착','#/status']].map(([i,t,u])=>`<a href="${u}">${I(i,'lg')}${t}</a>`).join('')}</div>
  ${NAV.map(([t,u,gs],k)=>`<details class="dg" ${k===0?'open':''}><summary>${t}</summary><div class="ls">${gs.flatMap(g=>g[1]).map(([n,l])=>`<a href="${l}">${n}</a>`).join('')}</div></details>`).join('')}
  <p class="tiny" style="margin-top:20px">고객센터 1688-0108 · 매일 08:00~20:00</p></div></div>`;
  d.classList.add('on');const c=()=>d.classList.remove('on');$('.sc',d).onclick=c;$('[data-c]',d).onclick=c;$$('a',d).forEach(a=>a.addEventListener('click',c));
}
function openSearch(){
  const idx=[...NAV.flatMap(n=>n[2].flatMap(g=>g[1])).map(([n,u])=>({t:n,u,k:'메뉴'})),...EVENTS.map(e=>({t:e.title,u:'#/event/'+e.id,k:'프로모션'})),...NOTICES.map(n=>({t:n.t,u:'#/notice/'+n.id,k:'공지'})),...FAQ.map((f,i)=>({t:f[1],u:'#/faq?q='+i,k:'FAQ'})),...FL.map(f=>({t:`${f.no} ${AP[f.f].c} → ${AP[f.t].c}`,u:`#/status?no=${f.no}`,k:'항공편'})),...DEST.map(c=>({t:`${AP[c].c} (${c})`,u:`#/dest/${c}`,k:'취항지'}))];
  const seen=new Set();const uniq=idx.filter(x=>{const k=x.t+x.u;if(seen.has(k))return false;seen.add(k);return true});
  sheet('검색',`<label class="search-in">${I('search')}<input id="sq" placeholder="메뉴, 취항지, 편명, 공지, 자주 묻는 질문" autocomplete="off"></label><div id="sr" style="margin-top:8px"></div><div id="sq0" style="margin-top:16px"><p class="tiny" style="margin-bottom:8px">많이 찾는 검색어</p><div class="recent">${['수하물','체크인','환불','방콕','미주 카운터','NFC','프로모션 코드'].map(t=>`<button data-q="${t}">${t}</button>`).join('')}</div></div>`,'','wide');
  setTimeout(()=>{const q=$('#sq');const draw=()=>{const v=q.value.trim().toLowerCase();$('#sq0').style.display=v?'none':'';$('#sr').innerHTML=v?(uniq.filter(x=>x.t.toLowerCase().includes(v)).slice(0,30).map(x=>`<a class="li" href="${x.u}" onclick="closeSheet()"><span class="t"><b>${esc(x.t)}</b></span><span class="tag">${x.k}</span></a>`).join('')||`<div class="empty">${I('search')}<p>검색 결과가 없습니다.</p></div>`):''};q.oninput=draw;$$('[data-q]').forEach(b=>b.onclick=()=>{q.value=b.dataset.q;draw()});if(matchMedia('(min-width:861px)').matches)q.focus()},40);
}
let footerHTML=()=>`<footer><div class="wrap"><div class="top">${[['회사',['회사 소개','항공기 소개','채용','투자 정보','제휴 문의']],['예약',['항공권 예매','예약 조회','운임 안내','단체 예약','프로모션']],['서비스',['그릿 프리미엄','그릿 라이트','수하물','기내 판매','스타링크 와이파이']],['고객지원',['공지사항','자주 묻는 질문','고객의 말씀','기내 유실물','사이트맵']],['약관',['국제여객 운송약관','개인정보 처리방침','이용약관','항공교통이용자 서비스계획','e-티켓 확인증 고지']]].map(([h,ls])=>`<div><h5>${h}</h5>${ls.map(t=>`<a href="${({'항공권 예매':'#/','예약 조회':'#/manage','운임 안내':'#/info/fares','단체 예약':'#/support/group','프로모션':'#/events','그릿 프리미엄':'#/info/premium','그릿 라이트':'#/info/lite','수하물':'#/info/baggage','기내 판매':'#/shop','스타링크 와이파이':'#/info/wifi','공지사항':'#/notice','자주 묻는 질문':'#/faq','고객의 말씀':'#/support/voice','기내 유실물':'#/support/lost','사이트맵':'#/sitemap','항공기 소개':'#/fleet'})[t]||'#/info/terms'}">${t}</a>`).join('')}</div>`).join('')}</div>
<div class="bt"><div>${WORD()}<p style="margin-top:12px">(주)그릿에어 · 도산특별시 공항로 1 도산국제공항 제1터미널<br>고객센터 1688-0108 (국내) · +82-2-1688-0108 (해외) · 매일 08:00~20:00</p></div><p>© GRIT AIR. All Rights Reserved.<br><span class="tiny">브랜드 시연용 사이트입니다. 예약·결제 정보는 이 브라우저에만 저장됩니다.</span></p></div></div></footer>`;

/* ---------- home ---------- */
const SLIDES=[
 {img:'img/kv_first_w.jpg',m:'img/kv_first_m.jpg',k:'신규 취항 기념',h:'첫 운항 특가<br>운임 20% 할인',p:'프로모션 코드 FIRSTGRIT · 탑승 기간 ~ 2027.03.31',u:'#/event/firstgrit',c:'프로모션 보기'},
 {img:'img/kv_samsung_w.jpg',m:'img/kv_samsung_m.jpg',k:'그릿에어 × 삼성카드',h:'삼성카드 결제 시<br>최대 12만 원 즉시 할인',p:'결제 기간 ~ 2027.01.31 · 결제 금액별 차등 할인',u:'#/event/samsung',c:'할인 금액 보기'},
 {img:'img/starlink_w.jpg',m:'img/starlink_m.jpg',k:'STARLINK Wi-Fi',h:'전 노선<br>기내 와이파이 무료',p:'가입·결제 없이 영문 성과 좌석 번호로 접속',u:'#/info/wifi',c:'연결 방법 보기'},
];
let WT='book',heroT=null,heroI=0;
function renderHome(){
  const up=upcoming()[0];const live=EVENTS.filter(e=>e.period[1].replace(/\./g,'-')>=TODAY);
  return `<div class="page">
 <section class="hero" id="hero"><div class="slides" id="slides">${SLIDES.map((s,i)=>`<div class="slide ${i?'':'on'} ${s.m?'kv':'ph'}"><picture>${s.m?`<source media="(max-width:860px)" srcset="${s.m}">`:''}<img src="${s.img}" alt="" style="${s.pos?`object-position:${s.pos}`:''}" ${i>1?'loading="lazy"':''}></picture><div class="tx"><div class="wrap"><small>${s.k}</small><h1>${s.h}</h1><p>${s.p}</p><button class="btn line" style="background:#fff;border-color:#fff" data-go="${s.u}">${s.c}</button></div></div></div>`).join('')}</div>
  <div class="hctl"><div class="wrap"><span class="cnt num" id="hcnt">1 / ${SLIDES.length}</span><span class="bar"><i id="hbar"></i></span><button id="hprev" aria-label="이전 배너">${I('chevron-left','sm')}</button><button id="hpause" aria-label="일시정지"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><rect x="4" y="3" width="2.4" height="10" rx=".6" fill="currentColor"/><rect x="9.6" y="3" width="2.4" height="10" rx=".6" fill="currentColor"/></svg></button><button id="hnext" aria-label="다음 배너">${I('chevron-right','sm')}</button></div></div></section>
 <div class="wrap bw"><div class="card" id="bwc">${widget()}</div>
  ${up?tripCard(up):''}
  <nav class="quick" aria-label="빠른 메뉴">${[['qr','모바일 체크인','출발 24시간 전부터','#/checkin'],['baggage','좌석·수하물 추가','예약 후 언제든','#/manage'],['my-trips','예약 조회','변경·취소·영수증','#/manage'],['flight-status','출도착 조회','탑승구·지연 확인','#/status']].map(([i,t,d,u])=>`<a href="${u}"><span class="ic">${I(i)}</span><b>${t}</b><small>${d}</small></a>`).join('')}</nav>
 </div>
 <section class="sec"><div class="wrap"><div class="sh"><div><h2>프로모션</h2><p>진행 중인 할인과 제휴 혜택</p></div><a class="more" href="#/events">전체 보기 ${I('chevron-right','sm')}</a></div>
  <div class="pc-grid">${live.slice(0,3).map(evCard).join('')}</div></div></section>
 <section class="sec t0"><div class="wrap"><div class="sh"><div><h2>그릿에어 취항지</h2><p>서울/도산 출발 편도 최저가 · 세금 별도</p></div><a class="more" href="#/network">노선도 ${I('chevron-right','sm')}</a></div>
  <div class="dest">${DEST.map(destCard).join('')}<a class="dc" href="#/network"><div class="im" style="display:grid;place-items:center;background:var(--bg)"><div style="text-align:center;color:var(--ink-3)">${I('network','xl')}<p style="margin-top:12px;font-weight:700;color:var(--ink)">취항 예정</p><p class="tiny" style="margin-top:4px">${SOON.map(s=>s[1].split('/')[0]).join(' · ')}</p></div></div><div class="meta"><b>노선도 보기</b><span>2027</span></div></a></div></div></section>
 <section class="sec t0"><div class="wrap"><div class="sh"><div><h2>두 가지 클래스</h2><p>B787-9 · 그릿 프리미엄 56석, 그릿 라이트 256석</p></div><a class="more" href="#/info/seatmap">좌석 배치도 ${I('chevron-right','sm')}</a></div>
  <div class="cls">${[['premium','GRIT PREMIUM','그릿 프리미엄','2-3-2 배열 · 좌석 간격 42~46인치',[['legroom','다리 받침대'],['seat','독립 양쪽 팔걸이'],['check-in','전용 체크인 카운터'],['priority','우선 탑승·우선 하기'],['baggage','위탁 32kg'],['wine','기내식·와인 무료']]],['lite','GRIT LITE','그릿 라이트','2-4-2 배열 · 좌석 간격 31~35인치',[['entertainment','13인치 FULL HD'],['power','전원·USB'],['baggage','중장거리 15kg 포함'],['meal','중장거리 식사 1회'],['wifi','스타링크 와이파이'],['seat-map','3인석 없는 배열']]]].map(([k,en,n,d,ls])=>`<a class="cl" href="#/info/${k}"><div class="im"><img src="img/${k}.jpg" alt="${n} 좌석" loading="lazy"></div><div class="bd"><span class="en">${en}</span><h3>${n}</h3><p class="muted">${d}</p><ul>${ls.map(([i,t])=>`<li>${I(i,'sm')}${t}</li>`).join('')}</ul></div></a>`).join('')}</div></div></section>
 <section class="sec t0"><div class="wrap split"><div><div class="sh" style="margin-bottom:8px"><h2 style="font-size:22px">공지사항</h2><a class="more" href="#/notice">더보기 ${I('chevron-right','sm')}</a></div><div class="nl">${NOTICES.slice(0,3).map(n=>`<a href="#/notice/${n.id}"><span class="tag ${n.c==='중요'?'bad':''}">${n.c}</span><b>${n.t}</b><em class="num">${n.d}</em></a>`).join('')}</div><div class="pchips">${[['위탁 수하물 기준','#/info/baggage'],['취소·변경 수수료','#/info/fares'],['다구간·연결','#/faq'],['미주 카운터 발권','#/info/entry'],['모바일 체크인','#/checkin']].map(([t,u])=>`<a href="${u}">${t}</a>`).join('')}</div></div>
  <div class="card cs"><h2 style="font-size:22px;font-weight:800">고객센터</h2><span class="tel">1688-0108</span><span class="muted" style="font-size:14px">매일 08:00~20:00 · 운항 당일 긴급 문의 24시간</span><div style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap"><a class="btn s line" href="#/faq">자주 묻는 질문</a><a class="btn s line" href="#/support/voice">고객의 말씀</a><button class="btn s line" id="chatB">챗봇 상담</button></div></div></div></section>
 <section class="sec t0"><div class="wrap"><div class="sh" style="margin-bottom:16px"><h2 style="font-size:22px">이달의 혜택</h2></div><div class="mini" id="mini"><div class="nav"><span id="mcnt">1 / ${live.length}</span><button id="mprev" aria-label="이전">${I('chevron-left','sm')}</button><button id="mnext" aria-label="다음">${I('chevron-right','sm')}</button></div><div class="trk" id="mtrk">${live.map(miniCard).join('')}</div></div></div></section>
 </div>`;
}
function destCard(c){
  const a=AP[c],fs=FL.filter(f=>f.f==='DSN'&&f.t===c);const st=fs[0].s;let lo=1e12;
  for(let i=0;i<35;i++){const d=addD(st>TODAY?st:TODAY,i);fs.forEach(f=>{if(runs(f,d))lo=Math.min(lo,farePrice(f,d,'LS'))})}
  return `<a class="dc" href="#/dest/${c}" data-pre="${c}"><div class="im"><img src="${a.img}" alt="${a.c}" loading="lazy">${st>TODAY?`<span class="tag">${fmtD(st)} 취항</span>`:''}</div><div class="meta"><b>${a.c}</b><span>${c}</span></div><div class="pr">편도 <strong class="num">${money(lo)}</strong>~</div><span class="dl">날짜 고르기</span></a>`;
}
function tripCard(b){
  const s=b.segs.find(x=>x.date>=TODAY)||b.segs[0];const dd=Math.round((pd(s.date)-pd(TODAY))/864e5);const us=AP[s.f].us||AP[s.t].us;
  return `<div class="card trip-c"><div><span class="tag or">D-${dd}</span><div class="rt" style="margin-top:8px">${s.f} ${I('arrow-right')} ${s.t}</div></div><div class="m"><span><b>${s.no}</b></span><span>${fmtDL(s.date)} ${s.d}</span><span>예약번호 ${b.pnr}</span><span>${us?'카운터 발권 노선':'출발 24시간 전 체크인'}</span></div><div class="acts"><a class="btn s dark" href="#/checkin/${b.pnr}">체크인·탑승권</a><a class="btn s line" href="#/manage/${b.pnr}">예약 상세</a></div></div>`;
}
let TRIED=false;
function validateSegs(segs,trip,today){
  const out=[];
  segs.forEach((s,i)=>{const p=segs[i-1],lab=trip==='rt'?(i?'오는 편':'가는 편'):`${i+1}구간`;
    if(!s.f||!s.t){out.push({i,k:'od',sev:'e',m:`${lab} 출발지와 도착지를 선택해 주세요.`});return}
    if(!routeExists(s.f,s.t)){out.push({i,k:'od',sev:'e',m:`${AP[s.f].c} → ${AP[s.t].c} 노선은 운항하지 않습니다. 모든 노선은 서울/도산을 거칩니다.`});return}
    if(!s.d){out.push({i,k:'d',sev:'e',m:`${lab} 날짜를 선택해 주세요.`});return}
    if(s.d<today)out.push({i,k:'d',sev:'e',m:`${lab} 날짜(${fmtD(s.d)})가 이미 지났습니다.`});
    if(i&&p&&p.d){if(s.d<p.d)out.push({i,k:'d',sev:'e',fix:1,m:`${lab} 출발일(${fmtD(s.d)})이 ${trip==='rt'?'가는 편':i+'구간'} 출발일(${fmtD(p.d)})보다 빠릅니다.`});
      else if(s.d===p.d)out.push({i,k:'d',sev:'w',m:`${trip==='rt'?'가는 편':i+'구간'}과 같은 날 출발합니다. 앞 편 도착 후 2시간 이상 여유가 있는 편을 고르십시오.`})}
    if(trip==='mc'&&i&&p&&p.t&&p.t!==s.f)out.push({i,k:'od',sev:'w',m:`${i}구간 도착(${p.t})과 ${i+1}구간 출발(${s.f}) 공항이 다릅니다. 두 공항 사이 이동은 일정에 포함되지 않습니다.`});
  });
  return out;
}
const segIssues=()=>validateSegs(S.segs,S.trip,TODAY).filter(x=>x.sev==='w'||TRIED);
const ferr=(list)=>list.map(x=>`<p class="ferr ${x.sev}" role="${x.sev==='e'?'alert':'status'}" id="fe${x.i}${x.k}">${I(x.sev==='e'?'alert':'info','sm')}<span>${x.m}</span>${x.fix?`<button data-cal="${x.i}">날짜 다시 고르기</button>`:''}</p>`).join('');
function widget(){
  const tabs=[['book','항공권 예매'],['manage','예약 조회'],['checkin','체크인'],['status','출도착·스케줄']];let b='';
  if(WT==='book'){
    b=`<div class="trip" role="radiogroup">${[['rt','왕복'],['ow','편도'],['mc','다구간']].map(([k,t])=>`<button role="radio" aria-checked="${S.trip===k}" data-trip="${k}" class="${S.trip===k?'on':''}">${t}</button>`).join('')}</div>`;
    const iss=segIssues(),bad=(i,k)=>iss.some(x=>x.i===i&&x.k===k&&x.sev==='e')?'err':'';
    if(S.trip!=='mc'){const s=S.segs[0];
      b+=`<div class="srow"><div class="od">${odB(s.f,'출발','f',0)}<button class="swap" id="swap" aria-label="출발지와 도착지 바꾸기">${I('round-trip','sm')}</button>${odB(s.t,'도착','t',0)}</div>
      <button class="fx ${bad(0,'d')||bad(1,'d')}" data-cal="0" aria-describedby="fe0d fe1d"><small>${S.trip==='rt'?'가는 날 ~ 오는 날':'가는 날'}</small><b class="${s.d?'':'emp'}">${s.d?fmtD(s.d)+(S.trip==='rt'?' ~ '+(S.segs[1]?.d?fmtD(S.segs[1].d):'오는 날'):''):'날짜 선택'}</b></button>
      <button class="fx" id="paxB"><small>탑승객</small><b>${paxLabel(S.pax)}</b></button><button class="fx" id="cabB"><small>좌석 등급</small><b>${CABN[S.cab]}</b></button><button class="btn pri" id="go">항공편 검색</button></div>${ferr(iss)}`;
    }else{
      b+=`<div class="mlist">`+S.segs.map((s,i)=>`<div class="mseg ${i<S.segs.length-1?'ln':''}"><span class="n num">${i+1}</span><div class="od">${odB(s.f,'출발','f',i)}<span></span>${odB(s.t,'도착','t',i)}</div><button class="fx ${bad(i,'d')}" data-cal="${i}" aria-describedby="fe${i}d"><small>${i+1}구간 날짜</small><b class="${s.d?'':'emp'}">${s.d?fmtD(s.d):'날짜 선택'}</b></button>${i>1?`<button class="ib" data-rm="${i}" aria-label="${i+1}구간 삭제">${I('trash')}</button>`:'<span></span>'}</div>${ferr(iss.filter(x=>x.i===i))}`).join('')+`</div>`+
      `<div class="srow" style="grid-template-columns:auto minmax(0,1fr) minmax(0,1fr) 160px">${S.segs.length<4?`<button class="btn line" id="addSeg">${I('plus','sm')} 구간 추가</button>`:'<span></span>'}<button class="fx" id="paxB"><small>탑승객</small><b>${paxLabel(S.pax)}</b></button><button class="fx" id="cabB"><small>좌석 등급</small><b>${CABN[S.cab]}</b></button><button class="btn pri" id="go">항공편 검색</button></div>`;
    }
    const rec=store.get('recent',[]);
    b+=`<div class="sub"><label class="promo-in ${PROMOS[S.promo]?'ok':''}">${I('coupon','sm')}<input id="promo" placeholder="프로모션 코드" value="${esc(S.promo)}" maxlength="12" autocapitalize="characters" aria-label="프로모션 코드"></label>${PROMOS[S.promo]?`<span class="tag ok">${PROMOS[S.promo].t} 적용</span>`:''}${rec.length?`<div class="recent"><span class="tiny" style="align-self:center">최근 검색</span>${rec.slice(0,3).map((r,i)=>`<button data-rec="${i}">${r.segs.map(s=>s.f+'→'+s.t).join(' ')} · ${fmtD(r.segs[0].d)}</button>`).join('')}</div>`:''}</div>`;
  }else if(WT==='manage'||WT==='checkin')b=lookupForm(WT)+(WT==='checkin'?`<div class="notice-box" style="margin-top:12px">${I('info','sm')}<span>미주(LAX·SFO·EWR) 노선은 온라인 체크인 없이 공항 카운터에서 발권하며, 발권 후 모바일 탑승권이 발급됩니다.</span></div>`:'');
  else b=`<div class="lk"><div class="fd"><label for="wno">편명</label><input id="wno" placeholder="GT101" autocapitalize="characters"></div><div class="fd"><label for="wd">날짜</label><input id="wd" type="date" value="${TODAY<LAUNCH?LAUNCH:TODAY}"></div><button class="btn dark" id="wgo">출도착 조회</button></div><div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><a class="btn xs soft" href="#/schedule">운항 스케줄</a><a class="btn xs soft" href="#/network">노선도</a><a class="btn xs soft" href="#/fare-calendar">운임 캘린더</a></div>`;
  return `<div class="bw-tab" role="tablist">${tabs.map(([k,t])=>`<button role="tab" aria-selected="${WT===k}" data-wt="${k}" class="${WT===k?'on':''}">${t}</button>`).join('')}</div><div class="bw-b">${b}</div>`;
}
function lookupForm(k){const last=bookings.filter(b=>b.status==='confirmed').slice(-1)[0];
  return `<div class="lk"><div class="fd"><label for="lkP">예약번호</label><input id="lkP" maxlength="6" placeholder="영문·숫자 6자리" autocapitalize="characters" style="text-transform:uppercase"></div><div class="fd"><label for="lkN">탑승객 영문 성</label><input id="lkN" placeholder="HONG" autocapitalize="characters" style="text-transform:uppercase"></div><button class="btn dark" data-lk="${k}">${k==='manage'?'예약 조회':'체크인'}</button></div>${last?`<p class="tiny" style="margin-top:12px">최근 예약 <a href="#/${k==='manage'?'manage':'checkin'}/${last.pnr}" style="color:var(--ink);font-weight:700;text-decoration:underline">${last.pnr} · ${last.segs[0].f}→${last.segs[0].t} ${fmtD(last.segs[0].date)}</a></p>`:''}`}
const odB=(c,l,k,i)=>`<button class="f ${c?'':'emp'} ${TRIED&&validateSegs(S.segs,S.trip,TODAY).some(x=>x.i===i&&x.k==='od'&&x.sev==='e')?'err':''}" data-od="${k}" data-i="${i}"><small>${l}</small><b>${c||'선택'}</b><span>${c?AP[c].c:'공항 선택'}</span></button>`;
function bindWidget(){
  const c=$('#bwc');if(!c)return;const re=()=>{c.innerHTML=widget();bindWidget()};
  $$('[data-wt]',c).forEach(b=>b.onclick=()=>{WT=b.dataset.wt;re()});
  $$('[data-trip]',c).forEach(b=>b.onclick=()=>{S.trip=b.dataset.trip;norm();if(/^#\/?(\?|$)/.test(location.hash||'#/'))history.replaceState(null,'','#/'+(S.trip==='rt'?'':'?trip='+S.trip));re()});
  $$('[data-od]',c).forEach(b=>b.onclick=async()=>{const i=+b.dataset.i,k=b.dataset.od;const v=await pickAP(k==='f'?'출발지':'도착지',k==='f'?S.segs[i].t:S.segs[i].f);if(!v)return;S.segs[i][k]=v;const s=S.segs[i];if(s.f===s.t)s[k==='f'?'t':'f']=null;if(s.f&&s.t&&s.f!=='DSN'&&s.t!=='DSN')s[k==='f'?'t':'f']='DSN';norm();re()});
  $('#swap')&&($('#swap').onclick=()=>{const s=S.segs[0];[s.f,s.t]=[s.t,s.f];norm();re()});
  $$('[data-cal]',c).forEach(b=>b.onclick=async()=>{const i=+b.dataset.cal;if(!S.segs[i].f||!S.segs[i].t)return toast('출발지와 도착지를 먼저 선택해 주세요.');await pickDates(i);re()});
  $('#paxB')&&($('#paxB').onclick=async()=>{await pickPax();re()});
  $('#cabB')&&($('#cabB').onclick=async()=>{const v=await sheet('좌석 등급',`<div class="aps">${Object.entries(CABN).map(([k,t])=>`<button class="ap" data-v="${k}" style="grid-template-columns:minmax(0,1fr) auto"><span style="font-weight:700">${t}</span>${S.cab===k?I('check','sm'):''}</button>`).join('')}</div>`,'','sm');if(v){S.cab=v;saveS();re()}});
  $('#addSeg')&&($('#addSeg').onclick=()=>{const l=S.segs[S.segs.length-1];S.segs.push({f:l.t,t:l.t==='DSN'?null:'DSN',d:null});re()});
  $$('[data-rm]',c).forEach(b=>b.onclick=()=>{S.segs.splice(+b.dataset.rm,1);re()});
  $('#promo')&&($('#promo').onchange=e=>{S.promo=e.target.value.toUpperCase().trim();saveS();re();if(S.promo&&!PROMOS[S.promo])toast('확인할 수 없는 프로모션 코드입니다.')});
  $$('[data-rec]',c).forEach(b=>b.onclick=()=>{const r=store.get('recent',[])[+b.dataset.rec];Object.assign(S,JSON.parse(JSON.stringify(r)));saveS();re()});
  $('#go')&&($('#go').onclick=startSearch);
  $$('[data-lk]',c).forEach(b=>b.onclick=()=>lookup($('#lkP').value,$('#lkN').value,b.dataset.lk));
  $('#wgo')&&($('#wgo').onclick=()=>go(`#/status?no=${encodeURIComponent($('#wno').value.toUpperCase().trim())}&d=${$('#wd').value}`));
}
function norm(){
  if(S.trip==='rt')S.segs=[S.segs[0],{f:S.segs[0].t,t:S.segs[0].f,d:S.segs[1]?.d||null}];
  else if(S.trip==='ow')S.segs=[S.segs[0]];
  else if(S.segs.length<2)S.segs=[S.segs[0],{f:S.segs[0].t,t:S.segs[0].f,d:null}];
  S.segs.forEach((s,i)=>{if(s.d&&s.f&&s.t&&!routeExists(s.f,s.t))s.d=null;if(i&&s.d&&S.segs[i-1].d&&s.d<S.segs[i-1].d)s.d=null});saveS();
}
function lookup(p,n,k){p=(p||'').trim().toUpperCase();n=(n||'').trim().toUpperCase();if(p.length!==6)return toast('예약번호 6자리를 입력해 주세요.');const b=bookings.find(x=>x.pnr===p&&(!n||x.pax.some(q=>q.last===n)));if(!b)return toast('일치하는 예약이 없습니다. 예약번호와 영문 성을 확인해 주세요.');go(k==='manage'?`#/manage/${b.pnr}`:`#/checkin/${b.pnr}`)}
function pickAP(title,other){
  const g={};Object.keys(AP).forEach(c=>(g[AP[c].rg]=g[AP[c].rg]||[]).push(c));
  const it=c=>{const dis=c===other||(other&&!routeExists(c,other)&&!routeExists(other,c));return `<button class="ap" data-v="${c}" ${dis?'disabled':''}><b>${c}</b><span><span style="font-weight:700">${AP[c].c}</span><small>${AP[c].n}</small></span>${AP[c].us?'<span class="tag">카운터 발권</span>':''}</button>`};
  const p=sheet(title+' 선택',`<label class="search-in">${I('search','sm')}<input id="apq" placeholder="도시 또는 공항 코드" autocomplete="off"></label><div class="aps" id="apl">${Object.entries(g).map(([r,cs])=>`<div class="apg">${r}</div>${cs.map(it).join('')}`).join('')}<div class="apg">취항 예정</div>${SOON.map(([c,n])=>`<button class="ap" disabled><b>${c}</b><span>${n}</span><span class="tag">예정</span></button>`).join('')}</div>`);
  setTimeout(()=>{const q=$('#apq');q.oninput=()=>{const v=q.value.trim().toUpperCase();$$('#apl .ap').forEach(b=>b.style.display=!v||b.textContent.toUpperCase().includes(v)?'':'none')};if(matchMedia('(min-width:861px)').matches)q.focus()},40);
  return p;
}
function calHTML(a,b,minD,st,en){
  const base=pd(TODAY);let out='';
  for(let k=0;k<11;k++){const m=new Date(base.getFullYear(),base.getMonth()+k,1),y=m.getFullYear(),mo=m.getMonth(),days=new Date(y,mo+1,0).getDate();const pr={};
    for(let d=1;d<=days;d++){const ds=`${y}-${pad(mo+1)}-${pad(d)}`;const f=flightsOn(a,b,ds);if(f.length&&ds>=minD)pr[ds]=Math.min(...f.map(x=>farePrice(x,ds,'LS')))}
    const lo=Math.min(...Object.values(pr));let cells='<span></span>'.repeat(m.getDay());
    for(let d=1;d<=days;d++){const ds=`${y}-${pad(mo+1)}-${pad(d)}`;const p=pr[ds];const wd=new Date(y,mo,d).getDay();cells+=`<button class="cd ${wd===0?'sun':''} ${p===lo?'low':''} ${ds===st?'st':''} ${ds===en?'en':''} ${st&&en&&ds>st&&ds<en?'in':''}" data-d="${ds}" ${p?'':'disabled'}>${d}<em>${p?man(p):''}</em></button>`}
    out+=`<div class="cal"><h5 class="en">${y}.${pad(mo+1)}</h5><div class="g">${[...DW].map(w=>`<span class="w">${w}</span>`).join('')}${cells}</div></div>`}
  return out;
}
async function pickDates(i){
  const rt=S.trip==='rt'&&i===0;let st=S.segs[i].d,en=rt?S.segs[1].d:null,ph=st&&!en&&rt?1:0;const s=S.segs[i];const fd=firstDate(s.f,s.t);
  const minD=i>0&&S.segs[i-1].d?S.segs[i-1].d:TODAY;
  const pr=sheet(rt?'가는 날 · 오는 날':'날짜 선택',`${fd>TODAY?`<div class="notice-box blue" style="margin-bottom:12px">${I('info','sm')}<span>이 노선은 ${fmtDL(fd)}부터 운항합니다.</span></div>`:''}<div id="cb"></div>`,`<div style="flex:1.4;display:flex;flex-direction:column;justify-content:center"><b id="cs" style="font-size:15px"></b><span class="tiny">라이트 세이버 편도 최저가 · 세금 별도</span></div><button class="btn dark" id="cok">선택 완료</button>`);
  const draw=()=>{const ret=rt&&ph===1;$('#cb').innerHTML=ret?calHTML(s.t,s.f,st,st,en):calHTML(s.f,s.t,minD,st,en);
    $('#cs').textContent=rt?`${st?fmtD(st):'가는 날'} ~ ${en?fmtD(en):'오는 날'}`:(st?fmtDL(st):'날짜를 선택해 주세요');
    $$('#cb .cd').forEach(b=>b.onclick=()=>{const d=b.dataset.d;if(rt){if(ph===0){st=d;en=null;ph=1}else if(d<st){st=d}else{en=d;ph=0}}else st=d;const sc=$('.sh-b').scrollTop;draw();$('.sh-b').scrollTop=sc})};
  setTimeout(()=>{draw();const t=st?$(`#cb [data-d="${st}"]`):$('#cb .cd:not([disabled])');t&&($('.sh-b').scrollTop=t.closest('.cal').offsetTop-60);$('#cok').onclick=()=>{if(!st)return toast('가는 날을 선택해 주세요.');if(rt&&!en)return toast('오는 날을 선택해 주세요.');closeSheet('ok')}},30);
  if(await pr==='ok'){s.d=st;if(rt)S.segs[1].d=en;for(let k=i+1;k<S.segs.length;k++)if(S.segs[k].d&&S.segs[k].d<st)S.segs[k].d=null;saveS()}
}
async function pickPax(){
  const p={...S.pax};const r=(k,t,s)=>`<div class="prow"><div><b>${t}</b><small>${s}</small></div><div class="stepper"><button data-pm="${k}" data-d="-1" aria-label="${t} 줄이기"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><rect x="4" y="3" width="2.4" height="10" rx=".6" fill="currentColor"/><rect x="9.6" y="3" width="2.4" height="10" rx=".6" fill="currentColor"/></svg></button><span id="pc_${k}" class="num">${p[k]}</span><button data-pm="${k}" data-d="1" aria-label="${t} 늘리기">${I('plus','sm')}</button></div></div>`;
  const pr=sheet('탑승객',r('a','성인','만 12세 이상')+r('c','소아','만 2세~12세 미만 · 성인 운임의 75%')+r('i','유아','만 2세 미만 · 좌석 없음 · 성인 1명당 1명')+`<p class="tiny" style="margin-top:12px">유아를 제외하고 한 번에 9명까지 예약할 수 있습니다. 10명 이상은 <a href="#/support/group" onclick="closeSheet()" style="text-decoration:underline">단체 예약 문의</a>를 이용해 주십시오.</p>`,`<button class="btn dark" data-v="ok">확인</button>`);
  setTimeout(()=>{const u=()=>{['a','c','i'].forEach(k=>$('#pc_'+k).textContent=p[k]);$$('[data-pm]').forEach(b=>{const k=b.dataset.pm,d=+b.dataset.d,n=p[k]+d;b.disabled=n<(k==='a'?1:0)||(k!=='i'&&d>0&&p.a+p.c>=9)||(k==='i'&&n>p.a)})};$$('[data-pm]').forEach(b=>b.onclick=()=>{p[b.dataset.pm]+=+b.dataset.d;if(p.i>p.a)p.i=p.a;u()});u()},30);
  if(await pr==='ok'){S.pax=p;saveS()}
}
function startSearch(){
  TRIED=true;const er=validateSegs(S.segs,S.trip,TODAY).filter(x=>x.sev==='e');
  if(er.length){const c=$('#bwc');c.innerHTML=widget();bindWidget();const f=$('#bwc .err')||$('#bwc .ferr.e');f&&(f.scrollIntoView({behavior:'smooth',block:'center'}),f.focus&&f.focus({preventScroll:true}));return}
  TRIED=false;
  const rec=store.get('recent',[]).filter(r=>JSON.stringify(r.segs)!==JSON.stringify(S.segs));rec.unshift(JSON.parse(JSON.stringify({trip:S.trip,segs:S.segs,pax:S.pax,cab:S.cab,promo:S.promo})));store.set('recent',rec.slice(0,5));
  D={segs:S.segs.map(s=>({f:s.f,t:s.t,date:s.d,sel:null})),pax:{...S.pax},cab:S.cab,promo:PROMOS[S.promo]?S.promo:'',P:[],contact:{},seats:{},bags:{},meals:{},prio:false,ins:false,wifi:false,coupon:null};
  if(user&&user.phone)D.contact={email:user.email,phone:user.phone};
  saveD();go('#/book/flights/0');
}
function presetRoute(f,t){S.trip='rt';S.segs=[{f,t,d:null},{f:t,t:f,d:null}];WT='book';saveS();if(!location.hash||location.hash==='#/'){const c=$('#bwc');c.innerHTML=widget();bindWidget();c.scrollIntoView({behavior:'smooth',block:'center'});setTimeout(()=>pickDates(0).then(()=>{c.innerHTML=widget();bindWidget()}),400)}else{go('#/');setTimeout(()=>presetRoute(f,t),350)}}
function bindHome(){
  bindWidget();const sl=$('#slides');if(!sl)return;const n=SLIDES.length,hero=$('#hero');
  const show=i=>{heroI=(i+n)%n;sl.style.transform=`translateX(-${heroI*100}%)`;$$('.slide',sl).forEach((s,k)=>s.classList.toggle('on',k===heroI));$('#hcnt').textContent=`${heroI+1} / ${n}`;const b=$('#hbar');b.classList.remove('run');void b.offsetWidth;b.classList.add('run');arm()};
  const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;if(RM)hero.classList.add('paused');hero.onmouseenter=()=>{hero.classList.add('hov');clearTimeout(heroT)};hero.onmouseleave=()=>{hero.classList.remove('hov');arm()};
  const arm=()=>{clearTimeout(heroT);if(!hero.classList.contains('paused')&&!hero.classList.contains('hov'))heroT=setTimeout(()=>{if(document.body.contains(hero))show(heroI+1)},6000)};
  $('#hnext').onclick=()=>show(heroI+1);$('#hprev').onclick=()=>show(heroI-1);
  $('#hpause').onclick=()=>{hero.classList.toggle('paused');const p=hero.classList.contains('paused');$('#hpause').innerHTML=p?'<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M5 3.2v9.6c0 .5.5.8.9.5l7.2-4.8c.4-.2.4-.8 0-1L5.9 2.7c-.4-.3-.9 0-.9.5z" fill="currentColor"/></svg>':'<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><rect x="4" y="3" width="2.4" height="10" rx=".6" fill="currentColor"/><rect x="9.6" y="3" width="2.4" height="10" rx=".6" fill="currentColor"/></svg>';$('#hpause').setAttribute('aria-label',p?'재생':'일시정지');$('#hpause').setAttribute('aria-label',p?'재생':'일시정지');arm()};
  let x0=null,dx=0;sl.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;dx=0;clearTimeout(heroT);sl.style.transition='none'},{passive:true});
  sl.addEventListener('touchmove',e=>{if(x0==null)return;dx=e.touches[0].clientX-x0;sl.style.transform=`translateX(calc(-${heroI*100}% + ${dx}px))`},{passive:true});
  sl.addEventListener('touchend',()=>{sl.style.transition='';show(Math.abs(dx)>50?heroI+(dx<0?1:-1):heroI);x0=null});
  show(0);
  $$('.slide .tx',sl).forEach(t=>t.onclick=e=>{if(innerWidth<=860&&!e.target.closest('button')){const b=t.querySelector('[data-go]');b&&b.click()}});
  $$('[data-go]').forEach(b=>b.onclick=()=>{const v=b.dataset.go;if(v[0]==='#')go(v);else{const[f,t]=v.split('|');presetRoute(f,t)}});
  $('#chatB')&&($('#chatB').onclick=openChat);
  $$('[data-pre]').forEach(a=>a.onclick=e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();presetRoute('DSN',a.dataset.pre)});
  const tr=$('#mtrk');if(tr){const cards=$$('a',tr);let mi=0;const mshow=k=>{mi=(k+cards.length)%cards.length;tr.scrollTo({left:cards[mi].offsetLeft-tr.offsetLeft,behavior:'smooth'});$('#mcnt').textContent=`${mi+1} / ${cards.length}`};
    $('#mnext').onclick=()=>mshow(mi+1);$('#mprev').onclick=()=>mshow(mi-1);
    let mt=setInterval(()=>{if(!document.body.contains(tr))return clearInterval(mt);if(!tr.matches(':hover'))mshow(mi+1)},4000);
    tr.addEventListener('scroll',()=>{const k=Math.round(tr.scrollLeft/(cards[0].offsetWidth+16));if(k!==mi){mi=k;$('#mcnt').textContent=`${mi+1} / ${cards.length}`}},{passive:true})}
}
function openChat(){
  const qa={'수하물 규정':'도쿄·오사카 노선 라이트 세이버는 위탁 수하물이 없고, 중장거리는 모든 운임에 15kg 이상이 포함됩니다. 그릿 프리미엄은 32kg(미주 2개)입니다.','체크인':'온라인 체크인은 출발 24시간 전부터 1시간 전까지 할 수 있습니다. 미주 노선은 카운터에서 발권해야 합니다.','환불 수수료':'라이트 세이버는 운임 환불이 불가합니다. 라이트 클래식 80,000원, 라이트 플렉스 20,000원, 프리미엄 클래식 50,000원, 프리미엄 플렉스는 무료입니다.','프로모션 코드':'FIRSTGRIT(20%), USAEARLY(미주 프리미엄 10%), LONDON27(런던 7%), BKK5KG(방콕 수하물 5kg) 등을 쓸 수 있습니다. 코드는 예매 화면 아래에 입력하십시오.','NFC 탑승권':'NFC는 도산국제공항 출발편 탑승구와 도산공항 면세점 결제 때만 쓸 수 있습니다.'};
  sheet('그릿 챗봇',`<div id="cl" style="display:flex;flex-direction:column;gap:8px;min-height:240px"><div class="card" style="padding:12px 16px;align-self:flex-start;max-width:85%;background:var(--bg);border:0">안녕하세요, 그릿에어입니다. 무엇을 도와드릴까요?</div></div><div class="recent" style="margin-top:16px">${Object.keys(qa).map(k=>`<button data-q="${k}">${k}</button>`).join('')}<button data-q="상담원 연결">상담원 연결</button></div>`);
  setTimeout(()=>$$('[data-q]').forEach(b=>b.onclick=()=>{const l=$('#cl');l.insertAdjacentHTML('beforeend',`<div style="align-self:flex-end;background:var(--ink);color:#fff;padding:10px 14px;border-radius:12px;max-width:80%;font-size:14px">${b.dataset.q}</div>`);setTimeout(()=>{l.insertAdjacentHTML('beforeend',`<div class="card" style="padding:12px 16px;align-self:flex-start;max-width:85%;background:var(--bg);border:0;font-size:14px">${qa[b.dataset.q]||'대화 내용을 상담원에게 그대로 연결해 드립니다. 평균 대기 시간은 2분입니다.'}</div>`);l.parentNode.scrollTop=1e5},400)}),40);
}
