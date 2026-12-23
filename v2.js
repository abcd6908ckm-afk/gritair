/* GRIT AIR — booking flow, manage, check-in, pass */
const STEPS=['항공편','탑승객','부가서비스','좌석','결제'];
const redirectHome=()=>{setTimeout(()=>go('#/'),0);return '<div class="page"></div>'};
function fbar(step){
  const a=D.segs[0],z=D.segs[D.segs.length-1];const rt=D.segs.length===2&&a.f===z.t;
  return `<div class="fbar"><div class="wrap"><div><div class="rt">${a.f} ${I(rt?'round-trip':'arrow-right','sm')} ${rt?a.t:D.segs.map(s=>s.t).join(' · ')}</div><div class="m">${D.segs.map(s=>fmtD(s.date)).join(' – ')} · ${paxLabel(D.pax)}</div></div><div class="steps">${STEPS.map((s,i)=>`${i?'<span class="sep"></span>':''}<span class="${i===step?'on':i<step?'done':''}"><i>${i<step?'✓':i+1}</i>${s}</span>`).join('')}</div><a class="btn s line" href="#/">다시 검색</a></div></div>`;
}
const row=(t,v,neg)=>`<div class="row"><span>${t}</span><b class="num" style="${neg?'color:var(--or-2)':''}">${neg?'−':''}${won(Math.abs(v))}</b></div>`;
function summary(btn){
  const c=priceCalc(D);
  const lines=`${row('항공 운임',c.fare)}${row('유류할증료',c.fuel)}${row('세금·공항시설사용료',c.tax)}${c.anc?row('부가서비스',c.anc):''}${c.bundle?row('스마트 번들 15%',-c.bundle,1):''}${c.promo?row(PROMOS[D.promo].t,-c.promo,1):''}${c.coupon?row('쿠폰',-c.coupon,1):''}${c.card?row(({scard:'삼성카드',hcard:'현대카드'})[D.pm]+' 결제 할인',-c.card,1):''}${D.promo&&!c.promo&&D.segs.every(s=>s.sel)?`<p class="tiny">${D.promo}: ${c.promoWhy||'적용 조건에 맞지 않습니다.'}</p>`:''}`;
  const side=`<aside class="side"><div class="card sum"><h4>예약 요약</h4>${D.segs.map((s,i)=>`<div class="sg"><span class="tiny">${i+1}구간 · ${fmtD(s.date)}</span><div style="display:flex;justify-content:space-between;margin-top:2px"><b>${s.f} → ${s.t}</b>${s.sel?`<span class="tag">${s.sel.no}</span>`:''}</div>${s.sel?`<span class="muted">${s.sel.d} – ${s.sel.a} · ${fareOf(s.sel.k).nm}</span>`:'<span class="muted">항공편을 선택해 주세요</span>'}</div>`).join('')}<div style="padding-top:8px">${lines}</div><div class="tot"><span style="font-weight:700">총 결제 금액</span><b id="tot">${money(c.total)}</b></div>${cur!=='KRW'?`<p class="tiny" style="text-align:right">결제는 원화(${won(c.total)})로 진행됩니다.</p>`:''}${btn?`<button class="btn pri l w" style="margin-top:20px" id="nx1">${btn}</button>`:''}</div></aside>`;
  const mb=btn?`<div class="mbar"><button class="tt" id="mbt"><small>총 결제 금액 ${I('chevron-up','sm')}</small><b>${money(c.total)}</b></button><button class="btn pri" id="nx2">${btn}</button></div>`:'';
  return {side,mb,lines,c};
}
const flashTot=()=>{['#tot','#mbt b'].forEach(q=>{const e=$(q);if(e){e.classList.remove('flash');void e.offsetWidth;e.classList.add('flash')}})};
function bindSum(next){$('#nx1')&&($('#nx1').onclick=next);$('#nx2')&&($('#nx2').onclick=next);$('#mbt')&&($('#mbt').onclick=()=>{const {lines,c}=summary();sheet('요금 상세',lines+`<div class="row" style="border-top:1px solid var(--ink);margin-top:8px;padding-top:16px"><span style="font-weight:700">총 결제 금액</span><b style="font:800 22px AeroK,SUIT">${won(c.total)}</b></div>`,'','sm')})}

/* flights */
function vFlights(si){
  si=+si;if(!D||!D.segs[si])return redirectHome();const s=D.segs[si];
  const strip=[-3,-2,-1,0,1,2,3].map(k=>addD(s.date,k)).map(d=>{const fs=flightsOn(s.f,s.t,d);const ok=fs.length&&d>=TODAY&&(!si||d>=D.segs[si-1].date)&&(si===D.segs.length-1||d<=D.segs[si+1].date);return {d,ok,p:ok?Math.min(...fs.map(f=>farePrice(f,d,'LS'))):0}});
  const lo=Math.min(...strip.filter(x=>x.ok).map(x=>x.p));const {side}=summary();
  return `<div class="page fl-page">${fbar(0)}<div class="wrap bk"><div>
  <h2 class="pt">${si===0?'가는 편':si===D.segs.length-1&&D.segs.length===2?'오는 편':(si+1)+'구간'} · ${AP[s.f].c} → ${AP[s.t].c}</h2><p class="pt-s">${fmtDL(s.date)} · 모든 시각은 현지 시각 기준입니다.</p>
  <div class="ds" id="ds">${strip.map(x=>`<button data-d="${x.d}" class="${x.d===s.date?'on':''} ${x.ok&&x.p===lo?'low':''}" ${x.ok?'':'disabled'}><small>${DW[pd(x.d).getDay()]}요일</small><b>${pd(x.d).getMonth()+1}.${pd(x.d).getDate()}</b><em>${x.ok?man(x.p):'–'}</em></button>`).join('')}</div>
  <div class="fl-tools"><div class="chips" id="cabF">${Object.entries({all:'전체',L:'그릿 라이트',P:'그릿 프리미엄'}).map(([k,t])=>`<button data-c="${k}" class="${D.cab===k?'on':''}">${t}</button>`).join('')}</div><div style="display:flex;gap:8px"><button class="btn s line" id="alertB">${I('notification','sm')} 가격 알림</button><button class="btn s line" id="cmpB">운임 비교표</button></div></div>
  <div id="fls" aria-busy="true"><p class="ld" role="status">${D.segs.length>2?`${si+1}/${D.segs.length}구간 · `:''}${s.f} → ${s.t} 항공편과 운임을 확인하고 있습니다.</p>${[1,2,3].map(()=>`<div class="card fl sk-c"><div class="fl-h"><div class="tl"><div class="sk" style="height:28px;width:72px"></div><div class="sk" style="height:2px;width:100%"></div><div class="sk" style="height:28px;width:72px;margin-left:auto"></div></div><div class="sk" style="height:28px;width:110px;margin-left:auto"></div></div><div class="fl-meta"><span class="sk" style="height:22px;width:64px"></span><span class="sk" style="height:22px;width:120px"></span></div></div>`).join('')}</div>
  </div>${side}</div></div>`;
}
function bFlights(si){
  si=+si;if(!D)return;const s=D.segs[si];
  $$('#ds button').forEach(b=>b.onclick=()=>{s.date=b.dataset.d;s.sel=null;saveD();route()});
  $('#ds .on')&&$('#ds .on').scrollIntoView({inline:'center',block:'nearest'});
  $$('#cabF button').forEach(b=>b.onclick=()=>{D.cab=b.dataset.c;$$('#cabF button').forEach(x=>x.classList.toggle('on',x===b));draw()});
  $('#alertB').onclick=()=>{const al=store.get('alerts',[]);const k=`${s.f}-${s.t}-${s.date}`;if(!al.some(a=>a.k===k)){al.push({k,f:s.f,t:s.t,d:s.date,p:Math.min(...flightsOn(s.f,s.t,s.date).map(f=>farePrice(f,s.date,'LS')))});store.set('alerts',al)}toast('가격이 내려가면 알림으로 알려 드립니다. MY > 가격 알림에서 관리할 수 있습니다.')};
  $('#cmpB').onclick=()=>{const f=flightsOn(s.f,s.t,s.date)[0]||FL.find(x=>x.f===s.f&&x.t===s.t);const r=fareRules('LS',f).map(x=>x.l);sheet('운임 비교',`<div class="scroll"><table class="tbl"><thead><tr><th></th>${FARES.map(x=>`<th>${x.nm}</th>`).join('')}</tr></thead><tbody>${r.map((l,i)=>`<tr><td><b>${l}</b></td>${FARES.map(x=>`<td style="white-space:normal;min-width:120px">${fareRules(x.k,f)[i].t}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="notice-box" style="margin-top:16px">${I('info','sm')}<span>중장거리 노선(방콕·미주·런던)은 모든 운임에 위탁 수하물 15kg 이상과 식사 1회가 포함됩니다.</span></div>`,'','wide')};
  const draw=()=>{
    const fs=flightsOn(s.f,s.t,s.date);const box=$('#fls');
    box.removeAttribute('aria-busy');
    if(!fs.length){const lo=si?D.segs[si-1].date:TODAY,hi=si<D.segs.length-1?D.segs[si+1].date:'9999';const near=[];for(let k=1;k<=21&&near.length<4;k++)for(const d of [addD(s.date,-k),addD(s.date,k)])if(d>=lo&&d<=hi&&d>=TODAY&&flightsOn(s.f,s.t,d).length&&!near.includes(d))near.push(d);near.sort();const fd=firstDate(s.f,s.t);
      box.innerHTML=`<div class="card empty2"><b>${fmtDL(s.date)}에는 ${AP[s.f].c} → ${AP[s.t].c} 운항편이 없습니다.</b><p>${s.date<fd?`이 노선은 ${fmtDL(fd)}부터 운항합니다.`:`이 노선은 주 ${FL.filter(f=>f.f===s.f&&f.t===s.t).reduce((a,f)=>a+(f.days?f.days.length:7),0)}회 운항합니다.`} 가까운 운항일을 고르십시오.</p><div class="chips">${near.map(d=>`<button data-nd="${d}">${fmtD(d)} (${DW[pd(d).getDay()]})</button>`).join('')||'<a class="btn s line" href="#/">다시 검색</a>'}</div></div>`;
      $$('[data-nd]',box).forEach(b=>b.onclick=()=>{s.date=b.dataset.nd;s.sel=null;saveD();route()});return}
    box.innerHTML=fs.map(f=>{const fares=FARES.filter(x=>D.cab==='all'||x.cab===D.cab);const lo=Math.min(...fares.filter(x=>!soldOut(f,s.date,x.k)).map(x=>farePrice(f,s.date,x.k)));const so=!isFinite(lo);const us=AP[f.f].us||AP[f.t].us;const open=s.sel&&s.sel.no===f.no;
      return `<div class="card fl ${open?'open':''} ${so?'is-so':''}" data-fl="${f.no}"><div class="fl-h" role="button" tabindex="0" aria-expanded="${open}"><div class="tl"><div class="t"><b class="num">${f.d}</b><span>${f.f} ${AP[f.f].c.split('/').pop()}</span></div><div class="mid">${hm(f.m)}<div class="ln"></div>직항 · ${f.no}</div><div class="t" style="text-align:right"><b>${f.a}${f.o?`<sup>+${f.o}</sup>`:''}</b><span>${f.t} ${AP[f.t].c.split('/').pop()}</span></div></div><div class="fl-p">${so?'<small>선택한 좌석 등급</small><b class="so-t">매진</b>':`<small>1인 편도 최저</small><b class="num">${money(lo)}</b>`}</div></div>
      <div class="fl-meta"><span class="tag">B787-9</span>${rinfo(f).sh?'':'<span class="tag ok">식사·수하물 15kg 포함</span>'}${us?'<span class="tag warn">카운터 발권</span>':''}${s.date<addD(f.s,14)?'<span class="tag or">취항 특가 20%</span>':''}<span class="tag">프리미엄 잔여 ${seatsLeft(f,s.date,'P')}석</span></div><div class="fb">${open?faresHTML(f,s):''}</div></div>`}).join('');
    $$('#fls .fl').forEach(c=>{const f=fno(c.dataset.fl);const tog=()=>{const was=c.classList.contains('open');$$('#fls .fl').forEach(x=>{x.classList.remove('open');x.querySelector('.fb').innerHTML=''});if(!was){c.classList.add('open');c.querySelector('.fb').innerHTML=faresHTML(f,s);bFares(c,f,s,si)}};const h=c.querySelector('.fl-h');h.onclick=tog;h.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tog()}};if(c.classList.contains('open'))bFares(c,f,s,si)});
    if(fs.length===1&&!s.sel)$('#fls .fl-h').click();
  };
  setTimeout(draw,600);
}
function faresHTML(f,s){
  return `<div class="fares">${FARES.filter(x=>D.cab==='all'||x.cab===D.cab).map(x=>{const so=soldOut(f,s.date,x.k),pr=farePrice(f,s.date,x.k),sel=s.sel&&s.sel.no===f.no&&s.sel.k===x.k;
   return `<div class="fare ${x.cab} ${sel?'sel':''}" data-k="${x.k}"><div class="nm"><small>${x.en}</small><b>${x.nm}</b></div><div class="pr">${money(pr)}</div><ul>${fareRules(x.k,f).map(r=>`<li class="${r.x?'x':''}">${I(r.x?'close':r.i)}<span><em>${r.l}</em>${r.t}</span></li>`).join('')}</ul><button class="btn s ${sel?'pri':'dark'} w" ${so?'disabled aria-disabled="true"':''}>${so?'매진':sel?'선택됨':'이 운임 선택'}</button></div>`}).join('')}</div>`;
}
function bFares(c,f,s,si){
  $$('.fare',c).forEach(el=>{el.querySelector('button').onclick=e=>{e.stopPropagation();s.sel={no:f.no,d:f.d,a:f.a,o:f.o,m:f.m,k:el.dataset.k,price:farePrice(f,s.date,el.dataset.k)};saveD();
    $$('.fare',c).forEach(x=>{x.classList.toggle('sel',x===el);const b=x.querySelector('button');if(b.disabled)return;b.textContent=x===el?'선택됨':'이 운임 선택';b.className=`btn s ${x===el?'pri':'dark'} w`});
    setTimeout(()=>go(si<D.segs.length-1?`#/book/flights/${si+1}`:'#/book/pax'),350)}});
}

/* passengers */
const NATS=[['KR','대한민국'],['JP','일본'],['US','미국'],['TH','태국'],['GB','영국'],['CN','중국'],['ETC','기타']];
function vPax(){
  if(!D||D.segs.some(s=>!s.sel))return redirectHome();
  const t=[];for(let i=0;i<D.pax.a;i++)t.push('성인');for(let i=0;i<D.pax.c;i++)t.push('소아');for(let i=0;i<D.pax.i;i++)t.push('유아');
  D.P=t.map((x,i)=>D.P[i]&&D.P[i].type===x?D.P[i]:{type:x,nat:'KR'});
  const us=D.segs.some(s=>AP[s.f].us||AP[s.t].us),uk=D.segs.some(s=>s.t==='LHR');const comp=user?user.companions||[]:store.get('companions',[]);const {side,mb}=summary('다음');
  return `<div class="page fl-page">${fbar(1)}<div class="wrap bk"><div>
  <h2 class="pt">탑승객 정보</h2><p class="pt-s">여권과 똑같은 영문 이름을 입력해 주세요. 입력하는 동안 바로 확인해 드립니다.</p>
  ${us?`<div class="notice-box warn" style="margin-bottom:16px">${I('alert','sm')}<span>미국 노선은 출발 72시간 전까지 ESTA 또는 미국 비자가 필요하며 여권 정보(APIS) 입력이 필수입니다.</span></div>`:''}${uk?`<div class="notice-box warn" style="margin-bottom:16px">${I('alert','sm')}<span>영국 입국에는 ETA(전자여행허가)가 필요합니다.</span></div>`:''}
  ${D.P.map((p,i)=>`<div class="card box"><div class="pax-h"><h3>탑승객 ${i+1}</h3><span class="tag">${p.type}</span>${user&&i===0?`<button class="btn xs soft" data-me="${i}" style="margin-left:8px">내 정보 불러오기</button>`:''}<button class="btn xs line" data-scan="${i}">${I('camera','sm')} 여권 스캔</button></div>
   ${comp.length?`<div class="pchips">${comp.map((c,k)=>`<button data-fill="${i}" data-c="${k}">${I('user','sm')}${esc(c.last)} ${esc(c.first)}</button>`).join('')}</div>`:''}
   <div class="g2">${fd(i,'last','영문 성','HONG',p.last,1)}${fd(i,'first','영문 이름','GILDONG',p.first,1)}</div>
   <div class="g2" style="margin-top:16px"><div class="fd"><label>성별</label><div class="seg">${['M','F'].map(g=>`<button data-g="${g}" data-i="${i}" class="${p.gender===g?'on':''}">${g==='M'?'남성':'여성'}</button>`).join('')}</div><span class="msg"></span></div>${fd(i,'birth','생년월일','YYYYMMDD',p.birth,0,1)}</div>
   <div class="g3" style="margin-top:16px"><div class="fd"><label>국적</label><select data-k="nat" data-i="${i}">${NATS.map(([c,n])=>`<option value="${c}" ${(p.nat||'KR')===c?'selected':''}>${n}</option>`).join('')}</select></div>${fd(i,'ppn','여권번호','M12345678',p.ppn,1)}${fd(i,'ppexp','여권 만료일','YYYYMMDD',p.ppexp,0,1)}</div>
   <div style="display:flex;flex-direction:column;gap:10px;margin-top:16px">${i===0&&!user?`<label class="ck"><input type="checkbox" id="saveComp"> 자주 함께 타는 동반자로 저장</label>`:''}<label class="ck"><input type="checkbox" data-as="${i}" ${p.assist?'checked':''}> 휠체어 등 이동 지원이 필요합니다 (ZONE 0 우선 탑승)</label></div></div>`).join('')}
  <div class="card box"><h3>예약자 연락처</h3><div class="g2">${fdc('email','이메일','name@example.com',D.contact.email,'email')}${fdc('phone','휴대폰 번호','01012345678',D.contact.phone,'tel')}</div><p class="tiny" style="margin-top:12px">예약 확인, 탑승구 변경, 지연 안내를 알림톡과 이메일로 보내 드립니다.</p></div>
  </div>${side}</div>${mb}</div>`;
}
const fd=(i,k,l,ph,v,cap,num)=>`<div class="fd"><label for="p${i}${k}">${l}</label><input id="p${i}${k}" data-k="${k}" data-i="${i}" placeholder="${ph}" value="${esc(v||'')}" ${num?'inputmode="numeric" maxlength="8"':''} ${cap?'autocapitalize="characters" autocomplete="off" spellcheck="false"':''}><span class="msg"></span></div>`;
const fdc=(k,l,ph,v,t)=>`<div class="fd"><label for="c_${k}">${l}</label><input id="c_${k}" data-ck="${k}" type="${t}" placeholder="${ph}" value="${esc(v||'')}" ${t==='tel'?'inputmode="numeric" maxlength="11"':''}><span class="msg"></span></div>`;
function vField(k,v,type){
  if(k==='last'||k==='first'){if(!v)return '필수 입력입니다.';if(!/^[A-Z]+$/.test(v))return '띄어쓰기·특수문자 없이 영문 대문자로 입력해 주세요.'}
  if(k==='birth'){if(!/^\d{8}$/.test(v))return '8자리 숫자로 입력해 주세요. 예) 19900101';const a=ageOn(v,TODAY);if(type==='성인'&&a<12)return '성인은 만 12세 이상입니다.';if(type==='소아'&&(a<2||a>=12))return '소아는 만 2세~12세 미만입니다.';if(type==='유아'&&a>=2)return '유아는 만 2세 미만입니다.'}
  if(k==='ppn'&&!/^[A-Z0-9]{8,9}$/.test(v))return '여권번호 8~9자리를 확인해 주세요.';
  if(k==='ppexp'){if(!/^\d{8}$/.test(v))return '8자리 숫자로 입력해 주세요.';const ex=`${v.slice(0,4)}-${v.slice(4,6)}-${v.slice(6)}`;if(ex<addD(D.segs[D.segs.length-1].date,180))return '귀국일 기준 유효기간이 6개월 이상 남아 있어야 합니다.'}
  return '';
}
function bPax(){
  if(!D)return;
  $$('[data-k]').forEach(el=>el.addEventListener(el.tagName==='SELECT'?'change':'input',()=>{let v=el.value;if(el.dataset.k!=='nat'){v=v.toUpperCase().replace(el.inputMode==='numeric'?/\D/g:/\s/g,'');el.value=v}const p=D.P[+el.dataset.i];p[el.dataset.k]=v;const m=el.parentNode.querySelector('.msg');if(m&&v){const e=vField(el.dataset.k,v,p.type);m.textContent=e;el.parentNode.classList.toggle('err',!!e)}saveD()}));
  $$('[data-g]').forEach(b=>b.onclick=()=>{D.P[+b.dataset.i].gender=b.dataset.g;$$(`[data-g][data-i="${b.dataset.i}"]`).forEach(x=>x.classList.toggle('on',x===b));b.closest('.fd').querySelector('.msg').textContent='';saveD()});
  $$('[data-as]').forEach(c=>c.onchange=()=>{D.P[+c.dataset.as].assist=c.checked;saveD()});
  $$('[data-ck]').forEach(el=>el.addEventListener('input',()=>{D.contact[el.dataset.ck]=el.value.trim();const e=el.dataset.ck==='email'?(/^\S+@\S+\.\S+$/.test(el.value)?'':'이메일 형식을 확인해 주세요.'):(/^01\d{8,9}$/.test(el.value)?'':'휴대폰 번호 10~11자리를 입력해 주세요.');const m=el.parentNode.querySelector('.msg');m.textContent=el.value?e:'';el.parentNode.classList.toggle('err',!!(el.value&&e));saveD()}));
  $$('[data-scan]').forEach(b=>b.onclick=()=>{const inp=document.createElement('input');inp.type='file';inp.accept='image/*';inp.onchange=async()=>{if(!inp.files.length)return;await loading('여권 정보를 읽고 있습니다',1200);Object.assign(D.P[+b.dataset.scan],{last:'HONG',first:'GILDONG',gender:'M',birth:'19950315',nat:'KR',ppn:'M'+(10000000+Math.floor(Math.random()*8e7)),ppexp:'20330520'});saveD();route();toast('시연용 인식 결과(예시 정보)가 입력되었습니다. 실제 여권과 비교해 수정해 주세요.')};inp.click()});
  $$('[data-fill]').forEach(b=>b.onclick=()=>{const comp=user?user.companions||[]:store.get('companions',[]);const c=comp[+b.dataset.c];const p=D.P[+b.dataset.fill];Object.assign(p,c,{type:p.type});saveD();route()});
  $$('[data-me]').forEach(b=>b.onclick=()=>{Object.assign(D.P[0],user.pp||{},{type:D.P[0].type});saveD();route()});
  bindSum(()=>{let bad=null;
    D.P.forEach((p,i)=>{['last','first','birth','ppn','ppexp'].forEach(k=>{const e=vField(k,p[k]||'',p.type);const el=$(`[data-k="${k}"][data-i="${i}"]`);el.parentNode.classList.toggle('err',!!e);el.parentNode.querySelector('.msg').textContent=e;if(e)bad=bad||el});if(!p.gender){const m=$(`[data-g][data-i="${i}"]`).closest('.fd').querySelector('.msg');m.textContent='성별을 선택해 주세요.';bad=bad||m}});
    ['email','phone'].forEach(k=>{const el=$(`[data-ck="${k}"]`);const ok=k==='email'?/^\S+@\S+\.\S+$/.test(el.value):/^01\d{8,9}$/.test(el.value);if(!ok){el.parentNode.classList.add('err');el.parentNode.querySelector('.msg').textContent=k==='email'?'이메일을 입력해 주세요.':'휴대폰 번호를 입력해 주세요.';bad=bad||el}});
    if(bad){bad.scrollIntoView({behavior:'smooth',block:'center'});toast('입력 내용을 확인해 주세요.');return}
    if($('#saveComp')&&$('#saveComp').checked){const c=store.get('companions',[]);const p=D.P[0];if(!c.some(x=>x.ppn===p.ppn))c.push({last:p.last,first:p.first,gender:p.gender,birth:p.birth,nat:p.nat,ppn:p.ppn,ppexp:p.ppexp});store.set('companions',c)}
    saveD();go('#/book/extras')});
}

/* extras */
function vExtras(){
  if(!D||!D.P.length||!D.P[0].last)return redirectHome();
  const {side,mb,c}=summary('다음');const anyL=D.segs.some(s=>s.sel.k[0]==='L'),anyLong=D.segs.some(s=>!rinfo(fno(s.sel.no)).sh);
  return `<div class="page fl-page">${fbar(2)}<div class="wrap bk"><div>
  <h2 class="pt">부가서비스</h2><p class="pt-s">필요한 서비스만 선택할 수 있습니다. 두 종류 이상 선택하시면 부가서비스 요금이 15% 할인됩니다.</p>
  <div class="bundle">${I('bundle','lg')}<div><b>스마트 번들</b><br><small>${c.kinds>=2?'15% 할인이 적용되었습니다.':`${2-c.kinds}종류 더 담으면 15% 할인`}</small></div><div class="pg">${[0,1,2,3].map(k=>`<i class="${k<c.kinds?'on':''}"></i>`).join('')}</div></div>
  <div class="card box"><h3>${I('baggage')} 추가 위탁 수하물</h3><div class="chips" id="bgS" style="margin-bottom:8px">${D.segs.map((s,i)=>`<button data-s="${i}" class="${i?'':'on'}">${s.f} → ${s.t}</button>`).join('')}</div><div id="bgB"></div></div>
  <div class="card box"><h3>${I('meal')} 기내식 사전 주문 · 특별식</h3><div class="chips" id="mlS" style="margin-bottom:8px">${D.segs.map((s,i)=>`<button data-s="${i}" class="${i?'':'on'}">${s.f} → ${s.t}</button>`).join('')}</div><div id="mlB"></div></div>
  <div class="opts">${anyL?`<button class="opt ${D.prio?'on':''}" data-t="prio"><span class="ic">${I('priority')}</span><span><b>우선 탑승</b><small>그릿 라이트 고객도 ZONE 1과 함께 먼저 탑승</small></span><span class="pr">${D.prio?'담김':'8,000원~'}</span></button>`:''}
   <p class="tiny" style="margin-top:12px">${I('wifi','sm')} 스타링크 기내 와이파이는 전 노선 무료라 따로 살 필요가 없습니다.</p>
   <button class="opt ${D.ins?'on':''}" data-t="ins"><span class="ic">${I('security')}</span><span><b>여행자 보험</b><small>항공기 지연·수하물 지연 보장</small></span><span class="pr">${D.ins?'담김':'9,900원'}</span></button></div>
  </div>${side}</div>${mb}</div>`;
}
function bExtras(){
  if(!D)return;
  const bag=si=>{const s=D.segs[si],f=fno(s.sel.no),sh=rinfo(f).sh;D.bags[si]=D.bags[si]||{};const bkk=D.promo==='BKK5KG'&&promoSegOK(PROMOS.BKK5KG,s);
    $('#bgB').innerHTML=`<p class="tiny" style="margin:4px 0 4px">기본 포함 ${fareRules(s.sel.k,f)[0].t} · 5kg당 ${won(bagUnit(sh))} (공항 구매보다 최대 40% 저렴)${bkk?' · BKK5KG 코드로 1인 5kg 무료':''}</p>`+D.P.map((p,pi)=>p.type==='유아'?'':`<div class="prow"><div><b>${p.last} ${p.first}</b><small>${(D.bags[si][pi]||0)?`추가 ${D.bags[si][pi]}kg · ${won((D.bags[si][pi]||0)/5*bagUnit(sh))}`:'추가 없음'}</small></div><div class="stepper"><button data-bg="${pi}" data-d="-5" ${(D.bags[si][pi]||0)<=0?'disabled':''} aria-label="5kg 빼기">${I('minus','sm')}</button><span class="num">${D.bags[si][pi]||0}kg</span><button data-bg="${pi}" data-d="5" ${(D.bags[si][pi]||0)>=30?'disabled':''} aria-label="5kg 추가">${I('plus','sm')}</button></div></div>`).join('');
    $$('[data-bg]').forEach(b=>b.onclick=()=>{const pi=+b.dataset.bg;D.bags[si][pi]=Math.max(0,Math.min(30,(D.bags[si][pi]||0)+ +b.dataset.d));re()})};
  const meal=si=>{const s=D.segs[si],sh=rinfo(fno(s.sel.no)).sh,P=s.sel.k[0]==='P';D.meals[si]=D.meals[si]||{};const opts=MEALS.filter(m=>m.sh?sh&&!P:true);
    $('#mlB').innerHTML=`<p class="tiny" style="margin:4px 0">${P?'그릿 프리미엄은 전 노선 기내식과 음료가 무료입니다. 특별식으로 바꿀 수 있습니다.':sh?`단거리 그릿 라이트는 사전 주문제입니다.${MEAL_SALE<1?' 지금 주문하면 15% 할인됩니다.':''}`:'중장거리는 가벼운 식사 1회가 제공됩니다. 특별식으로 무료 변경할 수 있습니다.'}</p>`+D.P.map((p,pi)=>`<div class="prow"><div><b>${p.last} ${p.first}</b><small>${p.type}</small></div><select class="sel" data-ml="${pi}" aria-label="${p.last} 기내식"><option value="">${sh&&!P?'주문 안 함':'기본 제공식'}</option>${opts.map(m=>`<option value="${m.k}" ${D.meals[si][pi]===m.k?'selected':''}>${m.n}${m.p?' · '+won(Math.round(m.p*MEAL_SALE/100)*100):' (무료)'}</option>`).join('')}</select></div>`).join('');
    $$('[data-ml]').forEach(x=>x.onchange=()=>{D.meals[si][+x.dataset.ml]=x.value;re()})};
  const re=()=>{saveD();const y=scrollY;const a=$('#bgS .on').dataset.s,b=$('#mlS .on').dataset.s;$('#view').innerHTML=vExtras();bExtras();$(`#bgS [data-s="${a}"]`).click();$(`#mlS [data-s="${b}"]`).click();scrollTo(0,y)};
  $$('#bgS button').forEach(b=>b.onclick=()=>{$$('#bgS button').forEach(x=>x.classList.toggle('on',x===b));bag(+b.dataset.s)});
  $$('#mlS button').forEach(b=>b.onclick=()=>{$$('#mlS button').forEach(x=>x.classList.toggle('on',x===b));meal(+b.dataset.s)});
  bag(0);meal(0);
  $$('.opt[data-t]').forEach(b=>b.onclick=()=>{D[b.dataset.t]=!D[b.dataset.t];re()});
  bindSum(()=>{saveD();go('#/book/seats')});
}

/* seat map */
function seatMap(fN,date,k,assigned,cur){
  const sh=rinfo(fno(fN)).sh,isP=k[0]==='P',mine=Object.values(assigned);
  const sb=(r,c,p)=>{if(!seatExists(r,c))return '<span class="st blank"></span>';const id=r+c,tk=isTaken(fN,date,id)&&!mine.includes(id),wc=isP!==p,cl=p?'p':EXIT.includes(r)?'ex':FRONT.includes(r)?'fz':'',me=assigned[cur]===id,ot=!me&&mine.includes(id),pr=p?0:seatPrice(id,k,sh);
    const who=Object.keys(assigned).find(k=>assigned[k]===id);
    return `<button class="st ${cl} ${tk||wc?'x':''} ${me?'me':''} ${ot?'oth':''}" data-seat="${id}" ${tk||wc?'disabled aria-disabled="true"':''} aria-pressed="${!!(me||ot)}" title="${id}${pr?' · '+won(pr):''}" aria-label="${id}${tk?' 이미 선택된 좌석':wc?' 다른 클래스':(pr?' '+won(pr):' 무료')+(EXIT.includes(r)?' 비상구 좌석':'')}${who!=null?' · 탑승객 '+(+who+1):''}">${me||ot?`${id}<i class="pb">P${+who+1}</i>`:c}</button>`};
  const rw=(r,cols,p)=>`<div class="srw"><span class="rn">${r}</span>${cols.map(c=>c?sb(r,c,p):'<span class="aisle"></span>').join('')}<span class="rn">${r}</span></div>`;
  const ch=(cols,w,c='')=>`<div class="colh ${c}"><span class="rn"></span>${cols.map(c=>c?`<span style="width:${w}px">${c}</span>`:'<span class="aisle"></span>').join('')}<span class="rn"></span></div>`;
  return `<div class="plane" id="plane"><div class="nose">기수 방향</div><div class="fus"><div class="door"><span>◀ 1L</span><span>1R ▶</span></div><div class="fac"><span>${I('lavatory')}화장실</span><span>${I('drink')}갤리</span></div><div class="cab">GRIT PREMIUM</div>${ch(PCOL,38)}${PROWS.map(r=>rw(r,PCOL,true)).join('')}<div class="door"><span>◀ 2L EXIT</span><span>EXIT 2R ▶</span></div><div class="fac"><span>${I('lavatory')}화장실</span><span>${I('drink')}갤리</span></div><div class="cab">GRIT LITE</div>${ch(LCOL,30,'lite')}${LROWS.filter(r=>r<38).map(r=>rw(r,LCOL,false)).join('')}<div class="door"><span>◀ 3L EXIT</span><span>EXIT 3R ▶</span></div><div class="fac"><span>${I('lavatory')}화장실</span></div>${LROWS.filter(r=>r>=38).map(r=>rw(r,LCOL,false)).join('')}<div class="door"><span>◀ 4L</span><span>4R ▶</span></div><div class="fac"><span>${I('lavatory')}화장실</span><span>${I('drink')}갤리</span></div></div></div>`;
}
const LEGEND=`<div class="lgd"><div><i class="lg-p"></i>그릿 프리미엄</div><div><i class="lg-ex"></i>비상구 레그룸 (38열)</div><div><i class="lg-fz"></i>앞쪽 좌석 (21~25열)</div><div><i class="lg-n"></i>일반 좌석</div><div><i class="lg-x"></i>선택 불가</div><div><i class="lg-me"></i>선택한 좌석</div></div>`;
const fitPlane=box=>{const pl=$('#plane',box);if(!pl)return;pl.style.zoom=1;const z=Math.min(1,(box.clientWidth-8)/pl.offsetWidth);pl.style.zoom=z;return z};
function vSeats(){
  if(!D||!D.P.length)return redirectHome();const {side,mb}=summary('다음');
  return `<div class="page fl-page">${fbar(3)}<div class="wrap bk"><div>
  <h2 class="pt">좌석 선택</h2><p class="pt-s">좌석을 지정하지 않으면 체크인할 때 무료로 배정됩니다.</p>
  <div class="chips" id="sS" style="margin-bottom:8px">${D.segs.map((s,i)=>`<button data-s="${i}" class="${i?'':'on'}">${s.f} → ${s.t}</button>`).join('')}</div>
  <div class="chips" id="sP" style="margin-bottom:16px"></div>
  <div class="smw"><div class="smap" id="smap"></div><div class="card box"><h3 style="font-size:16px">좌석 안내</h3>${LEGEND}<div id="sInfo" style="margin-top:20px;padding-top:20px;border-top:1px solid var(--line);font-size:14px"></div><button class="btn s line w" id="auto" style="margin-top:16px">일행 나란히 자동 배정</button></div></div>
  </div>${side}</div>${mb}</div>`;
}
function bSeats(){
  if(!D)return;let si=0;const sp=D.P.map((p,i)=>[p,i]).filter(([p])=>p.type!=='유아');let pi=sp[0][1],zoom=1;
  const draw=()=>{const s=D.segs[si];D.seats[si]=D.seats[si]||{};const box=$('#smap'),st=box.scrollTop;
    $('#sP').innerHTML=sp.map(([p,i])=>`<button data-p="${i}" class="${i===pi?'on':''}"><b class="num">P${i+1}</b> ${p.last} ${p.first} · <span class="num">${D.seats[si][i]||'미지정'}</span></button>`).join('');
    box.innerHTML=`<div class="zc"><button id="zi" aria-label="확대">+</button><button id="zo" aria-label="축소">−</button></div>`+seatMap(s.sel.no,s.date,s.sel.k,D.seats[si],pi);$('#plane').style.zoom=zoom;box.scrollTop=st;
    const sh=rinfo(fno(s.sel.no)).sh,cs=D.seats[si][pi];
    $('#sInfo').innerHTML=cs?`<b style="font:800 24px AeroK,SUIT">${cs}</b><p class="muted" style="margin-top:4px">${parseInt(cs)<10?'그릿 프리미엄':EXIT.includes(parseInt(cs))?'엑스트라 레그룸':'그릿 라이트'} · ${seatKind(cs)} · ${ZONE[zoneOf(cs)][0]}</p><p style="margin-top:4px;font-weight:700">${seatPrice(cs,s.sel.k,sh)?won(seatPrice(cs,s.sel.k,sh)):'무료'}</p>`:`<p class="muted">${fareOf(s.sel.k).nm} · ${s.sel.k==='LS'?'좌석 지정 요금이 있습니다.':s.sel.k[0]==='P'?'모든 좌석을 무료로 지정합니다.':'일반 좌석은 무료입니다.'}</p>`;
    $$('#sP button').forEach(b=>b.onclick=()=>{pi=+b.dataset.p;draw()});
    $$('#smap .st:not([disabled])').forEach(b=>b.onclick=async()=>{const id=b.dataset.seat;const ow=Object.entries(D.seats[si]).find(([k,v])=>v===id);if(ow&&+ow[0]!==pi)return toast('일행이 선택한 좌석입니다.');
      if(EXIT.includes(parseInt(id))&&D.seats[si][pi]!==id){const P0=D.P[pi];const ag=ageOn(P0.birth||'19900101',D.segs[si].date);if(P0.type!=='성인'||ag<15)return toast('비상구 좌석은 만 15세 이상 성인만 앉을 수 있습니다.');
        const ok=await sheet(`${id} 비상구 좌석`,`<p class="p" style="margin-bottom:12px">비상 상황에서 승무원을 도와 비상구를 여는 좌석입니다. 아래 조건에 모두 해당해야 앉을 수 있습니다.</p><ul class="chk">${['만 15세 이상이며 거동에 불편이 없습니다.','한국어 또는 영어로 승무원 지시를 이해하고 전달할 수 있습니다.','유아·반려동물을 동반하지 않습니다.','이륙과 착륙 때 좌석 앞에 짐을 두지 않습니다.'].map(t=>`<li>${I('check','sm')}${t}</li>`).join('')}</ul><p class="tiny" style="margin-top:12px">조건에 맞지 않으면 공항이나 기내에서 다른 좌석으로 옮겨 드리며, 좌석 요금은 환불합니다.</p>`,`<button class="btn line" data-v="">취소</button><button class="btn dark" data-v="ok">조건을 확인했습니다</button>`,'sm');
        if(ok!=='ok')return}if(D.seats[si][pi]===id)delete D.seats[si][pi];else D.seats[si][pi]=id;saveD();const nx=sp.find(([p,i])=>!D.seats[si][i]);if(nx&&D.seats[si][pi])pi=nx[1];upd()});
    $('#zi').onclick=()=>{zoom=Math.min(1.5,zoom+.15);$('#plane').style.zoom=zoom};$('#zo').onclick=()=>{zoom=Math.max(.5,zoom-.15);$('#plane').style.zoom=zoom}};
  const upd=()=>{const fid=document.activeElement&&document.activeElement.dataset&&document.activeElement.dataset.seat;const {side,c}=summary('다음');const sd=$('.side');if(sd){sd.outerHTML=side;flashTot()}$('#mbt b')&&($('#mbt b').textContent=money(c.total));bindSum(nx);draw();fid&&$(`#smap [data-seat="${fid}"]`)&&$(`#smap [data-seat="${fid}"]`).focus({preventScroll:true})};
  const scr=()=>{const s=D.segs[si];const t=$(`#smap .st.${s.sel.k[0]==='P'?'p':'fz'}:not(.x)`);t&&($('#smap').scrollTop=t.offsetTop*zoom-100)};
  $$('#sS button').forEach(b=>b.onclick=()=>{si=+b.dataset.s;pi=sp[0][1];$$('#sS button').forEach(x=>x.classList.toggle('on',x===b));draw();scr()});
  $('#auto').onclick=()=>{const s=D.segs[si],isP=s.sel.k[0]==='P',rows=isP?PROWS:LROWS.filter(r=>!EXIT.includes(r)&&!FRONT.includes(r)),cols=(isP?PCOL:LCOL).filter(Boolean),n=sp.length;
    for(const r of rows){const fr=cols.filter(c=>seatExists(r,c)&&!isTaken(s.sel.no,s.date,r+c));for(let k=0;k+n<=fr.length;k++){const g=fr.slice(k,k+n),ix=g.map(c=>cols.indexOf(c));if(ix[n-1]-ix[0]===n-1){sp.forEach(([p,i],j)=>D.seats[si][i]=r+g[j]);saveD();toast(`${r}열에 나란히 배정했습니다.`);upd();scr();return}}}toast('나란히 앉을 수 있는 좌석이 없습니다.')};
  const nx=()=>{saveD();go('#/book/pay')};
  $('#smap').addEventListener('keydown',e=>{const b=e.target.closest('.st');if(!b||!/^Arrow/.test(e.key))return;e.preventDefault();const rows=$$('#smap .srw'),row=b.closest('.srw'),ri=rows.indexOf(row),cells=$$('.st,.aisle',row),ci=cells.indexOf(b);
    const pick=(r,c,dir)=>{const cs=$$('.st,.aisle',r);for(let k=0;k<cs.length;k++){for(const j of [c+k*dir,c-k*dir]){const x=cs[j];if(x&&x.tagName==='BUTTON'&&!x.disabled)return x}}return null};
    let t=null;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){const d=e.key==='ArrowLeft'?-1:1;for(let j=ci+d;j>=0&&j<cells.length;j+=d){const x=cells[j];if(x.tagName==='BUTTON'&&!x.disabled){t=x;break}}}
    else{const d=e.key==='ArrowUp'?-1:1;for(let r=ri+d;r>=0&&r<rows.length&&!t;r+=d)t=pick(rows[r],ci,1)}
    t&&(t.focus(),t.scrollIntoView({block:'nearest'}))});
  draw();if(innerWidth<=860)zoom=fitPlane($('#smap'));setTimeout(scr,50);bindSum(nx);
}

/* pay */
function vPay(){
  if(!D||!D.P.length)return redirectHome();const {side,mb}=summary('결제하기');const myC=user?(user.coupons||[]).filter(c=>!c.used):[];
  return `<div class="page fl-page">${fbar(4)}<div class="wrap bk"><div>
  <h2 class="pt">결제</h2><p class="pt-s">여정과 탑승객 정보를 마지막으로 확인해 주십시오.</p>
  <div class="card box"><h3>여정</h3>${D.segs.map((s,i)=>`<div class="li"><div class="t"><b>${s.sel.no} · ${s.f} ${s.sel.d} → ${s.t} ${s.sel.a}${s.sel.o?' (+'+s.sel.o+')':''}</b><small>${fmtDL(s.date)} · ${fareOf(s.sel.k).nm} · 좌석 ${Object.values(D.seats[i]||{}).join(', ')||'체크인 시 배정'}</small></div></div>`).join('')}<details class="acc"><summary>탑승객 ${D.P.length}명</summary><div class="in">${D.P.map(p=>`<div class="row"><span>${p.last} ${p.first} · ${p.type}</span><b>${p.ppn}</b></div>`).join('')}</div></details></div>
  <div class="card box"><h3>할인</h3><div class="g2"><div class="fd"><label for="pcode">프로모션 코드</label><input id="pcode" value="${esc(D.promo)}" placeholder="코드 입력" autocapitalize="characters" style="text-transform:uppercase"></div><div class="fd"><label for="cpn">쿠폰</label><select id="cpn" ${myC.length?'':'disabled'}><option value="">${user?(myC.length?'쿠폰 선택':'사용 가능한 쿠폰 없음'):'로그인 후 사용 가능'}</option>${myC.map(c=>`<option value="${c.id}" ${D.coupon===c.id?'selected':''}>${c.n} · ${won(c.v)}</option>`).join('')}</select></div></div><button class="btn s line" id="applyP" style="margin-top:12px">적용</button></div>
  <div class="card box"><h3>결제 수단</h3><div class="pm" id="pm">${[['apple',' Pay'],['kakao','카카오페이'],['naver','네이버페이'],['toss','토스페이'],['samsung','삼성페이'],['card','신용·체크카드'],['scard','삼성카드'],['hcard','현대카드']].map(([k,t])=>`<button data-pm="${k}" class="${(D.pm||'apple')===k?'on':''}">${k==='scard'?'<img class="pmlogo" src="img/logo_samsungcard.png" alt="삼성카드">':k==='hcard'?'<img class="pmlogo" src="img/logo_hyundaicard.png" alt="현대카드">':t}${k[1]==='c'&&k.length===5?'<em>즉시 할인</em>':''}</button>`).join('')}</div>${(()=>{const c=priceCalc(D);const k=D.pm==='scard'?'samsung':D.pm==='hcard'?'hyundai':null;if(!k)return `<p class="tiny" style="margin-top:10px">삼성카드·현대카드로 결제하면 결제 금액에 따라 최대 12만 원 즉시 할인 (<a href="#/event/samsung" style="text-decoration:underline">자세히</a>)</p>`;const P=PAYDISC[k];const nx=[...P.tiers].reverse().find(([m])=>c.sub<m);return `<div class="pd-note">${c.card?`<b>${P.n} 즉시 할인 ${won(c.card)} 적용</b>`:`<b>${P.n} 즉시 할인 대상 금액이 아닙니다</b>`}${nx?`<span>${won(nx[0]-c.sub)} 더 결제하면 ${won(nx[1])} 할인</span>`:''}</div>`})()}
   <div id="cf" style="display:none;margin-top:16px" class="g2"><div class="fd"><label for="cno">카드 번호</label><input id="cno" inputmode="numeric" maxlength="19" placeholder="0000 0000 0000 0000"></div><div class="fd"><label for="inst">할부</label><select id="inst"><option>일시불</option><option>2개월 무이자</option><option>3개월 무이자</option><option>6개월</option></select></div></div>
   <div class="notice-box" style="margin-top:16px">${I('info','sm')}<span>시연용 결제 화면입니다. 실제로 결제되지 않으며 카드 정보는 저장하거나 전송하지 않습니다.</span></div></div>
  <div class="card box"><h3>변경·환불 규정</h3>${D.segs.map(s=>`<div class="row"><span>${s.sel.no} ${fareOf(s.sel.k).nm}</span><b style="font-weight:500">변경 ${changeFee(s.sel.k)?won(changeFee(s.sel.k)):'무료'} · 환불 ${s.sel.k==='LS'?'불가':refundFee(s.sel.k)?won(refundFee(s.sel.k)):'무료'}</b></div>`).join('')}<p class="tiny" style="margin-top:8px">수수료는 탑승객 1인, 1구간 기준입니다. 출발 후 탑승하지 않으면 환불되지 않습니다.</p></div>
  <div class="card box"><h3>약관 동의</h3><label class="ck" style="font-weight:800;padding-bottom:12px;border-bottom:1px solid var(--line);margin-bottom:12px"><input type="checkbox" id="agAll"> 전체 동의</label><div style="display:flex;flex-direction:column;gap:10px">${['운임 규정 및 환불 규정 확인 (필수)','국제여객 운송약관 동의 (필수)','개인정보 수집·이용 동의 (필수)','위험물 운송 제한 안내 확인 (필수)','이벤트·혜택 알림 수신 (선택)'].map((t,i)=>`<label class="ck"><input type="checkbox" class="ag" ${i<4?'data-req':''}> ${t}</label>`).join('')}</div></div>
  </div>${side}</div>${mb}</div>`;
}
function bPay(){
  if(!D)return;let pm=D.pm||'apple';$('#cf').style.display=['card','scard','hcard'].includes(pm)?'':'none';
  $$('#pm button').forEach(b=>b.onclick=()=>{pm=b.dataset.pm;$$('#pm button').forEach(x=>x.classList.toggle('on',x===b));$('#cf').style.display=['card','scard','hcard'].includes(pm)?'':'none';const was=D.pm;D.pm=pm;saveD();if((was==='scard'||was==='hcard'||pm==='scard'||pm==='hcard')&&was!==pm){const y=scrollY;route();scrollTo(0,y)}});
  $('#cno').oninput=e=>{e.target.value=e.target.value.replace(/\D/g,'').slice(0,16).replace(/(\d{4})(?=\d)/g,'$1 ')};
  $('#agAll').onchange=e=>$$('.ag').forEach(c=>c.checked=e.target.checked);
  $('#applyP').onclick=()=>{const v=$('#pcode').value.toUpperCase().trim();if(v&&!PROMOS[v])return toast('확인할 수 없는 프로모션 코드입니다.');D.promo=v;D.coupon=$('#cpn').value||null;saveD();const c=priceCalc(D);route();toast(v&&!c.promo?c.promoWhy||'적용 조건에 맞지 않습니다.':'할인을 적용했습니다.')};
  bindSum(async()=>{
    if($$('.ag[data-req]').some(c=>!c.checked)){toast('필수 약관에 동의해 주세요.');$('#agAll').scrollIntoView({behavior:'smooth',block:'center'});return}
    if(['card','scard','hcard'].includes(pm)&&$('#cno').value.replace(/\D/g,'').length<15)return toast('카드 번호를 확인해 주세요.');
    await loading('결제하고 있습니다',1500);const c=priceCalc(D);const pnr=genPNR();
    const b={pnr,created:nowStamp(),status:'confirmed',pay:pm,segs:D.segs.map(s=>({no:s.sel.no,f:s.f,t:s.t,date:s.date,d:s.sel.d,a:s.sel.a,o:s.sel.o,m:s.sel.m,k:s.sel.k,price:s.sel.price})),pax:D.P.map(p=>({...p})),contact:D.contact,seats:D.seats,bags:D.bags,meals:D.meals,prio:D.prio,ins:D.ins,wifi:D.wifi,promo:D.promo,price:c,checkin:{},counter:{},svc:[],tk:D.P.map(()=>'901'+String(Math.floor(1e9+Math.random()*9e9))),history:[{t:nowStamp(),m:'예약·결제 완료'}],owner:user?user.email:null};
    if(D.coupon&&user){const cp=(user.coupons||[]).find(x=>x.id===D.coupon);if(cp)cp.used=true;saveU()}
    bookings.push(b);saveB();D=null;store.set('draft',null);go('#/book/done/'+pnr)});
}
function genPNR(){const ch='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let p;do{p='';for(let i=0;i<6;i++)p+=ch[Math.floor(Math.random()*ch.length)]}while(bookings.some(b=>b.pnr===p));return p}
function segCard(b,s,i){const us=AP[s.f].us||AP[s.t].us;return `<div class="card segc"><div class="hd"><span class="tag dark">${i+1}구간 · ${s.no}</span><span class="tag ${s.k[0]==='P'?'blue':''}">${fareOf(s.k).nm}</span></div><div class="tl"><div class="t"><b>${s.d}</b><span>${s.f} · ${fmtD(s.date)}</span></div><div class="mid">${hm(s.m)}<div class="ln"></div>B787-9</div><div class="t" style="text-align:right"><b>${s.a}${s.o?`<sup>+${s.o}</sup>`:''}</b><span>${s.t} · ${fmtD(addD(s.date,s.o))}</span></div></div>${us?`<div class="notice-box warn" style="margin-top:16px">${I('check-in','sm')}<span>미주 노선은 출발 3시간 전까지 ${AP[s.f].n} 그릿에어 카운터에서 발권해야 합니다. 발권 후 모바일 탑승권이 발급됩니다.</span></div>`:''}</div>`}
function vDone(pnr){const b=bookings.find(x=>x.pnr===pnr);if(!b)return redirectHome();
  return `<div class="page"><div class="wrap" style="max-width:800px"><div class="done"><div class="ok">${I('check')}</div><h2>예약이 완료되었습니다</h2><p class="muted" style="margin-top:8px">${esc(b.contact.email)}(으)로 예약 확인서를 보내 드렸습니다.</p><div class="pnr"><div style="text-align:left"><small>예약번호</small><br><b>${pnr}</b></div><button class="btn s line" id="cpy">복사</button></div>
  <div class="acts"><button class="btn s line" id="cal">${I('calendar','sm')} 캘린더에 추가</button><button class="btn s line" id="shr">${I('share','sm')} 일정 공유</button><button class="btn s line" id="rc">${I('receipt','sm')} e-티켓 확인증</button></div></div>
  ${b.segs.map((s,i)=>segCard(b,s,i)).join('')}<div style="display:flex;gap:8px;margin:24px 0 0"><a class="btn dark l" style="flex:1" href="#/manage/${pnr}">예약 상세</a><a class="btn line l" style="flex:1" href="#/">홈으로</a></div></div></div>`}
function bDone(pnr){const b=bookings.find(x=>x.pnr===pnr);if(!b)return;$('#cpy').onclick=()=>copy(pnr,'예약번호를 복사했습니다.');$('#cal').onclick=()=>calLinks(b);$('#shr').onclick=()=>copy(`[그릿에어] 예약번호 ${pnr}\n`+b.segs.map(s=>`${s.no} ${s.f}→${s.t} ${fmtDL(s.date)} ${s.d}`).join('\n'),'여정을 복사했습니다. 메신저에 붙여 넣어 공유할 수 있습니다.');$('#rc').onclick=()=>receipt(b)}
function calLinks(b){const f=d=>d.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';sheet('캘린더에 추가',b.segs.map(s=>{const dt=new Date(depUTC(s)),en=new Date(dt.getTime()+s.m*6e4);const u=`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${s.no} ${s.f}→${s.t} 그릿에어`)}&dates=${f(dt)}/${f(en)}&details=${encodeURIComponent('예약번호 '+b.pnr)}&location=${encodeURIComponent(AP[s.f].n)}`;return `<a class="li" href="${u}" target="_blank" rel="noopener"><span class="t"><b>${s.no} ${s.f} → ${s.t}</b><small>${fmtDL(s.date)} ${s.d} 출발 · Google 캘린더</small></span>${I('external','sm')}</a>`}).join(''),'','sm')}
function receipt(b,kind){
  const t=kind==='cert'?'탑승(운항정보) 확인서':'e-티켓 확인증';
  sheet(t,`<div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:16px;border-bottom:1px solid var(--ink)">${WORD()}<span class="tag">${b.status==='cancelled'?'취소':'발행'}</span></div><table class="tbl"><tbody><tr><td class="muted">예약번호</td><td><b>${b.pnr}</b></td></tr>${b.pax.map((p,i)=>`<tr><td class="muted">탑승객 ${i+1}</td><td>${p.last}/${p.first}${kind==='cert'?'':` · ${b.tk?.[i]||''}`}</td></tr>`).join('')}${b.segs.map(s=>`<tr><td class="muted">${s.no}</td><td style="white-space:normal">${s.f}→${s.t} ${fmtDL(s.date)} ${s.d}${kind==='cert'?` · ${s.date<TODAY?'정상 운항':'운항 예정'}`:` · ${fareOf(s.k).nm}`}</td></tr>`).join('')}${kind==='cert'?'':`<tr><td class="muted">결제 금액</td><td><b>${won(b.price.total+(b.extra||0))}</b></td></tr>`}</tbody></table><p class="tiny" style="margin-top:12px">발행일 ${fmtDL(TODAY)} · (주)그릿에어</p>`,`<button class="btn line" id="rcc">내용 복사</button>`);
  setTimeout(()=>{$('#rcc').onclick=()=>copy(`[그릿에어 ${t}] ${b.pnr}\n`+b.segs.map(s=>`${s.no} ${s.f}→${s.t} ${fmtDL(s.date)} ${s.d}`).join('\n'),t+' 내용을 복사했습니다.')},40);
}

/* manage */
function vManageList(){
  const mine=bookings.slice().reverse();
  return `<div class="page">${ph('나의 예약','예약번호와 영문 성으로 비회원 예약도 조회할 수 있습니다.',['홈','예약','예약 조회'])}<div class="wrap" style="max-width:960px;padding-top:32px"><div class="card box">${lookupForm('manage')}</div>
  <h3 style="font-size:18px;font-weight:800;margin:40px 0 8px">이 기기의 예약 ${mine.length}건</h3>${mine.length?mine.map(b=>`<a class="card box" href="#/manage/${b.pnr}" style="display:block;margin-top:12px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font:800 20px AeroK,SUIT;letter-spacing:.12em">${b.pnr}</b><span class="tag ${b.status==='cancelled'?'bad':'ok'}">${b.status==='cancelled'?'취소':'확정'}</span></div><p style="margin-top:8px">${b.segs.map(s=>`${s.no} ${s.f}→${s.t} ${fmtD(s.date)}`).join(' · ')}</p><p class="tiny">${b.pax.map(p=>p.last+' '+p.first).join(', ')}</p></a>`).join(''):`<div class="card empty">${I('my-trips')}<p>예약 내역이 없습니다.</p><a class="btn s dark" href="#/" style="margin-top:16px">항공권 예매</a></div>`}</div></div>`;
}
const ph=(t,s,cr)=>`<div class="ph"><div class="wrap"><div class="crumb">${cr.join(' <span>›</span> ')}</div><h1>${t}</h1>${s?`<p>${s}</p>`:''}</div></div>`;
function vManage(pnr){
  const b=bookings.find(x=>x.pnr===pnr);if(!b)return `<div class="page"><div class="wrap empty">${I('alert')}<p>예약을 찾을 수 없습니다.</p><a class="btn s dark" href="#/manage" style="margin-top:16px">다시 조회</a></div></div>`;
  const ok=b.status==='confirmed';const s0=b.segs.findIndex(s=>s.date>=TODAY);const si=s0<0?0:s0;const s=b.segs[si];const us=AP[s.f].us||AP[s.t].us;const ck=!!(b.checkin[si]&&Object.keys(b.checkin[si]).length);
  const steps=[['passport','여권 정보',b.pax.every(p=>p.ppn),'apis'],['seat-map','좌석 지정',b.pax.every((p,i)=>p.type==='유아'||(b.seats[si]||{})[i]),'seat'],[us?'check-in':'qr',us?'카운터 발권':'체크인',ck,'ck'],['boarding-pass','탑승권',ck,'ck']];
  return `<div class="page">${ph(`예약번호 <span class="en" style="letter-spacing:.04em">${pnr}</span>`,'',['홈','예약','예약 상세'])}<div class="wrap" style="max-width:960px;padding-top:32px">
  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:16px"><span class="tag ${ok?'ok':'bad'}">${ok?'예약 확정':'예약 취소'}</span><span class="tiny">예약일 ${new Date(b.created).toLocaleDateString('ko-KR')}</span></div>
  ${ok?`<div class="card box"><h3>${s.no} 탑승 준비 <span class="tag or" style="margin-left:auto">D-${Math.max(0,Math.round((pd(s.date)-pd(TODAY))/864e5))}</span></h3><div class="tline">${steps.map(([i,t,d,a])=>`<div class="${d?'fin':''}"><span class="d">${I(d?'check':i,'sm')}</span><b>${t}</b><small>${d?'완료':`<a href="javascript:void 0" data-act="${a}">진행하기</a>`}</small></div>`).join('')}</div></div>
  <div class="mtiles">${[['qr','체크인·탑승권','ck'],['seat-map','좌석 변경','seat'],['baggage','수하물 추가','bag'],['round-trip','여정 변경','chg'],['priority','업그레이드 입찰','bid'],['wheelchair','특별 서비스','svc'],['passport','여권 정보','apis'],['mail','연락처 변경','contact'],['receipt','e-티켓 확인증','rc'],['document','탑승 확인서','cert'],['calendar','캘린더 추가','cal'],['trash','예약 취소','cxl']].map(([i,t,k])=>`<button data-act="${k}">${I(i,'lg')}${t}</button>`).join('')}</div>`:''}
  ${b.segs.map((x,i)=>segCard(b,x,i)).join('')}
  <div class="card box" style="margin-top:16px"><h3>탑승객</h3>${b.pax.map((p,pi)=>`<div class="li"><div class="t"><b>${p.last} ${p.first}</b><small>${p.type} · 여권 ${esc((p.ppn||'').slice(0,3))}*****${p.assist?' · 이동 지원':''}</small></div><div class="tiny" style="text-align:right">${b.segs.map((x,i)=>`${x.f}→${x.t} <b style="color:var(--ink)">${(b.seats[i]||{})[pi]||'좌석 미지정'}</b>${(b.bags[i]||{})[pi]?` · +${b.bags[i][pi]}kg`:''}`).join('<br>')}</div></div>`).join('')}${(b.svc||[]).length?`<div class="row" style="margin-top:8px"><span>특별 서비스</span><b>${b.svc.join(', ')}</b></div>`:''}${b.bid?`<div class="row"><span>업그레이드 입찰</span><b>${won(b.bid.v)} · ${b.bid.st}</b></div>`:''}</div>
  <div class="card box"><h3>결제 내역</h3>${row('항공 운임',b.price.fare)}${row('유류할증료',b.price.fuel)}${row('세금·공항시설사용료',b.price.tax)}${b.price.anc?row('부가서비스',b.price.anc):''}${b.price.bundle?row('스마트 번들',-b.price.bundle,1):''}${b.price.promo?row('프로모션 할인',-b.price.promo,1):''}${b.price.coupon?row('쿠폰',-b.price.coupon,1):''}${b.price.card?row('카드 결제 할인',-b.price.card,1):''}${b.extra?row('추가 결제',b.extra):''}<div class="row" style="border-top:1px solid var(--ink);margin-top:8px;padding-top:16px"><span style="font-weight:700">총 결제 금액</span><b style="font:800 22px AeroK,SUIT">${won(b.price.total+(b.extra||0))}</b></div>${b.refund!=null?row('환불 예정 금액',b.refund):''}</div>
  ${(()=>{const dst=b.segs.map(x=>x.t);const L=PARTNER_CPN.filter(c=>[].concat(c.w).some(w=>dst.includes(w)));return ok&&L.length?`<div class="card box"><h3>제휴 쿠폰</h3>${L.map(c=>`<div class="li"><div class="t"><b>${c.n}</b><small>${c.d}</small></div><button class="btn xs line" data-cpn="${c.id}">${c.v} · 쿠폰 열기</button></div>`).join('')}<p class="tiny" style="margin-top:8px">시연용 가상 제휴 쿠폰입니다. 쿠폰 화면은 탑승 7일 전부터 열 수 있습니다.</p></div>`:''})()}
  <div class="card box"><h3>변경 이력</h3>${(b.history||[]).map(h=>`<div class="row"><span>${h.m}</span><span class="tiny">${new Date(h.t).toLocaleString('ko-KR',{dateStyle:'short',timeStyle:'short'})}</span></div>`).join('')}</div></div></div>`;
}
function bManage(pnr){const b=bookings.find(x=>x.pnr===pnr);if(!b)return;
  $$('[data-act]').forEach(a=>a.onclick=()=>({ck:()=>go('#/checkin/'+pnr),seat:()=>mSeat(b),bag:()=>mBag(b),chg:()=>mChange(b),bid:()=>mBid(b),svc:()=>mSvc(b),apis:()=>mApis(b),contact:()=>mContact(b),rc:()=>receipt(b),cert:()=>receipt(b,'cert'),cal:()=>calLinks(b),cxl:()=>mCancel(b)})[a.dataset.act]());
  $$('[data-cpn]').forEach(x=>x.onclick=()=>{const c=PARTNER_CPN.find(y=>y.id===x.dataset.cpn);const code=`GT${b.pnr}${c.id.slice(0,2).toUpperCase()}${String(hash(b.pnr+c.id)%10000).padStart(4,'0')}`;let qr='';try{const q=qrcode(0,'M');q.addData(code);q.make();qr=q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){}
   sheet(`<div class="sh-h"><h3>${c.n}</h3></div><div class="sh-b" style="text-align:center"><div class="qr" style="max-width:220px;margin:8px auto">${qr}</div><b class="en" style="font-size:18px;letter-spacing:.06em">${code}</b><p class="tiny" style="margin-top:8px">${b.pax[0].last} ${b.pax[0].first} · ${c.v}</p><p class="tiny" style="margin-top:12px;text-align:left">${c.d}. 여권과 함께 제시해 주십시오. 캡처한 화면은 쓸 수 없습니다.</p><p class="tiny" style="text-align:left;color:var(--ink-4)">※ 브랜드 시연용 가상 제휴 쿠폰으로 실제 사용할 수 없습니다.</p></div>`,'sm')})}
const hist=(b,m)=>{b.history.push({t:nowStamp(),m});saveB();route()};
async function mSeat(b){
  let si=0,pi=b.pax.findIndex(p=>p.type!=='유아');const seats=JSON.parse(JSON.stringify(b.seats));
  const pr=sheet('좌석 변경',`<div class="chips" id="msS" style="margin-bottom:8px">${b.segs.map((s,i)=>`<button data-s="${i}" class="${i?'':'on'}">${s.f} → ${s.t}</button>`).join('')}</div><div class="chips" id="msP" style="margin-bottom:12px"></div><div class="smap" id="msM" style="max-height:52vh"></div>`,`<div style="flex:1.4;display:flex;align-items:center" class="tiny" id="msI"></div><button class="btn dark" data-v="ok">저장</button>`,'wide');
  const draw=()=>{const s=b.segs[si];seats[si]=seats[si]||{};const ck=b.checkin[si]&&Object.keys(b.checkin[si]).length;$('#msP').innerHTML=b.pax.map((p,i)=>p.type==='유아'?'':`<button data-p="${i}" class="${i===pi?'on':''}">${p.last} · ${seats[si][i]||'미지정'}</button>`).join('');
    $('#msM').innerHTML=seatMap(s.no,s.date,s.k,seats[si],pi);if(innerWidth<=860)fitPlane($('#msM'));const sh=rinfo(fno(s.no)).sh;const add=Object.entries(seats[si]).reduce((a,[k,v])=>a+(v!==(b.seats[si]||{})[k]?seatPrice(v,s.k,sh):0),0);
    $('#msI').textContent=ck?'체크인 후에는 공항 카운터에서만 바꿀 수 있습니다.':add?`추가 결제 ${won(add)}`:'추가 요금 없음';
    $$('#msP button').forEach(x=>x.onclick=()=>{pi=+x.dataset.p;draw()});if(!ck)$$('#msM .st:not([disabled])').forEach(x=>x.onclick=()=>{const id=x.dataset.seat;if(Object.entries(seats[si]).some(([k,v])=>v===id&&+k!==pi))return toast('일행이 선택한 좌석입니다.');seats[si][pi]=id;draw()});
    const t=$(`#msM .st.${s.k[0]==='P'?'p':'fz'}`);t&&($('#msM').scrollTop=t.offsetTop-80)};
  setTimeout(()=>{$$('#msS button').forEach(x=>x.onclick=()=>{si=+x.dataset.s;$$('#msS button').forEach(y=>y.classList.toggle('on',y===x));draw()});draw()},40);
  if(await pr==='ok'){let add=0;b.segs.forEach((s,i)=>{const sh=rinfo(fno(s.no)).sh;Object.entries(seats[i]||{}).forEach(([k,v])=>{if(v!==(b.seats[i]||{})[k])add+=seatPrice(v,s.k,sh)})});if(add){await loading(`${won(add)} 결제 중`,900);b.extra=(b.extra||0)+add}b.seats=seats;hist(b,'좌석 변경'+(add?` (${won(add)})`:''));toast('좌석을 변경했습니다.')}
}
async function mBag(b){
  const bags=JSON.parse(JSON.stringify(b.bags));
  const pr=sheet('수하물 추가',b.segs.map((s,si)=>{const sh=rinfo(fno(s.no)).sh;bags[si]=bags[si]||{};return `<p style="font-weight:800;margin:12px 0 0">${s.no} ${s.f} → ${s.t} <span class="tiny">5kg당 ${won(bagUnit(sh))}</span></p>`+b.pax.map((p,pi)=>p.type==='유아'?'':`<div class="prow"><b>${p.last} ${p.first}</b><div class="stepper"><button data-ab="${si}-${pi}" data-d="-5" aria-label="빼기">${I('minus','sm')}</button><span class="num" id="ab${si}-${pi}">${bags[si][pi]||0}kg</span><button data-ab="${si}-${pi}" data-d="5" aria-label="더하기">${I('plus','sm')}</button></div></div>`).join('')}).join('')+`<p class="tiny" style="margin-top:12px">이미 결제한 수하물은 줄일 수 없습니다.</p>`,`<button class="btn dark" data-v="ok">결제하고 추가</button>`);
  setTimeout(()=>$$('[data-ab]').forEach(x=>x.onclick=()=>{const[si,pi]=x.dataset.ab.split('-').map(Number);const min=(b.bags[si]||{})[pi]||0;bags[si][pi]=Math.max(min,Math.min(30,(bags[si][pi]||0)+ +x.dataset.d));$(`#ab${si}-${pi}`).textContent=bags[si][pi]+'kg'}),40);
  if(await pr==='ok'){let add=0;b.segs.forEach((s,si)=>{const sh=rinfo(fno(s.no)).sh;Object.entries(bags[si]||{}).forEach(([k,v])=>add+=(v-((b.bags[si]||{})[k]||0))/5*bagUnit(sh))});if(!add)return;await loading(`${won(add)} 결제 중`,900);b.extra=(b.extra||0)+add;b.bags=bags;hist(b,`수하물 추가 (${won(add)})`);toast('수하물을 추가했습니다.')}
}
async function mChange(b){
  let si=0,pick=null;const n=b.pax.filter(p=>p.type!=='유아').length;
  const pr=sheet('여정 변경',`<div class="chips" id="cgS" style="margin-bottom:12px">${b.segs.map((s,i)=>`<button data-s="${i}" class="${i?'':'on'}">${s.no} ${s.f} → ${s.t}</button>`).join('')}</div><div id="cgB"></div>`,`<div style="flex:1.4" id="cgT" class="tiny"></div><button class="btn dark" id="cgOk">변경 확정</button>`,'wide');
  const draw=()=>{const s=b.segs[si];const list=[];for(let k=-7;k<=28;k++){const d=addD(s.date,k);if(d<TODAY||(si&&d<b.segs[si-1].date)||(si<b.segs.length-1&&d>b.segs[si+1].date))continue;flightsOn(s.f,s.t,d).forEach(f=>list.push({d,f}))}
    $('#cgB').innerHTML=`<p class="muted" style="margin-bottom:12px">현재 ${s.no} ${fmtDL(s.date)} ${s.d} · ${fareOf(s.k).nm} · 변경 수수료 ${changeFee(s.k)?won(changeFee(s.k))+'/인':'무료'}</p><div class="ds" style="grid-template-columns:repeat(auto-fill,minmax(96px,1fr));grid-auto-flow:row">${list.map(x=>{const np=farePrice(x.f,x.d,s.k),df=Math.max(0,np-s.price);return `<button data-d="${x.d}" data-f="${x.f.no}" class="${x.d===s.date&&x.f.no===s.no?'on':''}" style="border-bottom:1px solid var(--line)"><small>${x.f.no} ${x.f.d}</small><b>${fmtD(x.d)}</b><em>${df?'+'+man(df):'차액 없음'}</em></button>`}).join('')}</div>`;
    $$('#cgB button').forEach(x=>x.onclick=()=>{$$('#cgB button').forEach(y=>y.classList.toggle('on',y===x));const f=fno(x.dataset.f),np=farePrice(f,x.dataset.d,s.k),df=Math.max(0,np-s.price)*n,fee=changeFee(s.k)*n;pick={si,d:x.dataset.d,f,np,cost:df+fee};$('#cgT').innerHTML=`운임 차액 ${won(df)} + 수수료 ${won(fee)}<br><b style="font:800 18px AeroK,SUIT;color:var(--ink)">${won(df+fee)}</b>`})};
  setTimeout(()=>{$$('#cgS button').forEach(x=>x.onclick=()=>{si=+x.dataset.s;pick=null;$('#cgT').innerHTML='';$$('#cgS button').forEach(y=>y.classList.toggle('on',y===x));draw()});draw();$('#cgOk').onclick=()=>{if(!pick)return toast('바꿀 항공편을 선택해 주세요.');closeSheet('ok')}},40);
  if(await pr==='ok'&&pick){if(pick.cost)await loading(`${won(pick.cost)} 결제 중`,1000);const s=b.segs[pick.si],old=`${s.no} ${fmtD(s.date)}`;Object.assign(s,{no:pick.f.no,date:pick.d,d:pick.f.d,a:pick.f.a,o:pick.f.o,m:pick.f.m,price:Math.max(s.price,pick.np)});b.seats[pick.si]={};b.checkin[pick.si]={};b.extra=(b.extra||0)+pick.cost;hist(b,`여정 변경 ${old} → ${s.no} ${fmtD(s.date)}`);toast('여정을 변경했습니다. 좌석을 다시 지정해 주세요.')}
}
async function mBid(b){
  const si=b.segs.findIndex(s=>s.k[0]==='L'&&s.date>=TODAY);if(si<0)return toast('업그레이드 입찰 대상 구간(그릿 라이트, 출발 전)이 없습니다.');const s=b.segs[si];const base=farePrice(fno(s.no),s.date,'PC')-s.price;const n=b.pax.filter(p=>p.type!=='유아').length;const min=Math.round(base*.4/1000)*1000,max=Math.round(base*.85/1000)*1000;let v=Math.round((min+max)/2/1000)*1000;
  const pr=sheet('그릿 프리미엄 업그레이드 입찰',`<p class="p">${s.no} ${s.f}→${s.t} ${fmtD(s.date)} · 출발 24시간 전에 결과를 알려 드립니다. 낙찰되지 않으면 결제되지 않습니다.</p><div style="text-align:center;margin:28px 0 8px"><span class="tiny">1인 입찰 금액</span><div style="font:800 36px AeroK,SUIT" id="bv">${won(v)}</div><div class="tiny" id="bp"></div></div><input type="range" id="br" min="${min}" max="${max}" step="1000" value="${v}" style="width:100%;accent-color:var(--ink)" aria-label="입찰 금액"><div class="row tiny"><span>최소 ${won(min)}</span><span>최대 ${won(max)}</span></div><div class="notice-box" style="margin-top:12px">${I('info','sm')}<span>입찰 금액이 높을수록 낙찰 가능성이 높아집니다. 탑승객 ${n}명 모두 함께 업그레이드됩니다.</span></div>`,`<button class="btn dark" data-v="ok">입찰하기</button>`,'sm');
  setTimeout(()=>{const u=()=>{v=+$('#br').value;$('#bv').textContent=won(v);const pct=(v-min)/(max-min);$('#bp').textContent=`예상 낙찰 가능성 ${pct>.7?'높음':pct>.35?'보통':'낮음'} · 총 ${won(v*n)}`};$('#br').oninput=u;u()},40);
  if(await pr==='ok'){b.bid={si,v,st:'입찰 접수'};hist(b,`${s.no} 업그레이드 입찰 ${won(v)}/인`);toast('입찰을 접수했습니다.')}
}
async function mSvc(b){
  const opts=['휠체어 지원','유아 요람','반려동물 동반 (기내)','혼자 여행하는 어린이','임산부 지원','시각·청각 지원'];const cur=b.svc||[];
  const pr=sheet('특별 서비스 신청',`<div style="display:flex;flex-direction:column;gap:12px">${opts.map(o=>`<label class="ck"><input type="checkbox" class="sv" value="${o}" ${cur.includes(o)?'checked':''}> ${o}</label>`).join('')}</div><div class="fd" style="margin-top:20px"><label for="svm">요청 사항</label><textarea id="svm" placeholder="필요한 도움을 자세히 적어 주십시오."></textarea></div><p class="tiny" style="margin-top:8px">출발 48시간 전까지 신청해야 합니다. 반려동물·의료 지원은 담당자가 따로 연락드립니다.</p>`,`<button class="btn dark" data-v="ok">신청</button>`);
  setTimeout(()=>{},0);
  let sel=null;document.addEventListener('change',function h(e){if(e.target.classList&&e.target.classList.contains('sv'))sel=$$('.sv:checked').map(x=>x.value);if(!document.querySelector('.sv'))document.removeEventListener('change',h)});
  if(await pr==='ok'){b.svc=sel??cur;if(b.svc.includes('휠체어 지원'))b.pax.forEach(p=>p.assist=true);hist(b,`특별 서비스 신청: ${b.svc.join(', ')||'없음'}`);toast('신청을 접수했습니다.')}
}
async function mApis(b){
  const pr=sheet('여권 정보 (APIS)',b.pax.map((p,i)=>`<p style="font-weight:800;margin:${i?20:0}px 0 8px">${p.last} ${p.first}</p><div class="g2"><div class="fd"><label>여권번호</label><input class="ap_n" data-i="${i}" value="${esc(p.ppn||'')}" autocapitalize="characters"></div><div class="fd"><label>만료일</label><input class="ap_e" data-i="${i}" value="${esc(p.ppexp||'')}" inputmode="numeric" maxlength="8"></div></div>`).join('')+`<p class="tiny" style="margin-top:12px">이름 철자를 고쳐야 하면 고객센터로 문의해 주십시오. 철자 정정은 1회 무료입니다.</p>`,`<button class="btn dark" data-v="ok">저장</button>`);
  let vals=null;const t=setInterval(()=>{if($('.ap_n'))vals=$$('.ap_n').map((x,i)=>[x.value.toUpperCase().trim(),$$('.ap_e')[i].value.trim()]);else clearInterval(t)},200);
  if(await pr==='ok'&&vals){clearInterval(t);if(vals.some(([n,e])=>!/^[A-Z0-9]{8,9}$/.test(n)||!/^\d{8}$/.test(e)))return toast('여권번호와 만료일 형식을 확인해 주세요.');vals.forEach(([n,e],i)=>{b.pax[i].ppn=n;b.pax[i].ppexp=e});hist(b,'여권 정보 수정');toast('여권 정보를 저장했습니다.')}
}
async function mContact(b){
  const pr=sheet('연락처 변경',`<div style="display:flex;flex-direction:column;gap:16px"><div class="fd"><label>이메일</label><input id="ce" type="email" value="${esc(b.contact.email)}"></div><div class="fd"><label>휴대폰</label><input id="cp" inputmode="numeric" maxlength="11" value="${esc(b.contact.phone)}"></div></div>`,`<button class="btn dark" data-v="ok">저장</button>`,'sm');
  let v=null;const t=setInterval(()=>{if($('#ce'))v=[$('#ce').value.trim(),$('#cp').value.trim()];else clearInterval(t)},200);
  if(await pr==='ok'&&v){clearInterval(t);if(!/^\S+@\S+\.\S+$/.test(v[0])||!/^01\d{8,9}$/.test(v[1]))return toast('연락처 형식을 확인해 주세요.');b.contact={email:v[0],phone:v[1]};hist(b,'연락처 변경');toast('연락처를 변경했습니다.')}
}
async function mCancel(b){
  const n=b.pax.filter(p=>p.type!=='유아').length;let fee=0;b.segs.forEach(s=>fee+=(s.k==='LS'?s.price:refundFee(s.k))*n);const paid=b.price.total+(b.extra||0);const pen=Math.round((b.price.anc-b.price.bundle)*.3);const ref=Math.max(0,paid-fee-pen);
  const r=await sheet('예약 취소',`<p class="p">취소하면 아래 금액이 환불됩니다. 취소한 예약은 되돌릴 수 없습니다.</p><div style="margin-top:12px">${row('총 결제 금액',paid)}${row('환불 수수료',-fee,1)}${pen?row('부가서비스 취소 수수료 30%',-pen,1):''}<div class="row" style="border-top:1px solid var(--ink);margin-top:8px;padding-top:16px"><span style="font-weight:700">환불 예정 금액</span><b style="font:800 22px AeroK,SUIT">${won(ref)}</b></div></div><p class="tiny" style="margin-top:12px">라이트 세이버는 운임을 환불하지 않고 세금·유류할증료만 돌려 드립니다. 환불은 3~7영업일 안에 결제 수단으로 처리됩니다.</p>`,`<button class="btn line" data-x>돌아가기</button><button class="btn danger" data-v="ok">예약 취소</button>`,'sm');
  if(r==='ok'){await loading('취소하고 있습니다',900);b.status='cancelled';b.refund=ref;hist(b,`예약 취소 · 환불 ${won(ref)}`);toast('예약을 취소했습니다.')}
}

/* check-in */
function ciWin(s){const dep=depUTC(s),now=Date.now();return {open:now>=dep-24*36e5&&now<=dep-60*6e4,before:now<dep-24*36e5,h:Math.ceil((dep-24*36e5-now)/36e5)}}
let demoOpen=store.get('demoOpen',false);
function vCheckinHome(){const up=upcoming();
  return `<div class="page">${ph('체크인 · 모바일 탑승권','출발 24시간 전부터 1시간 전까지 온라인 체크인할 수 있습니다.',['홈','체크인·탑승'])}<div class="wrap" style="max-width:960px;padding-top:32px"><div class="card box">${lookupForm('checkin')}</div>
  <div class="feats">${[['qr','모바일 탑승권','바코드·NFC 겸용 패스. NFC는 도산국제공항 탑승구와 면세점 결제에서만 쓸 수 있습니다.'],['bag-drop','셀프 백드랍','체크인 후 도산국제공항 제1터미널 셀프 백드랍에서 탑승권을 스캔해 수하물을 맡기십시오.'],['check-in','미주 노선 카운터 발권','LAX·SFO·EWR은 카운터에서 발권하면 모바일 탑승권이 자동 발급됩니다.']].map(([i,t,d])=>`<div>${I(i)}<b>${t}</b><small>${d}</small></div>`).join('')}</div>
  ${up.length?`<h3 style="font-size:18px;font-weight:800;margin:40px 0 8px">다가오는 여정</h3>`+up.map(b=>`<a class="card box" href="#/checkin/${b.pnr}" style="display:flex;justify-content:space-between;align-items:center;margin-top:12px"><span><b class="en" style="letter-spacing:.1em">${b.pnr}</b> · ${b.segs[0].no} ${b.segs[0].f} → ${b.segs[0].t}<br><span class="tiny">${fmtDL(b.segs[0].date)} ${b.segs[0].d}</span></span>${I('chevron-right')}</a>`).join(''):''}</div></div>`}
function vCheckin(pnr){
  const b=bookings.find(x=>x.pnr===pnr);if(!b||b.status!=='confirmed')return `<div class="page"><div class="wrap empty">${I('alert')}<p>체크인할 수 있는 예약이 없습니다.</p><a class="btn s dark" href="#/checkin" style="margin-top:16px">다시 조회</a></div></div>`;
  return `<div class="page">${ph('체크인',`예약번호 ${pnr}`,['홈','체크인·탑승','체크인'])}<div class="wrap" style="max-width:960px;padding-top:32px">
  <label class="ck notice-box" style="margin-bottom:16px"><input type="checkbox" id="demo" ${demoOpen?'checked':''}> 시연 모드: 출발 24시간 전이 아니어도 체크인 창을 엽니다.</label>
  ${b.segs.map((s,si)=>{const us=AP[s.f].us||AP[s.t].us,w=ciWin(s),done=b.checkin[si]&&Object.keys(b.checkin[si]).length;let a;
   if(s.date<TODAY)a='<span class="tag">탑승 완료 구간</span>';else if(done)a=`<a class="btn dark" href="#/pass/${pnr}/${si}/${b.pax.findIndex(p=>p.type!=='유아')}">${I('qr','sm')} 탑승권 보기</a>`;else if(us)a=`<div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end"><span class="tag warn">카운터 발권 필요</span><button class="btn xs line" data-ctr="${si}">카운터 발권 완료 처리 (시연)</button></div>`;else if(w.open||demoOpen)a=`<button class="btn pri" data-ci="${si}">체크인</button>`;else a=`<span class="tag">${w.before?`체크인 오픈까지 ${w.h>48?Math.ceil(w.h/24)+'일':w.h+'시간'}`:'체크인 마감'}</span>`;
   return `<div class="card box"><div style="display:flex;justify-content:space-between;gap:16px;align-items:center;flex-wrap:wrap"><div><span class="tag dark">${s.no}</span><div class="en" style="font-size:22px;font-weight:800;margin-top:8px">${s.f} → ${s.t}</div><p class="tiny">${fmtDL(s.date)} ${s.d} 출발 · ${AP[s.f].n} ${AP[s.f].term}</p>${us?`<p class="tiny" style="margin-top:8px;max-width:520px">미국 노선은 여권·ESTA 확인을 위해 온라인 체크인을 제공하지 않습니다. 출발 3시간 전까지 그릿에어 카운터(${AP.DSN.term} H구역)를 방문해 주십시오.</p>`:''}</div>${a}</div></div>`}).join('')}</div></div>`;
}
function bCheckin(pnr){
  const b=bookings.find(x=>x.pnr===pnr);if(!b)return;
  $('#demo')&&($('#demo').onchange=e=>{demoOpen=e.target.checked;store.set('demoOpen',demoOpen);route()});
  $$('[data-ctr]').forEach(x=>x.onclick=async()=>{const si=+x.dataset.ctr;await loading('카운터 발권 정보를 받고 있습니다',900);autoSeat(b,si);b.checkin[si]={};b.pax.forEach((p,i)=>b.checkin[si][i]=true);b.counter[si]=true;hist(b,`${b.segs[si].no} 카운터 발권 · 모바일 탑승권 발급`);toast('카운터 발권이 완료되어 모바일 탑승권이 발급되었습니다.')});
  $$('[data-ci]').forEach(x=>x.onclick=()=>{const si=+x.dataset.ci,s=b.segs[si];
    sheet(`${s.no} 체크인`,`<p class="p">체크인할 탑승객을 선택하십시오.</p>${b.pax.map((p,i)=>`<label class="ck" style="padding:14px 0;border-bottom:1px solid var(--line)"><input type="checkbox" class="cip" value="${i}" checked> ${p.last} ${p.first} · ${p.type} · 좌석 ${(b.seats[si]||{})[i]||(p.type==='유아'?'보호자 동반':'자동 배정')}</label>`).join('')}<p style="font-weight:800;margin:20px 0 8px">위험물 안내</p><div class="g3">${[['power-bank','보조배터리 위탁 금지'],['liquids','100ml 초과 액체 기내 반입 금지'],['prohibited','인화성·폭발성 물질 금지']].map(([i,t])=>`<div class="card" style="padding:16px;text-align:center">${I(i,'lg')}<p class="tiny" style="margin-top:8px">${t}</p></div>`).join('')}</div><label class="ck" style="margin-top:16px"><input type="checkbox" id="ciAg"> 위험물 운송 제한과 탑승 마감(출발 15분 전)을 확인했습니다.</label>`,`<button class="btn pri" id="ciGo">체크인 완료</button>`);
    setTimeout(()=>{$('#ciGo').onclick=async()=>{if(!$('#ciAg').checked)return toast('안내 내용을 확인해 주세요.');const sel=$$('.cip:checked').map(c=>+c.value);if(!sel.length||sel.every(i=>b.pax[i].type==='유아'))return toast('성인·소아 탑승객을 선택해 주세요.');closeSheet();await loading('탑승권을 발급하고 있습니다',1000);autoSeat(b,si);b.checkin[si]=b.checkin[si]||{};sel.forEach(i=>b.checkin[si][i]=true);b.history.push({t:nowStamp(),m:`${s.no} 온라인 체크인`});saveB();go(`#/pass/${pnr}/${si}/${sel.find(i=>b.pax[i].type!=='유아')}`)}},40)});
}
function autoSeat(b,si){const s=b.segs[si];b.seats[si]=b.seats[si]||{};const isP=s.k[0]==='P',rows=isP?PROWS:LROWS.filter(r=>!EXIT.includes(r)).reverse(),cols=(isP?PCOL:LCOL).filter(Boolean),used=Object.values(b.seats[si]);b.pax.forEach((p,i)=>{if(p.type==='유아'||b.seats[si][i])return;o:for(const r of rows)for(const c of cols){const id=r+c;if(seatExists(r,c)&&!isTaken(s.no,s.date,id)&&!used.includes(id)){b.seats[si][i]=id;used.push(id);break o}}})}

/* boarding pass */
const MON='JANFEBMARAPRMAYJUNJULAUGSEPOCTNOVDEC';
function vPass(pnr,si,pi){
  const b=bookings.find(x=>x.pnr===pnr);si=+si;pi=+pi;if(!b||!b.checkin[si])return redirectHome();
  const s=b.segs[si],p=b.pax[pi],list=b.pax.map((x,i)=>[x,i]).filter(([x,i])=>b.checkin[si][i]&&x.type!=='유아');
  const seat=(b.seats[si]||{})[pi]||'—',z=zoneOf(seat,p.assist),P=s.k[0]==='P',sh=rinfo(fno(s.no)).sh,[h,m]=s.d.split(':').map(Number),bt=h*60+m-(sh?40:50),ct=h*60+m-15;
  const t=v=>`${pad(Math.floor(((v%1440)+1440)%1440/60))}:${pad(((v%60)+60)%60)}`;const gate=s.date<=addD(TODAY,1)?gateOf(s):'TBA';const seq=String(1+hash(pnr+si+pi)%280).padStart(3,'0');const inf=b.pax.find((x,i)=>x.type==='유아'&&b.checkin[si][i]);
  return `<div class="page" style="background:var(--bg);min-height:100vh">${ph('모바일 탑승권',`${s.no} · ${fmtDL(s.date)}`,['홈','체크인·탑승','탑승권'])}<div class="wrap bpw"><div>
  ${list.length>1?`<div class="paxs chips">${list.map(([x,i])=>`<a class="btn xs ${i===pi?'dark':'line'}" href="#/pass/${pnr}/${si}/${i}" style="flex:none;border-radius:16px">${x.last} ${x.first}</a>`).join('')}</div>`:''}
  ${b.segs.length>1?`<div class="chips bp-segs" style="margin-bottom:12px">${b.segs.map((x,k)=>b.checkin[k]?`<a class="btn xs ${k===si?'dark':'line'}" href="#/pass/${pnr}/${k}/${pi}"><span class="num">${fmtD(x.date)}</span> ${x.f}→${x.t}</a>`:`<span class="btn xs line" aria-disabled="true" style="opacity:.5">${fmtD(x.date)} ${x.f}→${x.t} · 체크인 전</span>`).join('')}</div>`:''}
  <div class="bp ${P?'P':''}"><div class="band"></div><div class="top">${WORD()}<small>${b.segs.length>1?`<b class="bp-d num">${si+1}/${b.segs.length} · ${pad(pd(s.date).getMonth()+1)}.${pad(pd(s.date).getDate())}</b> `:''}BOARDING PASS</small></div>
   <div class="bod"><div><b>${s.f}</b><span>${AP[s.f].c}</span></div><div class="pl">${I('plane','lg')}${hm(s.m).replace('시간 ','H ').replace('분','M')}</div><div class="r"><b>${s.t}</b><span>${AP[s.t].c}</span></div></div>
   <div class="tm"><div><span>출발</span>${s.d}</div><div class="r"><span>도착</span>${s.a}${s.o?` +${s.o}`:''}</div></div>
   <div class="k3"><div><small>탑승구 GATE</small><b class="num ${gate==='TBA'?'tba':''}">${gate==='TBA'?'배정 전':gate}</b></div><div><small>탑승 시작 BOARDING</small><b class="num">${t(bt)}</b></div><div class="hl"><small>좌석 SEAT</small><b class="num">${seat}</b></div></div>
   <div class="gd"><div class="nm"><small>Passenger</small><b>${p.last} / ${p.first}${inf?' + INF':''}</b></div><div><small>Flight</small><b class="num">${s.no}</b></div><div><small>Date</small><b class="num">${pad(pd(s.date).getDate())}${MON.substr(pd(s.date).getMonth()*3,3)}</b></div><div><small>Zone</small><b style="color:${ZONE[z][1]}">${z}</b></div><div><small>Class</small><b>${P?'PREM':'LITE'}</b></div><div><small>Close</small><b class="num">${t(ct)}</b></div><div><small>Terminal</small><b>${AP[s.f].term}</b></div><div><small>Seq</small><b class="num">${seq}</b></div><div><small>PNR</small><b class="num">${pnr}</b></div></div>
   <div class="cut"><i></i><i></i></div>
   <div class="bcd"><div class="seg" role="tablist"><button class="on" data-code="qr">바코드</button><button data-code="nfc">NFC${s.f==='DSN'?'':' (도산 전용)'}</button></div><div id="cbx"></div></div>
   <div class="ft"><span>PNR ${pnr}</span><span>ETKT ${b.tk?.[pi]||''}</span></div></div>
   <div class="wal"><button data-w="Apple 지갑">${I('payment','sm')} Apple 지갑에 추가</button><button data-w="Samsung Wallet">${I('payment','sm')} Samsung Wallet</button></div></div>
  <div><div class="card box"><h3>탑승 안내</h3>${row('탑승 시작',0).replace(won(0),t(bt))}${row('탑승 마감',0).replace(won(0),t(ct))}${row('탑승구',0).replace(won(0),gate==='TBA'?'출발 당일 공지':gate)}${row('터미널',0).replace(won(0),AP[s.f].n+' '+AP[s.f].term)}${row('탑승 순서',0).replace(won(0),ZONE[z][0])}<p class="tiny" style="margin-top:8px">도산국제공항은 출발 15분 전 탑승을 마감합니다. 탑승구가 바뀌면 알림톡으로 알려 드립니다.</p></div>
  <div class="card box"><h3>수하물</h3><p class="p">${fareRules(s.k,fno(s.no))[0].l} ${fareRules(s.k,fno(s.no))[0].t}${(b.bags[si]||{})[pi]?` + 추가 ${b.bags[si][pi]}kg`:''}. 체크인을 마쳤다면 셀프 백드랍에서 탑승권을 스캔해 맡기십시오.${P?' 그릿 프리미엄은 전용 카운터와 우선 하기 태그를 이용할 수 있습니다.':''}</p></div>
  <div class="card box"><h3>NFC 이용 안내</h3><p class="p">NFC 탑승권은 도산국제공항 출발편 탑승구와 도산국제공항 면세점 결제 때만 쓸 수 있습니다. 그 밖의 공항과 보안검색대에서는 바코드를 제시해 주십시오.</p></div>
  <div class="notice-box">${I('wifi','sm')}<span>이 기기에 저장된 탑승권입니다. 인터넷이 끊겨도 열립니다. 마지막 업데이트 <b class="num" id="bpUp"></b></span></div></div></div></div>`;
}
function bPass(pnr,si,pi){
  const b=bookings.find(x=>x.pnr===pnr);if(!b)return;si=+si;pi=+pi;const s=b.segs[si],p=b.pax[pi],seat=(b.seats[si]||{})[pi]||'INF';
  const jd=Math.floor((pd(s.date)-new Date(pd(s.date).getFullYear(),0,0))/864e5);
  const bcbp=`M1${(p.last+'/'+p.first).padEnd(20).slice(0,20)}E${pnr} ${s.f}${s.t}GT ${s.no.slice(2).padStart(4,'0')} ${String(jd).padStart(3,'0')}${s.k[0]==='P'?'W':'Y'}${seat.padStart(4,'0')}${String(1+hash(pnr+si+pi)%280).padStart(4,'0')}1000`;
  const draw=k=>{const x=$('#cbx');if(k==='qr'){try{const q=qrcode(0,'M');q.addData(bcbp);q.make();x.innerHTML=`<div class="qr">${q.createSvgTag({cellSize:4,margin:0,scalable:true})}</div><p class="tiny" style="margin-top:12px">화면 밝기를 최대로 올린 뒤 리더기에 대 주십시오. 이 화면에서는 휴대폰이 자동으로 잠기지 않습니다.</p>`}catch(e){x.textContent=bcbp}}
   else x.innerHTML=s.f==='DSN'?`<div class="nfc"><span class="w"></span><span class="w"></span><span class="w"></span><div class="phn"></div></div><p class="tiny" style="margin-top:4px">탑승구 리더기에 휴대폰 뒷면을 가까이 대어 주십시오.<br>도산국제공항 탑승구 · 면세점 결제 전용</p>`:`<div class="empty" style="padding:24px 8px">${I('alert')}<p style="font-size:14px">NFC는 도산국제공항 출발편과<br>도산국제공항 면세점에서만 쓸 수 있습니다.<br>${AP[s.f].c}에서는 바코드를 제시해 주십시오.</p></div>`};
  $$('[data-code]').forEach(x=>x.onclick=()=>{$$('[data-code]').forEach(y=>y.classList.toggle('on',y===x));draw(x.dataset.code)});draw('qr');
  $$('[data-w]').forEach(x=>x.onclick=()=>toast(`${x.dataset.w}에 탑승권(바코드·NFC)을 추가했습니다. (시연)`));
  const n=new Date();$('#bpUp')&&($('#bpUp').textContent=`${pad(n.getMonth()+1)}.${pad(n.getDate())} ${pad(n.getHours())}:${pad(n.getMinutes())}`);
  try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>{window.__wl=l}).catch(()=>{})}catch(e){}
}
