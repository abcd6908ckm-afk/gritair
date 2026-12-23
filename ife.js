/* GRIT AIR — seatback in-flight entertainment system (#/ife) */
let ifeT=null,ifeS=null;
const IFE_L={ko:{home:'홈',watch:'디즈니+',music:'음악',games:'게임',map:'운항 지도',meal:'기내식',wifi:'와이파이',info:'기내 안내',call:'승무원 호출',calling:'호출 중',light:'독서등',screen:'화면 끄기',lang:'English',
  cont:'이어 보기',pick:'이번 비행 추천',all:'전체',play:'재생',resume:'이어서 재생',ep:'에피소드',audio:'음성',sub:'자막',off:'끄기',back:'뒤로',
  alt:'고도',spd:'대지 속도',temp:'바깥 기온',dist:'남은 거리',left:'남은 시간',eta:'도착 예정',orig:'출발지 현재',dest:'도착지 현재',
  belt:'좌석벨트 착용',beltOff:'좌석벨트 표시 꺼짐',lav:'화장실',occ:'사용 중',free:'비어 있음',fwd:'앞쪽',aft:'뒤쪽',
  pa:'기내 방송 중입니다',paS:'방송이 끝나면 다시 재생됩니다.',tap:'화면을 눌러 켜기',seat:'좌석',flight:'편명'},
 en:{home:'Home',watch:'Disney+',music:'Music',games:'Games',map:'Flight Map',meal:'Dining',wifi:'Wi-Fi',info:'On Board',call:'Call Crew',calling:'Calling',light:'Reading Light',screen:'Screen Off',lang:'한국어',
  cont:'Continue Watching',pick:'Picks for This Flight',all:'All',play:'Play',resume:'Resume',ep:'Episodes',audio:'Audio',sub:'Subtitles',off:'Off',back:'Back',
  alt:'Altitude',spd:'Ground Speed',temp:'Outside Temp',dist:'Distance to Go',left:'Time to Go',eta:'Arrival',orig:'Time at Origin',dest:'Time at Destination',
  belt:'Fasten Seatbelt',beltOff:'Seatbelt Sign Off',lav:'Lavatory',occ:'Occupied',free:'Vacant',fwd:'Forward',aft:'Aft',
  pa:'Cabin Announcement',paS:'Playback resumes after the announcement.',tap:'Tap to wake the screen',seat:'Seat',flight:'Flight'}};
const IFE_CAT={마블:'Marvel',스타워즈:'Star Wars',디즈니:'Disney',픽사:'Pixar','내셔널 지오그래픽':'National Geographic',기타:'More'};
const IFE_MUSIC=[['재즈 라운지','Jazz Lounge','피아노 트리오와 보컬 재즈',62],['K-인디','K-Indie','국내 인디 밴드와 싱어송라이터',58],['클래식 셀렉션','Classical Selection','바로크부터 낭만주의까지 관현악',74],['시티 팝','City Pop','1980년대 일본·한국 시티 팝',55],['로파이 비트','Lo-fi Beats','작업과 독서를 위한 로파이',90],['수면 사운드','Sleep Sounds','기내 소음을 덮는 브라운 노이즈',480],['어린이 동요','Kids Songs','한국어·영어 동요 모음',40],['그릿에어 기내 음악','GRIT AIR Cabin Mix','탑승과 하기 때 흐르는 기내 음악',35]];
const ifeHm=m=>ifeS.lang==='ko'?`${Math.floor(m/60)}시간 ${pad(m%60)}분`:`${Math.floor(m/60)}h ${pad(m%60)}m`;
const ifeT_=k=>IFE_L[ifeS.lang][k];
const ifeBi=(ko,en)=>ifeS.lang==='ko'?ko:en;

function ifeInit(q){
  const sp=new URLSearchParams(q||'');const no=(sp.get('f')||store.get('ife_f','GT101')).toUpperCase();const f=fno(no)||fno('GT101');
  const seat=(sp.get('s')||store.get('ife_s','26A')).toUpperCase();store.set('ife_f',f.no);store.set('ife_s',seat);
  const p0=sp.get('p')!=null?Math.min(.98,Math.max(.02,+sp.get('p'))):.36;
  ifeS={f,seat,P:parseInt(seat)<10,lang:store.get('ife_lang','ko'),tab:'home',p:p0,t0:Date.now(),x:1,call:false,light:false,belt:false,lavF:false,lavA:true,
    cat:'전체',play:null,pa:false,dark:false,prog:store.get('ife_prog',{}),mus:null,order:store.get('ife_order_'+f.no+seat,null)};
}
function ifeP(){return Math.min(.995,ifeS.p+(Date.now()-ifeS.t0)/60000*ifeS.x/ifeS.f.m)}
function ifeClock(off){const d=new Date();const utc=d.getTime()+d.getTimezoneOffset()*6e4;const t=new Date(utc+off*36e5);return `${pad(t.getHours())}:${pad(t.getMinutes())}`}
function ifeNums(){
  const f=ifeS.f,p=ifeP(),O=GEO[f.f],Z=GEO[f.t];const km=Math.round(d3g().geoDistance(O,Z)*6371);const left=Math.max(0,Math.round(f.m*(1-p)));
  const climb=Math.min(1,p/.09),desc=Math.min(1,(1-p)/.11),k=Math.min(climb,desc);
  const alt=Math.round(11278*Math.min(1,k*1.05)/10)*10,spd=Math.round(260+(f.m>400?660:640)*Math.min(1,k*1.15)),tmp=Math.round(15-56*Math.min(1,k*1.05));
  const lt=ifeClock(AP[f.t].tz),ot=ifeClock(AP[f.f].tz);
  return {p,km,dkm:Math.round(km*(1-p)),left,alt,spd,tmp,lt,ot};
}
const d3g=()=>window.d3||{geoDistance:(a,b)=>{const r=Math.PI/180,[l1,p1]=a.map(x=>x*r),[l2,p2]=b.map(x=>x*r);return Math.acos(Math.min(1,Math.sin(p1)*Math.sin(p2)+Math.cos(p1)*Math.cos(p2)*Math.cos(l2-l1)))}};

function vIfe(q){
  ifeInit(q);document.body.classList.add('fids-on');
  return `<div class="ife ${ifeS.P?'P':''}" id="ife" lang="${ifeS.lang}"><div class="ife-scr">
   <header class="ife-top" id="ifeTop"></header>
   <nav class="ife-rail" id="ifeRail"></nav>
   <main class="ife-main" id="ifeMain"></main>
   <div class="ife-ov" id="ifeOv" hidden></div>
  </div>
  <details class="ife-demo"><summary>${I('settings','sm')} 시연 설정</summary><div>
   <label>편명 <select id="dF">${FL.map(f=>`<option ${f.no===ifeS.f.no?'selected':''}>${f.no}</option>`).join('')}</select></label>
   <label>좌석 <input id="dS" value="${ifeS.seat}" maxlength="3"></label>
   <label>비행 진행률 <input id="dP" type="range" min="2" max="98" value="${Math.round(ifeS.p*100)}"></label>
   <label>시간 배속 <select id="dX">${[1,10,60].map(x=>`<option value="${x}">${x}배</option>`).join('')}</select></label>
   <div class="b"><button id="dBelt">좌석벨트 표시</button><button id="dPA">기내 방송</button><button id="dLav">화장실 상태</button></div>
   <p>좌석 1~9열은 그릿 프리미엄, 21열부터 그릿 라이트 화면으로 바뀝니다.</p></div></details></div>`;
}
function bIfe(q){
  const draw=()=>{ifeTop();ifeRail();ifeTab()};draw();
  clearInterval(ifeT);ifeT=setInterval(()=>{if(!$('#ife'))return clearInterval(ifeT);ifeTop();if(ifeS.tab==='map'||ifeS.tab==='home')ifeLive();if(ifeS.play&&!ifeS.pa&&!ifeS.play.pause)ifeTick()},1000);
  $('#ife').addEventListener('click',e=>{if(ifeS.dark){ifeS.dark=false;$('#ife').classList.remove('dark');e.stopPropagation()}},true);
  $('#dF').onchange=e=>{store.set('ife_f',e.target.value);go(`#/ife?f=${e.target.value}&s=${ifeS.seat}`);route()};
  $('#dS').onchange=e=>{const v=e.target.value.toUpperCase().trim();if(!/^\d{1,2}[A-H]$/.test(v))return toast('좌석 번호 형식은 26A처럼 입력합니다.');go(`#/ife?f=${ifeS.f.no}&s=${v}`);route()};
  $('#dP').oninput=e=>{ifeS.p=+e.target.value/100;ifeS.t0=Date.now();ifeLive();ifeTop()};
  $('#dX').onchange=e=>{ifeS.p=ifeP();ifeS.t0=Date.now();ifeS.x=+e.target.value};
  $('#dBelt').onclick=()=>{ifeS.belt=!ifeS.belt;ifeTop();if(ifeS.belt)ifeBanner('seatbelt-sign',ifeBi('좌석벨트 표시등이 켜졌습니다','Seatbelt sign is on'),ifeBi('자리에 앉아 좌석벨트를 매 주십시오. 화장실 이용을 잠시 멈춰 주십시오.','Please return to your seat and fasten your seatbelt.'))};
  $('#dPA').onclick=()=>ifePA();
  $('#dLav').onclick=()=>{ifeS.lavF=!ifeS.lavF;ifeS.lavA=!ifeS.lavA;ifeTop()};
}
function ifeTop(){
  const el=$('#ifeTop');if(!el)return;const f=ifeS.f,n=ifeNums();
  el.innerHTML=`<div class="i-l">${LOGO(22)}<span class="i-wm">GRIT AIR</span><span class="i-fn">${f.no}</span><span class="i-rt">${f.f} ${I('arrow-right','sm')} ${f.t}</span><span class="i-pg"><i style="width:${n.p*100}%"></i></span><span class="i-lf">${ifeT_('left')} ${ifeHm(n.left)}</span></div>
   <div class="i-r"><span class="i-st ${ifeS.belt?'on':''}" title="${ifeS.belt?ifeT_('belt'):ifeT_('beltOff')}">${I('seatbelt-sign','sm')}</span>
   <span class="i-st i-lav" title="${ifeT_('lav')}">${I('lavatory','sm')}<em class="${ifeS.lavF?'o':''}">${ifeBi('앞','F')}</em><em class="${ifeS.lavA?'o':''}">${ifeBi('뒤','A')}</em></span>
   <span class="i-clk num">${n.ot}</span>
   <button data-a="light" class="${ifeS.light?'on':''}" aria-pressed="${ifeS.light}" aria-label="${ifeT_('light')}">${I('reading-light','sm')}</button>
   <button data-a="call" class="i-call ${ifeS.call?'on':''}" aria-pressed="${ifeS.call}">${I('call-attendant','sm')}<span>${ifeS.call?ifeT_('calling'):ifeT_('call')}</span></button>
   <button data-a="lang" class="i-lg">${I('language','sm')}<span>${ifeT_('lang')}</span></button>
   <button data-a="dark" aria-label="${ifeT_('screen')}">${I('night-mode','sm')}</button></div>`;
  $$('[data-a]',el).forEach(b=>b.onclick=()=>{const a=b.dataset.a;
    if(a==='light'){ifeS.light=!ifeS.light;ifeTop()}
    if(a==='call'){ifeS.call=!ifeS.call;ifeTop();if(ifeS.call)ifeBanner('call-attendant',ifeBi('승무원을 호출했습니다','Crew has been called'),ifeBi(`좌석 ${ifeS.seat}으로 곧 찾아갑니다. 한 번 더 누르면 호출이 취소됩니다.`,`A crew member is on the way to seat ${ifeS.seat}. Tap again to cancel.`))}
    if(a==='lang'){ifeS.lang=ifeS.lang==='ko'?'en':'ko';store.set('ife_lang',ifeS.lang);$('#ife').lang=ifeS.lang;ifeTop();ifeRail();ifeTab();if(ifeS.play)ifePlayer()}
    if(a==='dark'){ifeS.dark=true;$('#ife').classList.add('dark')}});
}
function ifeRail(){
  const T=[['home','home'],['watch','movie'],['music','music'],['games','games'],['map','moving-map'],['meal','meal'],['wifi','wifi'],['info','info']];
  $('#ifeRail').innerHTML=T.map(([k,i])=>`<button data-t="${k}" class="${ifeS.tab===k?'on':''}" aria-current="${ifeS.tab===k}">${I(i,'lg')}<span>${ifeT_(k)}</span></button>`).join('')+`<div class="i-seat"><small>${ifeT_('seat')}</small><b class="num">${ifeS.seat}</b><small>${ifeS.P?'GRIT PREMIUM':'GRIT LITE'}</small></div>`;
  $$('#ifeRail [data-t]').forEach(b=>b.onclick=()=>{ifeS.tab=b.dataset.t;ifeRail();ifeTab()});
}
function ifeBanner(ic,t,s){const o=$('#ifeOv');o.hidden=false;o.className='ife-ov i-bn';o.innerHTML=`<div class="i-bx">${I(ic,'xl')}<b>${t}</b><p>${s}</p><button>${ifeBi('확인','OK')}</button></div>`;$('button',o).onclick=()=>{o.hidden=true};setTimeout(()=>{if(o.className.includes('i-bn'))o.hidden=true},6000)}
function ifePA(){ifeS.pa=true;const o=$('#ifeOv');o.hidden=false;o.className='ife-ov i-pa';o.innerHTML=`<div class="i-bx">${I('announcement','xl')}<b>${ifeT_('pa')}</b><p>${ifeT_('paS')}</p><span class="i-eq"><i></i><i></i><i></i><i></i><i></i></span></div>`;setTimeout(()=>{ifeS.pa=false;if(o.className.includes('i-pa'))o.hidden=true},7000)}

/* tabs */
function ifeTab(){const m=$('#ifeMain');m.scrollTop=0;m.innerHTML=({home:ifeHome,watch:ifeWatch,music:ifeMusic,games:ifeGames,map:ifeMap,meal:ifeMeal,wifi:ifeWifi,info:ifeInfo})[ifeS.tab]();
  ({home:()=>{ifeMapDraw('#hmMap',1);ifeLive();ifeBindTiles()},watch:ifeBindWatch,music:ifeBindMusic,games:ifeBindGames,map:()=>{ifeMapDraw('#bigMap',0);ifeLive()},meal:ifeBindMeal,wifi:ifeBindWifi,info:()=>{}})[ifeS.tab]()}
const ifePoster=(x,i)=>`<button class="i-ip" data-i="${i}" style="--c:${DCOL[x.c]}"><span class="i-c">${ifeS.lang==='ko'?x.c:IFE_CAT[x.c]}</span><b>${x.t}</b><em class="num">${x.y}</em>${ifeS.prog[i]?`<i class="i-bar"><i style="width:${Math.min(100,ifeS.prog[i]/ifeDur(i)*100)}%"></i></i>`:''}</button>`;
const ifeDur=i=>(38+(i*7)%22)*60;
function ifeHome(){
  const f=ifeS.f,cont=Object.keys(ifeS.prog).map(Number).filter(i=>DPLUS[i]&&ifeS.prog[i]<ifeDur(i)-30).slice(-6).reverse();
  const picks=[0,19,34,43,51,2,22,36].filter(i=>DPLUS[i]);
  return `<section class="i-ih"><div class="i-hero"><div class="i-tx"><small>${ifeBi('오늘 비행','Today’s flight')}</small><h1>${ifeBi(AP[f.f].c+' → '+AP[f.t].c,AP[f.f].e+' → '+AP[f.t].e)}</h1>
   <div class="i-kp"><div><small>${ifeT_('left')}</small><b class="num" data-k="left"></b></div><div><small>${ifeT_('eta')}</small><b class="num">${f.a}${f.o?'<sup>+1</sup>':''}</b></div><div><small>${ifeT_('dest')}</small><b class="num" data-k="lt"></b></div><div><small>${ifeT_('temp')}</small><b class="num" data-k="tmp"></b></div></div></div>
   <div class="i-mm" id="hmMap" data-t="map"></div></div>
   <div class="i-tiles">${[['watch','movie',ifeBi(`디즈니+ 시리즈 ${DPLUS.length}편`,`${DPLUS.length} Disney+ series`)],['meal','meal',ifeS.P?ifeBi('메뉴 A·B 선택','Choose menu A or B'):ifeBi('식물성 기내식','Plant-based meal')],['wifi','wifi',ifeBi('스타링크 · 무료','Starlink · Free')],['music','music',ifeBi(`채널 ${IFE_MUSIC.length}개`,`${IFE_MUSIC.length} channels`)]].map(([t,i,s])=>`<button data-go="${t}">${I(i,'lg')}<b>${ifeT_(t)}</b><small>${s}</small></button>`).join('')}</div>
   ${cont.length?`<h2>${ifeT_('cont')}</h2><div class="i-row">${cont.map(i=>ifePoster(DPLUS[i],i)).join('')}</div>`:''}
   <h2>${ifeT_('pick')}</h2><div class="i-row">${picks.map(i=>ifePoster(DPLUS[i],i)).join('')}</div></section>`;
}
function ifeBindTiles(){$$('#ifeMain [data-go]').forEach(b=>b.onclick=()=>{ifeS.tab=b.dataset.go;ifeRail();ifeTab()});$('#hmMap').onclick=()=>{ifeS.tab='map';ifeRail();ifeTab()};$$('#ifeMain .i-ip').forEach(b=>b.onclick=()=>ifeDetail(+b.dataset.i))}

function ifeWatch(){
  const cats=['전체',...Object.keys(DCOL)];
  return `<section class="iw"><div class="i-hd"><h1>${ifeT_('watch')}</h1><div class="i-chips">${cats.map(c=>`<button data-c="${c}" class="${ifeS.cat===c?'on':''}">${c==='전체'?ifeT_('all'):ifeS.lang==='ko'?c:IFE_CAT[c]}</button>`).join('')}</div></div>
   <div class="i-grid">${DPLUS.map((x,i)=>ifeS.cat==='전체'||x.c===ifeS.cat?ifePoster(x,i):'').join('')}</div>
   <p class="i-note">${ifeBi('노선과 운항 월에 따라 일부 작품이 바뀝니다. 헤드폰은 좌석 아래 3.5mm 단자에 연결합니다.','Titles vary by route and month. Plug headphones into the 3.5 mm jack below the screen.')}</p></section>`;
}
function ifeBindWatch(){$$('#ifeMain [data-c]').forEach(b=>b.onclick=()=>{ifeS.cat=b.dataset.c;ifeTab()});$$('#ifeMain .i-ip').forEach(b=>b.onclick=()=>ifeDetail(+b.dataset.i))}
function ifeDetail(i){
  const x=DPLUS[i],o=$('#ifeOv'),n=8,pg=ifeS.prog[i]||0;o.hidden=false;o.className='ife-ov i-dt';
  o.innerHTML=`<div class="i-sh" style="--c:${DCOL[x.c]}"><button class="i-x" aria-label="${ifeT_('back')}">${I('close')}</button><div class="i-art"><span>${ifeS.lang==='ko'?x.c:IFE_CAT[x.c]}</span><b>${x.t}</b></div>
   <div class="i-bd"><h2>${x.t}</h2><p class="i-meta num">${x.y} · ${ifeBi('시즌 1','Season 1')} · ${ifeBi(`${n}개 에피소드`,`${n} episodes`)}</p>
   <p class="i-meta">${ifeT_('audio')} ${ifeBi('영어 · 한국어','English · Korean')} &nbsp;·&nbsp; ${ifeT_('sub')} ${ifeBi('한국어 · 영어 · 일본어','Korean · English · Japanese')}</p>
   <button class="i-pl">${I('arrow-right','sm')} ${pg?ifeT_('resume'):ifeT_('play')}</button>
   <h3>${ifeT_('ep')}</h3><ol class="i-eps">${Array.from({length:n},(_,k)=>`<li><button data-e="${k}"><span class="num">${k+1}</span>${ifeBi('에피소드','Episode')} ${k+1}<em class="num">${Math.round(ifeDur(i)/60)+((k*3)%9)}${ifeBi('분',' min')}</em></button></li>`).join('')}</ol></div></div>`;
  $('.i-x',o).onclick=()=>{o.hidden=true};$('.i-pl',o).onclick=()=>ifePlay(i,0);$$('[data-e]',o).forEach(b=>b.onclick=()=>ifePlay(i,+b.dataset.e))
}
function ifePlay(i,e){ifeS.play={i,e,t:ifeS.prog[i]||0,pause:false,sub:'ko',au:'en',ui:Date.now()};ifePlayer()}
function ifePlayer(){
  const P=ifeS.play;if(!P)return;const x=DPLUS[P.i],d=ifeDur(P.i),o=$('#ifeOv');o.hidden=false;o.className='ife-ov i-pv';
  const ft=s=>`${Math.floor(s/60)}:${pad(Math.floor(s%60))}`;
  o.innerHTML=`<div class="i-vp" style="--c:${DCOL[x.c]}"><div class="i-scr"><span class="i-lg">${ifeS.lang==='ko'?x.c:IFE_CAT[x.c]}</span><b>${x.t}</b><small>${ifeBi('에피소드','Episode')} ${P.e+1}</small>${P.sub!=='off'?`<p class="i-sb">${P.sub==='ko'?'[자막 · 한국어]':P.sub==='ja'?'[字幕 · 日本語]':'[Subtitles · English]'}</p>`:''}</div>
   <div class="i-ctl"><button data-v="close" aria-label="${ifeT_('back')}">${I('chevron-left')}</button><button data-v="rw" aria-label="-10s">−10</button><button data-v="pp" class="i-pp" aria-label="${P.pause?ifeT_('play'):'Pause'}">${P.pause?I('arrow-right'):'<svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><rect x="4" y="3" width="2.6" height="10" rx=".6" fill="currentColor"/><rect x="9.4" y="3" width="2.6" height="10" rx=".6" fill="currentColor"/></svg>'}</button><button data-v="ff" aria-label="+10s">+10</button>
   <span class="i-tm num" id="vpT">${ft(P.t)}</span><span class="i-sk" id="vpS"><i style="width:${P.t/d*100}%"></i></span><span class="i-tm num">${ft(d)}</span>
   <label>${ifeT_('sub')}<select id="vpSub">${[['ko','한국어'],['en','English'],['ja','日本語'],['off',ifeT_('off')]].map(([k,t])=>`<option value="${k}" ${P.sub===k?'selected':''}>${t}</option>`).join('')}</select></label>
   <label>${ifeT_('audio')}<select id="vpAu">${[['en','English'],['ko','한국어']].map(([k,t])=>`<option value="${k}" ${P.au===k?'selected':''}>${t}</option>`).join('')}</select></label></div></div>`;
  $$('[data-v]',o).forEach(b=>b.onclick=()=>{const v=b.dataset.v;if(v==='close'){ifeSave();ifeS.play=null;o.hidden=true;if(ifeS.tab!=='map')ifeTab();return}if(v==='pp')P.pause=!P.pause;if(v==='rw')P.t=Math.max(0,P.t-10);if(v==='ff')P.t=Math.min(d,P.t+10);ifePlayer()});
  $('#vpS').onclick=e=>{const r=e.currentTarget.getBoundingClientRect();P.t=Math.round((e.clientX-r.left)/r.width*d);ifePlayer()};
  $('#vpSub').onchange=e=>{P.sub=e.target.value;ifePlayer()};$('#vpAu').onchange=e=>{P.au=e.target.value};
}
function ifeTick(){const P=ifeS.play,d=ifeDur(P.i);P.t=Math.min(d,P.t+1);const t=$('#vpT');if(t){t.textContent=`${Math.floor(P.t/60)}:${pad(P.t%60)}`;$('#vpS i').style.width=P.t/d*100+'%'}if(P.t%10===0)ifeSave()}
function ifeSave(){const P=ifeS.play;if(!P)return;ifeS.prog[P.i]=P.t;store.set('ife_prog',ifeS.prog)}

function ifeMusic(){return `<section class="iw"><div class="i-hd"><h1>${ifeT_('music')}</h1></div><div class="i-mus">${IFE_MUSIC.map(([k,e,d,mn],i)=>`<button data-m="${i}" class="${ifeS.mus===i?'on':''}"><span class="i-art" style="--h:${i*41%360}">${I('music','lg')}</span><b>${ifeBi(k,e)}</b><small>${ifeS.lang==='ko'?d:''}${ifeS.lang==='ko'?' · ':''}<span class="num">${mn}</span>${ifeBi('분',' min')}</small>${ifeS.mus===i?`<span class="i-eq"><i></i><i></i><i></i><i></i></span>`:''}</button>`).join('')}</div>
  <p class="i-note">${ifeBi('채널을 누르면 재생되고, 한 번 더 누르면 멈춥니다. 영상 재생과 동시에 들을 수 없습니다.','Tap a channel to play, tap again to stop.')}</p></section>`}
function ifeBindMusic(){$$('#ifeMain [data-m]').forEach(b=>b.onclick=()=>{const i=+b.dataset.m;ifeS.mus=ifeS.mus===i?null:i;ifeTab()})}

function ifeGames(){return `<section class="iw"><div class="i-hd"><h1>${ifeT_('games')}</h1></div><div class="i-gms"><div class="i-gm"><h3>${ifeBi('공항 코드 맞히기','Airport Code Quiz')}</h3><div id="gq"></div></div><div class="i-gm"><h3>${ifeBi('숫자 퍼즐','Sliding Puzzle')}</h3><div id="g15"></div></div></div></section>`}
function ifeBindGames(){
  let sc=0,n=0;const codes=Object.keys(AP);
  const q=()=>{const a=codes[Math.floor(Math.random()*codes.length)];const opts=[a,...codes.filter(c=>c!==a).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
    $('#gq').innerHTML=`<p class="i-qq">${ifeBi(AP[a].n,AP[a].e)}</p><div class="i-qo">${opts.map(c=>`<button data-q="${c}" class="num">${c}</button>`).join('')}</div><p class="i-qs num">${sc} / ${n}</p>`;
    $$('#gq [data-q]').forEach(b=>b.onclick=()=>{n++;const ok=b.dataset.q===a;if(ok)sc++;b.classList.add(ok?'ok':'no');if(!ok)$(`#gq [data-q="${a}"]`).classList.add('ok');setTimeout(q,700)})};q();
  let B=[...Array(15).keys()].map(x=>x+1).concat(0);const mv=i=>{const z=B.indexOf(0),r=Math.floor(i/4),c=i%4,zr=Math.floor(z/4),zc=z%4;if(Math.abs(r-zr)+Math.abs(c-zc)===1){[B[i],B[z]]=[B[z],B[i]];return true}return false};
  for(let k=0;k<200;k++){const z=B.indexOf(0),nb=[z-4,z+4,z%4?z-1:-1,z%4<3?z+1:-1].filter(x=>x>=0&&x<16);mv(nb[Math.floor(Math.random()*nb.length)])}
  let m=0;const d=()=>{const win=B.slice(0,15).every((v,i)=>v===i+1);$('#g15').innerHTML=`<div class="i-pz">${B.map((v,i)=>`<button data-z="${i}" class="num ${v?'':'e'}" ${v?'':'disabled'}>${v||''}</button>`).join('')}</div><p class="i-qs num">${win?ifeBi(`완성 · ${m}번 이동`,`Solved in ${m} moves`):ifeBi(`${m}번 이동`,`${m} moves`)}</p>`;$$('#g15 [data-z]').forEach(b=>b.onclick=()=>{if(mv(+b.dataset.z)){m++;d()}})};d();
}

function ifeMap(){const f=ifeS.f;return `<section class="i-imap"><div class="i-mp" id="bigMap"></div><aside><h2 class="num">${f.f} ${I('arrow-right','sm')} ${f.t}</h2><p>${ifeBi(AP[f.f].c+' → '+AP[f.t].c,AP[f.f].e+' → '+AP[f.t].e)}</p>
  <dl>${[['alt','altitude','alt'],['spd','speed','spd'],['temp','temperature','tmp'],['dist','distance','dkm'],['left','countdown','left'],['eta','arrival',''],['orig','time-zone','ot'],['dest','clock','lt']].map(([k,i,d])=>`<div><dt>${I(i,'sm')}${ifeT_(k)}</dt><dd class="num" ${d?`data-k="${d}"`:''}>${k==='eta'?f.a+(f.o?' +1':''):''}</dd></div>`).join('')}</dl>
  <p class="i-note">${ifeBi('표시 값은 항공기 항법 장치에서 받은 정보로, 실제와 조금 다를 수 있습니다.','Values come from the aircraft navigation system and may differ slightly.')}</p></aside></section>`}
let ifeMapS=null;
function ifeMapDraw(sel,mini){
  const el=$(sel);if(!el)return;geoReady().then(()=>atlas('land110.json')).then(land=>{
    const f=ifeS.f,O=GEO[f.f],Z=GEO[f.t],W=mini?560:1000,H=mini?300:620;
    const mid=d3.geoInterpolate(O,Z)(.5),pad=mini?[60,50]:[140,110];const pr=d3.geoNaturalEarth1().rotate([-mid[0],0]).fitExtent([[pad[0],pad[1]],[W-pad[0],H-pad[1]]],{type:'LineString',coordinates:[O,Z]});
    const path=d3.geoPath(pr);ifeMapS={pr,path,O,Z,el};
    el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${ifeT_('map')}"><rect width="${W}" height="${H}" class="i-sea"/><path class="i-gr" d="${path(d3.geoGraticule10())}"/><path class="i-ld" d="${path(land)}"/><path class="i-rt" d="${path({type:'LineString',coordinates:[O,Z]})}"/><path class="i-dn" id="${sel.slice(1)}Dn"/>
     ${[[f.f,O],[f.t,Z]].map(([c,g])=>{const [x,y]=pr(g);return `<g class="i-ap" transform="translate(${x},${y})"><circle r="5"/><text y="-12" text-anchor="middle">${ifeBi(AP[c].c,AP[c].e.split('/').pop())} <tspan>${c}</tspan></text></g>`}).join('')}
     <g class="i-pl" id="${sel.slice(1)}Pl"><path d="M0-13 2.2-4.5 13 1.5V4L2.2.8 1.6 8.6 5 11V13L0 11.6-5 13V11L-1.6 8.6-2.2.8-13 4V1.5L-2.2-4.5Z"/></g></svg>`;
    ifeLive();
  }).catch(()=>{el.innerHTML='<p class="i-note" style="padding:24px">지도를 불러오지 못했습니다.</p>'})
}
function ifeLive(){
  const n=ifeNums();$$('#ifeMain [data-k]').forEach(e=>{const k=e.dataset.k;e.textContent=k==='left'?ifeHm(n.left):k==='alt'?`${n.alt.toLocaleString()} m`:k==='spd'?`${n.spd} km/h`:k==='tmp'?`${n.tmp}°C`:k==='dkm'?`${n.dkm.toLocaleString()} km`:n[k]});
  if(!window.d3||!ifeMapS)return;const {pr,O,Z}=ifeMapS,ip=d3.geoInterpolate(O,Z);
  $$('#ifeMain .i-pl').forEach(g=>{const a=pr(ip(n.p)),b=pr(ip(Math.min(1,n.p+.01)));const ang=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI+90;g.setAttribute('transform',`translate(${a[0]},${a[1]}) rotate(${ang})`)});
  $$('#ifeMain .i-dn').forEach(p=>p.setAttribute('d',d3.geoPath(pr)({type:'LineString',coordinates:Array.from({length:41},(_,k)=>ip(n.p*k/40))})));
}

function ifeMeal(){
  const f=ifeS.f,fromDSN=f.f==='DSN',sh=rinfo(f).sh;
  if(ifeS.P)return `<section class="iw"><div class="i-hd"><h1>${ifeT_('meal')}</h1><p class="i-sub">${ifeBi('그릿 프리미엄 · 두 가지 메뉴 중 하나를 고르시면 승무원에게 바로 전달됩니다.','GRIT PREMIUM · Your choice goes straight to the crew.')}</p></div>
   <div class="i-ml">${[['A',ifeBi('한식 · 갈비찜 정식','Korean · Braised Short Ribs'),'img/meal_pr_a.jpg',ifeBi('밤과 대추를 넣어 졸인 갈비찜, 흑미밥, 미역국, 찬 세 가지, 유자 케이크','Braised short ribs with chestnut and jujube, black rice, seaweed soup, three sides, yuja cake'),ifeBi('레드 와인','Red wine')],['B',ifeBi('양식 · 허브 연어 스테이크','Western · Herb-crusted Salmon'),'img/meal_pr_b.jpg',ifeBi('허브 연어, 감자 퓌레, 아스파라거스, 레몬 뵈르 블랑, 다크 초콜릿 타르트','Herb salmon, potato purée, asparagus, lemon beurre blanc, dark chocolate tart'),ifeBi('화이트 와인','White wine')]].map(([k,n,img,d,w])=>`<figure class="${ifeS.order===k?'on':''}"><img src="${img}" alt=""><figcaption><span class="i-k">MENU ${k}</span><b>${n}</b><p>${d}</p><small>${w}</small><button data-o="${k}">${ifeS.order===k?ifeBi('선택함','Selected'):ifeBi('이 메뉴로 선택','Choose this menu')}</button></figcaption></figure>`).join('')}</div>
   ${ifeDrinks()}</section>`;
  return `<section class="iw"><div class="i-hd"><h1>${ifeT_('meal')}</h1><p class="i-sub">${sh?ifeBi('도쿄·오사카 노선은 사전 주문하신 분께 식사를 드립니다.','Meals on Tokyo and Osaka routes are served to pre-order guests.'):ifeBi('그릿 라이트 · 운임에 포함된 식물성 기내식입니다.','GRIT LITE · Plant-based meal included in your fare.')}</p></div>
   <div class="i-ml i-one"><figure><img src="img/${fromDSN?'meal_lite_dsn':'meal_lite_intl'}.jpg" alt=""><figcaption><span class="i-k">${fromDSN?ifeBi('도산 출발','From Dosan'):ifeBi('해외 출발','Inbound')}</span><b>${fromDSN?ifeBi('표고 연근 덮밥','Shiitake & Lotus Root Rice Bowl'):ifeBi('두부 곡물 볼','Tofu Grain Bowl')}</b><p>${fromDSN?ifeBi('간장에 조린 표고와 연근, 현미밥, 들기름 나물, 비건 김치','Soy-glazed shiitake and lotus root, brown rice, perilla-oil greens, vegan kimchi'):ifeBi('프리카·퀴노아, 미소 두부, 브로콜리니, 단호박, 타히니 드레싱','Freekeh and quinoa, miso tofu, broccolini, kabocha, tahini dressing')}</p><small>${ifeBi('로고 모양 버개스 용기 · 자작나무 커틀러리','Served in our logo-shaped bagasse box')}</small></figcaption></figure></div>
   ${ifeDrinks()}</section>`;
}
const ifeDrinks=()=>`<h2>${ifeBi('음료 요청','Drinks')}</h2><div class="i-dr">${[['water',ifeBi('생수','Water')],['drink',ifeBi('녹차','Green tea')],['drink',ifeBi('커피','Coffee')],['drink',ifeBi('오렌지 주스','Orange juice')]].map(([i,t])=>`<button data-dr="${t}">${I(i)}<span>${t}</span></button>`).join('')}</div><p class="i-note">${ifeBi('생수와 따뜻한 차는 비행 중 언제든 무료입니다.','Water and hot tea are free throughout the flight.')}</p>`;
function ifeBindMeal(){
  $$('#ifeMain [data-o]').forEach(b=>b.onclick=()=>{ifeS.order=b.dataset.o;store.set('ife_order_'+ifeS.f.no+ifeS.seat,ifeS.order);ifeTab();ifeBanner('meal',ifeBi(`메뉴 ${ifeS.order}를 선택했습니다`,`Menu ${ifeS.order} selected`),ifeBi('식사 서비스 때 승무원이 좌석으로 가져다 드립니다.','The crew will bring it to your seat at meal service.'))});
  $$('#ifeMain [data-dr]').forEach(b=>b.onclick=()=>ifeBanner('drink',ifeBi(`${b.dataset.dr} 요청을 보냈습니다`,`${b.dataset.dr} requested`),ifeBi(`좌석 ${ifeS.seat}으로 가져다 드립니다.`,`It will be brought to seat ${ifeS.seat}.`)))
}
function ifeWifi(){return `<section class="iw"><div class="i-hd"><h1>${ifeBi('스타링크 와이파이','Starlink Wi-Fi')}</h1><p class="i-sub">${ifeBi('전 노선 무료 · 영상 스트리밍까지 이용할 수 있습니다.','Free on every route, fast enough for streaming.')}</p></div>
  <div class="i-wf"><ol>${[[ifeBi('와이파이 켜기','Turn on Wi-Fi'),ifeBi('휴대폰 설정에서 GRIT-Starlink를 선택합니다.','Select GRIT-Starlink in your settings.')],[ifeBi('포털 열기','Open the portal'),ifeBi('자동으로 뜨지 않으면 wifi.gritair.com에 접속합니다.','If it does not open, go to wifi.gritair.com.')],[ifeBi('정보 입력','Sign in'),ifeBi(`영문 성과 좌석 번호(${ifeS.seat})를 입력합니다.`,`Enter your last name and seat (${ifeS.seat}).`)]].map(([t,d],i)=>`<li><span class="num">${i+1}</span><b>${t}</b><p>${d}</p></li>`).join('')}</ol><div class="i-qrb"><div id="wq"></div><small>${ifeBi('카메라로 찍으면 포털이 열립니다','Scan to open the portal')}</small></div></div>
  <p class="i-note">${ifeBi('음성·영상 통화는 다른 고객을 위해 막혀 있습니다. 이착륙 때는 연결이 잠시 끊길 수 있습니다.','Voice and video calls are blocked. Connection may pause during takeoff and landing.')}</p></section>`}
function ifeBindWifi(){try{const q=qrcode(0,'M');q.addData(`https://wifi.gritair.com/?s=${ifeS.seat}&f=${ifeS.f.no}`);q.make();$('#wq').innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){}}
function ifeInfo(){const f=ifeS.f,en=ENTRY.find(x=>x.cc===AP[f.t].cc);return `<section class="iw"><div class="i-hd"><h1>${ifeT_('info')}</h1></div><div class="i-inf">
  <div class="i-c"><h3>${I('life-vest','sm')}${ifeBi('안전 안내','Safety')}</h3><p>${ifeBi('구명조끼는 좌석 아래에 있습니다. 비상구는 앞쪽 1L·1R, 날개 위 2L·2R, 뒤쪽 3L·3R·4L·4R입니다. 좌석에 앉아 있는 동안에는 좌석벨트를 매 두십시오.','Your life vest is under your seat. Exits: forward 1L/1R, over-wing 2L/2R, aft 3L/3R/4L/4R. Keep your seatbelt fastened while seated.')}</p></div>
  <div class="i-c"><h3>${I('document','sm')}${ifeBi(`${AP[f.t].c} 입국`,`Arriving in ${AP[f.t].e}`)}</h3><p>${en?ifeS.lang==='ko'?en.t:ifeBi('','Korean passport holders: check entry requirements before arrival.'):ifeBi('대한민국 입국 시 세관 신고 대상 물품이 있으면 모바일 세관 신고를 이용하십시오.','If you have goods to declare, use the mobile customs declaration.')}</p></div>
  <div class="i-c"><h3>${I('baggage-claim','sm')}${ifeBi('도착 후','After landing')}</h3><p>${ifeBi(`${AP[f.t].n}에 도착합니다. 수하물 수취대 번호는 착륙 후 이 화면과 기내 방송으로 알려 드립니다.`,`Arriving at ${AP[f.t].e}. Your baggage belt will be shown here after landing.`)}</p></div>
  <div class="i-c"><h3>${I('inflight-shop','sm')}${ifeBi('기내 판매','Duty Free')}</h3><p>${ifeBi('기내 판매 사전 주문 서비스는 준비 중입니다. 상품은 승무원에게 직접 주문할 수 있습니다.','Pre-order is coming soon. You can order directly from the crew.')}</p></div></div></section>`}
