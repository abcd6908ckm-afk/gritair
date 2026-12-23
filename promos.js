/* GRIT AIR — promotions */
const ILL={
 card:(a='#1C4FD8',b='#0B2C8A',t='')=>`<svg viewBox="0 0 220 150" aria-hidden="true"><defs><linearGradient id="cg${a.slice(1)}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><g transform="rotate(-12 110 75)"><rect x="38" y="22" width="150" height="96" rx="10" fill="#fff" opacity=".35" transform="translate(14 10)"/><rect x="38" y="22" width="150" height="96" rx="10" fill="url(#cg${a.slice(1)})"/><rect x="54" y="50" width="26" height="20" rx="4" fill="#E9C46A"/><path d="M54 60h26M67 50v20" stroke="#C9A24A" stroke-width="1.5"/><rect x="54" y="92" width="70" height="6" rx="3" fill="#fff" opacity=".55"/><text x="176" y="40" text-anchor="end" font-family="AeroK,sans-serif" font-weight="800" font-size="11" fill="#fff" opacity=".9">${t}</text><circle cx="160" cy="98" r="9" fill="#fff" opacity=".35"/><circle cx="172" cy="98" r="9" fill="#fff" opacity=".55"/></g></svg>`,
 face:()=>`<svg viewBox="0 0 220 150" aria-hidden="true"><rect x="60" y="14" width="100" height="122" rx="16" fill="#fff"/><g fill="none" stroke="#13306B" stroke-width="4" stroke-linecap="round"><path d="M74 40v-12h12M146 40v-12h-12M74 104v12h12M146 104v12h-12"/></g><circle cx="110" cy="62" r="16" fill="#FFD9BF"/><path d="M84 112c3-18 14-26 26-26s23 8 26 26" fill="#13306B"/><path d="M72 72h76" stroke="#FF6A13" stroke-width="3"/><circle cx="170" cy="40" r="16" fill="#0A8F5B"/><path d="M163 40l5 5 9-10" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 gift:()=>`<svg viewBox="0 0 220 150" aria-hidden="true"><rect x="62" y="58" width="96" height="74" rx="6" fill="#FF6A13"/><rect x="54" y="42" width="112" height="24" rx="5" fill="#FF8A3D"/><rect x="102" y="42" width="16" height="90" fill="#13306B"/><path d="M110 42c-8-22-34-24-34-8 0 10 18 10 34 8zM110 42c8-22 34-24 34-8 0 10-18 10-34 8z" fill="#13306B"/><circle cx="40" cy="40" r="5" fill="#FFB347"/><circle cx="182" cy="30" r="4" fill="#13306B"/><path d="M178 92l8-4M36 100l-8 3" stroke="#FFB347" stroke-width="4" stroke-linecap="round"/></svg>`,
 bag:(t='+5kg')=>`<svg viewBox="0 0 220 150" aria-hidden="true"><rect x="70" y="40" width="80" height="92" rx="12" fill="#13306B"/><rect x="92" y="22" width="36" height="22" rx="6" fill="none" stroke="#13306B" stroke-width="6"/><path d="M94 52v70M126 52v70" stroke="#2C4C8F" stroke-width="5"/><circle cx="84" cy="138" r="6" fill="#13306B"/><circle cx="136" cy="138" r="6" fill="#13306B"/><g transform="rotate(10 160 60)"><rect x="136" y="44" width="58" height="32" rx="6" fill="#FFB347"/><circle cx="146" cy="60" r="4" fill="#fff"/><text x="174" y="66" text-anchor="middle" font-family="AeroK,sans-serif" font-weight="800" font-size="16" fill="#13306B">${t}</text></g></svg>`,
 ticket:(t='20%')=>`<svg viewBox="0 0 220 150" aria-hidden="true"><g transform="rotate(-8 110 75)"><path d="M40 40h140a8 8 0 0 1 8 8v14a13 13 0 0 0 0 26v14a8 8 0 0 1-8 8H40a8 8 0 0 1-8-8V88a13 13 0 0 0 0-26V48a8 8 0 0 1 8-8z" fill="#FF6A13"/><path d="M140 46v58" stroke="#fff" stroke-width="2" stroke-dasharray="4 5" opacity=".7"/><text x="86" y="88" text-anchor="middle" font-family="AeroK,sans-serif" font-weight="800" font-size="36" fill="#fff">${t}</text><text x="162" y="80" text-anchor="middle" font-family="AeroK,sans-serif" font-weight="800" font-size="11" fill="#fff" transform="rotate(90 162 78)">GRIT AIR</text></g></svg>`,
 wifi:()=>`<svg viewBox="0 0 220 150" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M62 82a68 68 0 0 1 96 0"/><path d="M78 98a44 44 0 0 1 64 0"/><path d="M94 114a20 20 0 0 1 32 0"/></g><circle cx="110" cy="128" r="6" fill="#FFB347"/><g transform="translate(150 14) rotate(25)"><rect x="0" y="12" width="40" height="14" rx="2" fill="#93A8D4"/><rect x="14" y="4" width="12" height="30" rx="2" fill="#fff"/><rect x="-24" y="14" width="22" height="10" fill="#93A8D4"/><rect x="42" y="14" width="22" height="10" fill="#93A8D4"/></g></svg>`,
 tv:()=>`<svg viewBox="0 0 220 150" aria-hidden="true"><rect x="40" y="26" width="140" height="90" rx="10" fill="#0B1E5B"/><rect x="48" y="34" width="124" height="74" rx="6" fill="#1F3FA8"/><path d="M100 54v34l28-17z" fill="#fff"/><path d="M90 130h40M110 116v14" stroke="#0B1E5B" stroke-width="6" stroke-linecap="round"/><g fill="#FFB347"><circle cx="34" cy="30" r="4"/><circle cx="190" cy="20" r="3"/><circle cx="196" cy="110" r="4"/></g></svg>`,
 cap:()=>`<svg viewBox="0 0 220 150" aria-hidden="true"><path d="M110 30l80 30-80 30-80-30z" fill="#13306B"/><path d="M66 74v28c0 12 20 22 44 22s44-10 44-22V74l-44 16z" fill="#2C4C8F"/><path d="M182 62v40" stroke="#FF6A13" stroke-width="4"/><circle cx="182" cy="106" r="7" fill="#FF6A13"/></svg>`,
 family:()=>`<svg viewBox="0 0 220 150" aria-hidden="true"><g fill="#13306B"><circle cx="66" cy="50" r="16"/><path d="M40 126c0-26 12-44 26-44s26 18 26 44z"/><circle cx="154" cy="50" r="16"/><path d="M128 126c0-26 12-44 26-44s26 18 26 44z"/></g><g fill="#FF6A13"><circle cx="100" cy="74" r="11"/><path d="M82 126c0-18 8-30 18-30s18 12 18 30z"/><circle cx="126" cy="80" r="9"/><path d="M112 126c0-14 6-24 14-24s14 10 14 24z"/></g></svg>`,
 route:()=>`<svg viewBox="0 0 220 150" aria-hidden="true"><path d="M24 96h172" stroke="#13306B" stroke-width="8" stroke-linecap="round"/><path d="M24 96h172" stroke="#fff" stroke-width="2" stroke-dasharray="1 10"/>${[[24,'우에노'],[62,'닛포리'],[150,'나리타 T2·3'],[196,'나리타 T1']].map(([x,t],i)=>`<circle cx="${x}" cy="96" r="9" fill="#fff" stroke="#13306B" stroke-width="4"/><text x="${x}" y="${i%2?124:76}" text-anchor="middle" font-family="SUIT,sans-serif" font-weight="800" font-size="12" fill="#13306B">${t}</text>`).join('')}<rect x="82" y="24" width="56" height="26" rx="13" fill="#FF6A13"/><text x="110" y="42" text-anchor="middle" font-family="AeroK,SUIT,sans-serif" font-weight="800" font-size="13" fill="#fff">41분</text></svg>`,
};
const ART=(a,cls='')=>{if(!a)return'';if(a.startsWith('img:'))return `<img class="${cls}" src="${a.slice(4)}" alt="" loading="lazy">`;const[,k,arg='']=a.split(':');return `<div class="ill ${cls}">${(ILL[k]||(()=>''))(...arg.split('|').filter(Boolean))}</div>`};
const DEMO_P='이 제휴 프로모션은 그릿에어 브랜드 시연용 가상 예시입니다. 표시된 제휴사와 실제 계약 관계가 없으며 실제 혜택은 제공되지 않습니다.';

/* 유의사항 공통 문구 — 그룹별 [제목, [항목]] */
const N={
 fare:({max,minPax,exPF,lead=3,stack='회원 쿠폰'})=>[
  ['적용 대상',[
   '본 프로모션은 그릿에어 홈페이지 및 모바일 웹에서 직접 구매하신 항공권에 한하여 적용됩니다. 여행사, 온라인 여행 플랫폼, 10인 이상 단체 예약 및 보너스 항공권은 적용 대상에서 제외됩니다.',
   '할인은 항공 운임에만 적용되며, 유류할증료, 공항이용료, 출국납부금, 국제질병퇴치기금, 해외 공항세 및 좌석·수하물·기내식 등 부가서비스 요금은 할인 대상에 포함되지 않습니다.',
   `할인 금액은 탑승객 1인, 1구간 기준 최대 ${max}입니다.${minPax?` 동일 예약 내 성인 및 소아 탑승객이 ${minPax}인 이상인 경우에 한하여 적용되며, 유아(만 2세 미만)는 인원 산정과 할인 대상에서 제외됩니다.`:' 유아(만 2세 미만)는 할인 대상에서 제외됩니다.'}`,
   exPF?'라이트 플렉스 및 프리미엄 플렉스 운임은 할인 대상에서 제외됩니다.':'전 운임 등급에 적용되며, 운임 등급별 수하물·변경·환불 규정은 동일하게 적용됩니다.',
   `항공편 출발 ${lead}일 전까지 구매 및 결제를 완료하신 경우에 한하여 적용됩니다. 결제 기한 경과로 자동 취소된 예약을 다시 구매하시는 경우, 프로모션 종료 또는 할인 좌석 소진 시 할인이 적용되지 않습니다.`]],
  ['할인 좌석 및 운임 표시',[
   '할인 좌석은 노선, 항공편 및 날짜별로 한정 운영되며, 소진 시 별도 고지 없이 조기 마감될 수 있습니다.',
   '홈페이지에 표시되는 운임은 「항공사업법」에 따라 유류할증료와 제세공과금을 포함한 성인 1인 편도 총액입니다. 유류할증료는 발권일 기준으로 적용되며, 발권 이후 변동분은 추가 징수하거나 환급하지 않습니다.',
   '원화 이외의 통화로 표시된 금액은 참고용 환산액이며, 실제 결제는 원화로 진행됩니다. 해외에서 발행된 카드는 카드사 환율 및 해외 결제 수수료가 별도로 부과될 수 있습니다.']],
  ['중복 적용',[
   `프로모션 코드는 예약 1건당 1개만 적용할 수 있으며, 다른 프로모션 코드와 중복 적용되지 않습니다. 단, ${stack}은(는) 함께 사용하실 수 있습니다.`,
   '카드사 결제 할인은 프로모션 코드 할인이 반영된 최종 결제 금액을 기준으로 적용됩니다.']],
  ['변경·취소·환불',[
   '여정(날짜, 편명, 구간)을 변경하시는 경우 변경 시점의 운임과 비교하여 차액 및 변경 수수료가 부과됩니다. 변경 후 여정이 프로모션 탑승 기간 또는 대상 노선을 벗어나는 경우, 할인 전 운임을 기준으로 차액을 산정합니다.',
   '환불 시에는 할인이 적용된 실 결제 운임에서 운임 규정에 따른 환불 수수료를 공제한 금액을 환급해 드리며, 할인 금액은 현금 또는 포인트로 환급되지 않습니다.',
   '일부 탑승객 또는 일부 구간의 취소로 인원·구간 조건을 충족하지 못하게 되는 경우, 잔여 예약의 할인 금액을 재산정하여 그 차액을 환불 금액에서 공제합니다.',
   '운항 취소, 2시간 이상의 지연, 기종 변경에 따른 좌석 등급 하향 등 당사 사유로 여정이 변경되는 경우에는 수수료 없이 변경 또는 전액 환불이 가능하며, 할인 혜택은 그대로 유지됩니다.']],
  ['부정 이용',[
   '재판매를 목적으로 한 대량 구매, 타인 명의 도용, 자동화 프로그램을 이용한 비정상적 반복 예약이 확인되는 경우 「국제여객 운송약관」에 따라 사전 안내 후 예약을 취소할 수 있으며, 이 경우 결제 금액은 전액 환불됩니다.',
   '탑승객 성명은 여권상 영문 성명과 동일해야 하며, 구매하신 항공권은 타인에게 양도할 수 없습니다.']],
  ['기타',[
   '본 프로모션은 항공 당국의 인가 또는 당사 사정에 따라 변경되거나 조기 종료될 수 있습니다. 변경 시 시행 7일 전까지 홈페이지 공지사항을 통해 안내하며, 이미 결제를 완료하신 예약에는 영향을 미치지 않습니다.',
   '프로모션 관련 문의는 그릿에어 고객센터(1688-0108, 매일 08:00~20:00)로 연락해 주시기 바랍니다.']]],
 card:(c)=>[
  ['적용 대상',[
   `${c} 개인 신용카드 및 체크카드로 그릿에어 홈페이지 또는 모바일 웹에서 결제하시는 경우에 한하여 적용됩니다. 법인·기업카드, 기프트·선불카드 및 본인 회원이 아닌 가족카드는 제외됩니다.`,
   '간편결제 서비스에 등록된 카드로 결제하시는 경우에는 할인이 적용되지 않으며, 결제 수단에서 해당 카드를 직접 선택하셔야 합니다.',
   '할인 기준 금액은 항공 운임, 유류할증료, 제세공과금 및 부가서비스 요금을 합산한 최종 결제 금액이며, 프로모션 코드 및 쿠폰 할인액을 먼저 차감하여 산정합니다.']],
  ['할인 횟수 및 한도',[
   '행사 기간 중 카드 회원 1인(실명 기준)당 1회에 한하여 적용되며, 동일 회원이 여러 장의 카드로 결제하시는 경우에도 1회로 간주합니다.',
   '하나의 예약을 분할 결제하시거나 두 장 이상의 카드로 나누어 결제하시는 경우에는 할인이 적용되지 않습니다.',
   '카드사 할인 예산 소진 시 행사 기간 중이라도 별도 고지 없이 조기 종료될 수 있습니다.']],
  ['취소 및 환불',[
   '전체 취소 시에는 할인 금액을 제외한 실 결제 금액이 취소됩니다.',
   '부분 취소로 잔여 결제 금액이 할인 기준 금액에 미달하는 경우, 기존 할인 금액과 변경된 기준의 할인 금액 간 차액을 공제한 후 환불해 드립니다.',
   '결제 취소 시 할인 횟수는 복원되지 않습니다. 다만 당사 사유로 운항이 취소된 경우에는 다시 적용받으실 수 있습니다.']],
  ['기타',[
   '무이자 할부, 포인트 적립 등 카드사 자체 혜택은 카드사 기준에 따르며, 그릿에어 결제 할인과는 별도로 운영됩니다.',
   '결제 할인 금액은 카드 이용대금 명세서에 할인 후 금액으로 청구되며, 영수증 및 탑승 확인서에도 할인 후 금액이 표시됩니다.']]],
 coupon:(p,{where,valid,id='여권'})=>[
  ['쿠폰 발급',[
   `그릿에어 ${where} 노선 항공권을 구매하신 고객께는 출발 7일 전부터 [나의 예약 › 제휴 쿠폰]에서 쿠폰을 확인하실 수 있습니다. 예약을 취소하시는 경우 쿠폰도 함께 소멸됩니다.`,
   `쿠폰은 탑승객 1인당 1매가 발급되며, ${valid} 사용하실 수 있습니다. 유효기간이 경과한 쿠폰은 재발급되지 않습니다.`]],
  ['사용 방법',[
   `${p} 직원에게 쿠폰 화면(바코드)과 ${id}을(를) 함께 제시해 주시기 바랍니다. 쿠폰에 기재된 성명과 ${id}상의 성명이 일치해야 합니다.`,
   '쿠폰 화면을 캡처한 이미지나 인쇄물은 사용하실 수 없습니다.',
   '쿠폰은 현금으로 교환하거나 잔액을 환급받으실 수 없으며, 타인에게 양도하거나 판매하실 수 없습니다.']],
  ['책임 및 문의',[
   `쿠폰으로 구매하신 상품 및 서비스의 품질, 교환 및 환불은 ${p}의 정책에 따르며, 그릿에어는 이에 대한 책임을 지지 않습니다.`,
   `${p}의 영업시간, 참여 매장 및 할인 조건은 현지 사정에 따라 사전 고지 없이 변경될 수 있습니다.`,
   '쿠폰 사용 과정에서 그릿에어는 제휴사에 고객의 회원 정보를 제공하지 않으며, 사용 여부는 쿠폰 번호로만 확인합니다.']]],
};
const EVENTS=[
 {id:'firstgrit',cat:'할인',title:'두근두근 첫 그릿플라이트',period:['2026.12.12','2027.01.31'],code:'FIRSTGRIT',
  thumb:{l1:'두근두근',l2:'첫 그릿플라이트',bg:'#E8EDF6',art:'img:img/kv_first_w.jpg'},
  hero:{bg:'#13306B',kick:'취항 기념',big:['첫 그릿플라이트','운임 20% 할인'],sub:'코드 FIRSTGRIT 입력 · 2027년 3월 31일 탑승분까지',art:'img/kv_first_w.jpg'},
  tiersTitle:'할인 내용',tiers:[['그릿 라이트 세이버·클래식','20%','1인 1구간 최대 15만 원'],['그릿 프리미엄 클래식','20%','1인 1구간 최대 15만 원']],
  info:[['예매 기간','2026.12.12(토) ~ 2027.01.31(일) 23:59'],['탑승 기간','2027.01.08(금) ~ 2027.03.31(수)'],['대상 노선','그릿에어 전 노선 (편도·왕복·다구간)'],['대상 승객','성인, 소아 (유아 제외)']],
  steps:['예매 화면 아래 [프로모션 코드]란에 FIRSTGRIT 입력','탑승 기간 안의 날짜로 항공편 조회','결제 화면 요금 내역에서 할인 금액 확인'],cta:['코드 적용 후 예매하기','code'],
  notes:N.fare({max:'150,000원',exPF:1})},
 {id:'samsung',cat:'결제 혜택',partner:'삼성카드',logo:'img/logo_samsungcard_w.png',title:'삼성카드 결제 시 최대 12만 원 즉시 할인',period:['2026.12.12','2027.01.31'],
  thumb:{l1:'삼성카드 결제 시',l2:'최대 12만 원 할인',bg:'#E6ECFB',art:'img:img/kv_samsung_w.jpg'},
  hero:{bg:'#1A47D6',kick:'GRIT AIR × 삼성카드',big:['삼성카드 결제 시','최대 12만 원 할인'],sub:'결제 총액에 따라 바로 할인됩니다',art:'img/kv_samsung_w.jpg'},
  tiersTitle:'결제 금액별 즉시 할인',tiers:[['50만 원 이상','3만 원'],['100만 원 이상','6만 원'],['200만 원 이상','12만 원']],
  info:[['결제 기간','2026.12.12(토) ~ 2027.01.31(일) 23:59'],['탑승 기간','제한 없음'],['대상 카드','삼성카드 개인 신용·체크카드'],['이용 방법','결제 화면에서 결제 수단 [삼성카드] 선택']],
  steps:['항공편과 부가서비스 선택','결제 수단에서 [삼성카드] 선택','할인된 금액 확인 후 결제'],cta:['항공권 예매하기','book'],
  notes:N.card('삼성카드'),pnotes:{t:'삼성카드 유의사항',items:['상환 능력에 비해 신용카드 사용액이 과도할 경우 개인신용평점이 하락하실 수 있습니다.','개인신용평점 하락 시 금융거래와 관련된 불이익이 발생하실 수 있습니다.','일정 기간 원리금을 연체할 경우 모든 원리금을 변제할 의무가 발생하실 수 있습니다.','계약을 체결하기 전에 상품설명서와 약관을 반드시 읽어 보시기 바랍니다.','연회비 등 부대 비용은 카드사 홈페이지에서 확인하실 수 있습니다.']}},
 {id:'hyundai',cat:'결제 혜택',partner:'현대카드',logo:'img/logo_hyundaicard_w.png',title:'현대카드 결제 시 최대 7만 원 즉시 할인',period:['2026.12.12','2027.01.31'],
  thumb:{l1:'현대카드 결제 시',l2:'최대 7만 원 할인',bg:'#EBEBEB',art:'img:img/kv_hyundai_w.jpg'},
  hero:{bg:'#141414',kick:'GRIT AIR × 현대카드',big:['현대카드 결제 시','최대 7만 원 할인'],sub:'결제 총액에 따라 바로 할인됩니다',art:'img/kv_hyundai_w.jpg'},
  tiersTitle:'결제 금액별 즉시 할인',tiers:[['40만 원 이상','1만 5천 원'],['80만 원 이상','3만 5천 원'],['150만 원 이상','7만 원']],
  info:[['결제 기간','2026.12.12(토) ~ 2027.01.31(일) 23:59'],['대상 카드','현대카드 개인 신용카드 (체크카드 제외)'],['이용 방법','결제 화면에서 결제 수단 [현대카드] 선택']],
  steps:['항공편 선택','결제 수단에서 [현대카드] 선택','할인된 금액 확인 후 결제'],cta:['항공권 예매하기','book'],
  notes:[...N.card('현대카드'),['중복 적용',['삼성카드 결제 할인과 중복 적용되지 않습니다.']]],pnotes:{t:'현대카드 유의사항',items:['상환 능력에 비해 신용카드 사용액이 과도할 경우 개인신용평점이 하락하실 수 있습니다.','일정 기간 원리금을 연체할 경우 모든 원리금을 변제할 의무가 발생하실 수 있습니다.','계약을 체결하기 전에 상품설명서와 약관을 반드시 읽어 보시기 바랍니다.']}},
 {id:'skyliner',cat:'제휴',partner:'케이세이 전철',demo:1,route:'NRT',title:'케이세이 스카이라이너 승차권 할인',period:['2026.12.12','2027.06.30'],
  thumb:{l1:'나리타에서 우에노까지 41분',l2:'스카이라이너 할인',bg:'#E5ECF5',art:'img:img/skyliner.jpg'},
  hero:{bg:'#0D2D6C',kick:'GRIT AIR × 케이세이 전철',big:['스카이라이너','편도 1,900엔'],sub:'도쿄/나리타 노선 탑승객 승차권 할인',art:'img/skyliner.jpg'},
  tiersTitle:'승차권 할인',tiers:[['편도','1,900엔','정가 2,300엔'],['왕복','3,700엔','정가 4,480엔']],map:'skyliner',
  info:[['구간','나리타공항(T1) · 공항제2빌딩(T2/3) ↔ 닛포리 ↔ 케이세이 우에노'],['소요 시간','나리타공항 → 닛포리 최단 36분, 케이세이 우에노 41분'],['대상','도쿄/나리타 노선 그릿에어 탑승객'],['교환 장소','나리타공항역·공항제2빌딩역 케이세이 여행 센터 (08:00~19:00)']],
  steps:['[나의 예약 > 제휴 쿠폰]에서 스카이라이너 교환권 확인','케이세이 여행 센터에서 교환권과 여권 제시','지정석 승차권 수령 후 탑승'],cta:['도쿄 항공권 보기','route'],
  notes:[...N.coupon('케이세이 전철',{where:'도쿄/나리타',valid:'나리타공항 도착일을 포함해 7일 안에'}),['승차권',['스카이라이너는 전 좌석 지정석입니다. 원하는 열차가 매진되면 다음 열차를 이용해야 합니다.','교환한 승차권은 열차 출발 전까지 케이세이 전철 규정에 따라 변경할 수 있으며, 환불할 때는 케이세이 전철의 수수료를 뺍니다.','열차 운행 시간은 현지 사정에 따라 바뀔 수 있습니다.']]],
  pnotes:{t:'케이세이 전철 유의사항',items:['교환권 1장으로 승차권 1매만 받으실 수 있습니다.','아동 운임은 이 할인 대상이 아닙니다.']}},
{id:'guam',cat:'취항',route:'GUM',title:'서울/도산 – 괌 신규 취항',period:['2026.12.13','2027.02.11'],
  thumb:{l1:'괌 신규 취항',l2:'1월 29일 매일 운항',bg:'#DDF2F4',art:'img:img/guam.jpg'},
  hero:{bg:'#0B5C6B',kick:'2027.01.29 신규 취항',big:['서울/도산 – 괌','매일 20:40 출발'],sub:'취항 후 2주간 탑승분 운임 20% 자동 할인',art:'img/guam.jpg'},
  tiersTitle:'운항 시간 (현지 시각)',tiers:[['GT301','20:40 → 02:05⁺¹','서울/도산 → 괌'],['GT302','03:30 → 07:10','괌 → 서울/도산']],
  info:[['운항','2027년 1월 29일부터 매일 1회 (B787-9)'],['할인','2027.01.29 ~ 02.11 탑승분 운임 20% (검색 결과에 자동 반영)'],['입국 서류','전자여행허가(ESTA) 또는 괌-북마리아나 전자여행허가(G-CNMI ETA)']],cta:['괌 항공권 보기','route'],
  notes:[['입국 및 탑승 수속',['괌은 미국령으로, 탑승 전 전자여행허가(ESTA 또는 G-CNMI ETA)를 반드시 취득하셔야 합니다. 서류 미비로 탑승이 거절되는 경우의 취소는 일반 환불 규정을 따릅니다.','미국령 노선은 공항 카운터에서 여행 서류를 확인한 후 탑승권을 발급하오니, 출발 3시간 전까지 카운터로 와 주시기 바랍니다.']],...N.fare({max:'제한 없음'}).slice(1)]},
 {id:'roppongi',cat:'제휴',partner:'도쿄 시티뷰',demo:1,route:'NRT',title:'롯폰기 힐즈 전망대 입장권 20% 할인',period:['2027.01.08','2027.06.30'],
  thumb:{l1:'롯폰기 힐즈 전망대',l2:'입장권 20% 할인',bg:'#E3ECF5',art:'img:img/roppongi.jpg'},
  hero:{bg:'#1D3557',kick:'GRIT AIR × 도쿄 시티뷰',big:['롯폰기 힐즈 전망대','입장권 20% 할인'],sub:'해발 250m 모리타워 52층 · 도쿄/나리타 노선 탑승객 전용',art:'img/roppongi.jpg'},
  tiersTitle:'할인 내용',tiers:[['당일 입장권 (성인)','20%','1인 1매'],['스카이 덱 추가권','10%','기상 상황에 따라 운영']],
  info:[['대상','도쿄/나리타 노선 그릿에어 탑승객'],['사용 기간','일본 도착일로부터 14일 이내'],['위치','롯폰기 힐즈 모리타워 52층 (도쿄 메트로 히비야선 롯폰기역 직결)'],['쿠폰 확인','나의 예약 › 제휴 쿠폰']],
  steps:['[나의 예약 › 제휴 쿠폰]에서 쿠폰 확인','모리타워 3층 매표소에서 쿠폰과 여권 제시','할인된 입장권 수령'],cta:['도쿄 항공권 보기','route'],
  notes:[...N.coupon('도쿄 시티뷰',{where:'도쿄/나리타',valid:'일본 도착일로부터 14일 이내에'}),['시설 이용',['전시회 및 특별 행사 기간에는 입장료가 달라지거나 할인이 제한될 수 있습니다.','스카이 덱은 기상 상황에 따라 예고 없이 운영이 중단될 수 있으며, 이 경우 추가권은 현장에서 환불됩니다.']]]},
 {id:'guamplay',cat:'제휴',partner:'괌플레이',demo:1,route:'GUM',title:'괌플레이 돌핀 크루즈·스노클링 10% 할인',period:['2027.01.29','2027.12.31'],
  thumb:{l1:'괌 돌핀 크루즈',l2:'괌플레이 10% 할인',bg:'#DDF2F4',art:'img:img/guamplay.jpg'},
  hero:{bg:'#0A6E8A',kick:'GRIT AIR × 괌플레이',big:['괌 돌핀 크루즈','10% 할인'],sub:'괌 노선 신규 취항 기념, 탑승객 전용 투어 할인',art:'img/guamplay.jpg'},
  tiersTitle:'할인 내용',tiers:[['돌핀 크루즈 + 스노클링','10%','반나절 투어'],['정글 리버 크루즈','10%','픽업 포함']],
  info:[['대상','서울/도산 – 괌 노선 그릿에어 탑승객'],['예약 방법','괌플레이 예약 시 그릿에어 예약 번호 입력'],['이용 기간','2027.01.29 ~ 2027.12.31']],
  steps:['괌플레이에서 투어 선택','결제 화면에 그릿에어 예약 번호 6자리 입력','현장에서 탑승권 또는 예약 확인서 제시'],cta:['괌 항공권 보기','route'],
  notes:[...N.coupon('괌플레이',{where:'괌',valid:'괌 체류 기간 중'}),['투어 운영',['해상 투어는 기상 및 해상 상황에 따라 출항이 취소될 수 있으며, 이 경우 괌플레이의 규정에 따라 전액 환불됩니다.','돌고래 관찰은 자연 환경에 따라 달라지며, 관찰 여부가 보장되지 않습니다.']]]},
 {id:'tokyolove',cat:'할인',route:'NRT',code:'TOKYOLOVE',title:'"도쿄가 좋아서" 2명 이상 15% 할인',period:['2026.12.12','2027.02.28'],
  thumb:{l1:'도쿄가 좋아서',l2:'둘이 가면 15%',bg:'#FBE8E1',art:'img:img/nrt.jpg'},
  hero:{bg:'#B63E28',kick:'도쿄/나리타 노선',big:['도쿄가 좋아서','둘이 가면 15%'],sub:'2명 이상 함께 예약하면 운임 15% 할인',art:'img/nrt.jpg'},
  tiersTitle:'할인 내용',tiers:[['2명 이상 예약','15%','1인 1구간 최대 10만 원']],
  info:[['예매 기간','2026.12.12(토) ~ 2027.02.28(일) 23:59'],['탑승 기간','2027.01.08(금) ~ 2027.04.30(금)'],['대상 노선','서울/도산 ↔ 도쿄/나리타'],['대상 운임','프리미엄 플렉스를 뺀 전 운임']],
  steps:['[프로모션 코드]란에 TOKYOLOVE 입력','탑승객 2명 이상으로 조회','결제 화면에서 할인 금액 확인'],cta:['코드 적용 후 예매하기','code'],
  notes:N.fare({max:'100,000원',minPax:2})},
 {id:'donki',cat:'제휴',partner:'돈키호테',demo:1,route:'NRT',title:'돈키호테 면세 쇼핑 최대 17% 할인 쿠폰',period:['2026.12.12','2027.06.30'],
  thumb:{l1:'돈키호테 면세 쇼핑',l2:'최대 17% 할인',bg:'#FFF1D4',art:'img:img/donki.jpg'},
  hero:{bg:'#C9231C',kick:'GRIT AIR × 돈키호테',big:['면세 10%에','쿠폰 최대 7%'],sub:'도쿄·오사카 노선 탑승객 쇼핑 쿠폰',art:'img/donki.jpg'},
  tiersTitle:'할인 내용 (세금 별도 금액 기준)',tiers:[['면세','10%','5,000엔 이상 구매'],['1만 엔 이상','+5%','쿠폰 할인'],['3만 엔 이상','+7%','쿠폰 할인']],
  info:[['대상','도쿄/나리타, 오사카/간사이 노선 탑승객'],['사용처','일본 내 돈키호테 면세 매장 (일부 매장 제외)'],['쿠폰 확인','나의 예약 > 제휴 쿠폰']],
  steps:['[나의 예약]에서 쿠폰 바코드 확인','계산할 때 여권과 쿠폰 제시','면세와 쿠폰 할인 함께 적용'],cta:['도쿄 항공권 보기','route'],
  notes:[...N.coupon('돈키호테',{where:'도쿄/나리타·오사카/간사이',valid:'일본 입국일부터 출국일까지'}),['면세',['면세는 일본 「소비세법」에 따라 입국 후 6개월이 지나지 않은 단기 체류 외국인만 받으실 수 있습니다.','의약품·화장품·식품 등 소모품은 일본 안에서 개봉하거나 쓰면 출국할 때 소비세를 내야 하실 수 있습니다.','담배, 상품권, 일부 주류와 가전은 쿠폰 할인 대상이 아닙니다.']]]},
 {id:'iconsiam',cat:'제휴',partner:'아이콘시암',demo:1,route:'BKK',title:'방콕 아이콘시암 5% 할인 쿠폰',period:['2027.01.26','2027.06.30'],
  thumb:{l1:'방콕 아이콘시암',l2:'5% 할인 쿠폰',bg:'#F2E9D8',art:'img:img/iconsiam.jpg'},
  hero:{bg:'#6E5019',kick:'GRIT AIR × ICONSIAM',big:['아이콘시암','5% 할인 쿠폰'],sub:'방콕 노선 탑승객 전용',art:'img/iconsiam.jpg'},
  tiersTitle:'쿠폰 내용',tiers:[['참여 매장','5%','1인 1매'],['투어리스트 라운지','웰컴 음료','쿠폰 제시']],
  info:[['대상','서울/도산 ↔ 방콕/수완나품 노선 탑승객'],['사용 기간','방콕 도착일부터 14일'],['위치','짜오프라야 강변, BTS 골드라인 짜런나콘역 연결'],['쿠폰 확인','나의 예약 > 제휴 쿠폰']],
  steps:['[나의 예약]에서 쿠폰 확인','아이콘시암 G층 투어리스트 라운지에서 여권과 쿠폰 제시','종이 쿠폰북 수령 후 참여 매장에서 사용'],cta:['방콕 항공권 보기','route'],
  notes:[...N.coupon('아이콘시암',{where:'방콕/수완나품',valid:'방콕 도착일부터 14일 안에'}),['참여 매장',['참여 매장과 할인 제외 품목은 투어리스트 라운지에서 받는 안내문을 확인해 주시기 바랍니다.','매장 자체 할인·세일 상품과 함께 할인되는지는 매장 정책을 따릅니다.','태국 부가가치세 환급(VAT Refund)은 매장과 공항 규정을 따르며 이 쿠폰과 관계없습니다.']]]},
 {id:'nyc',cat:'할인',route:'EWR',code:'NYC2027',title:'HAPPY NEW YEAR in NYC',period:['2026.12.12','2027.11.30'],
  thumb:{l1:'HAPPY NEW YEAR',l2:'in NYC',bg:'#E3E5F0',art:'img:img/ewr.jpg'},
  hero:{bg:'#0F1733',kick:'연말 뉴욕 노선',big:['HAPPY NEW YEAR','in NYC'],sub:'2027년 12월 26일 ~ 2028년 1월 3일 탑승, 운임 12% 할인',art:'img/ewr.jpg'},
  tiersTitle:'할인 내용',tiers:[['전 운임','12%','1인 1구간 최대 25만 원']],
  info:[['예매 기간','2026.12.12(토) ~ 2027.11.30(화) 23:59'],['탑승 기간','2027.12.26(일) ~ 2028.01.03(월)'],['대상 노선','서울/도산 ↔ 뉴욕/뉴어크 (하루 2회)']],
  steps:['[프로모션 코드]란에 NYC2027 입력','연말 날짜로 뉴욕 항공편 조회','결제 화면에서 할인 금액 확인'],cta:['코드 적용 후 예매하기','code'],
  notes:[...N.fare({max:'250,000원',lead:7}),['미국 입국',['미국에 무비자로 입국하려면 출발 72시간 전까지 ESTA(전자여행허가)를 받아야 합니다. ESTA가 없으면 탑승할 수 없으며, 이로 인한 취소는 일반 환불 규정을 따릅니다.','미국 노선은 공항 카운터에서 서류를 확인한 뒤 탑승권을 발급합니다. 출발 3시간 전까지 카운터에 와 주시기 바랍니다.']]]},
 {id:'facepass',cat:'서비스',title:'도산국제공항 FACE PASS 바로 등록',period:['2027.01.08','2027.12.31'],
  thumb:{l1:'FACE PASS',l2:'체크인하면 바로 등록',bg:'#E3F2EC',art:'img:img/kv_face_w.jpg'},
  hero:{bg:'#0A5E48',kick:'도산국제공항',big:['FACE PASS','체크인하면 바로 등록'],sub:'다른 항공사처럼 앱을 따로 깔고 가입할 필요가 없습니다',art:'img/kv_face_w.jpg'},
  tiersTitle:'달라지는 점',tiers:[['보안조회','전용 출국장','FACE PASS 전용 줄'],['탑승구','얼굴로 통과','탑승권 안 꺼내도 됨'],['등록','자동','체크인 단계에서 동의만']],
  info:[['대상','도산국제공항에서 출발하는 그릿에어 전 노선, 만 14세 이상 대한민국 국민'],['등록 방법','온라인 체크인 또는 카운터 발권 때 생체정보 수집·이용에 동의하면 바로 등록'],['이용 위치','도산국제공항 T1 3층 출국장 1·6번 FACE PASS 전용 게이트']],
  steps:['온라인 체크인 또는 카운터에서 발권','FACE PASS 동의 화면에서 [동의하고 등록] 선택','출국장 FACE PASS 전용 게이트로 이동'],cta:['체크인하러 가기','checkin'],
  notes:[['등록 조건',['FACE PASS는 얼굴 정보(생체정보)를 쓰기 때문에 「개인정보 보호법」에 따라 별도 동의를 받습니다. 동의하지 않아도 체크인과 탑승에는 아무 불이익이 없으며, 일반 출국장을 이용하면 됩니다.','동의는 체크인할 때마다 화면에서 받으며, 한 번 동의했다고 다음 여행에 자동으로 이어지지 않습니다.','만 14세 미만은 등록할 수 없습니다. 보호자와 함께 일반 출국장을 이용해 주시기 바랍니다.','외국 국적 탑승객과 여권 정보가 없는 예약은 등록되지 않습니다.']],
   ['정보 처리',['그릿에어는 체크인 단계에서 여권 정보를 도산국제공항공사에 넘기며, 얼굴 정보는 도산국제공항공사가 직접 수집·보관합니다.','얼굴 정보는 해당 항공편이 출발하면 바로 파기되며, 출국 심사 외 다른 목적으로 쓰지 않습니다.','처리 위탁 내용은 [개인정보 처리방침 > 제3자 제공]에서 확인하실 수 있습니다.']],
   ['이용',['얼굴 인식이 되지 않으면(마스크, 모자, 짙은 화장, 기기 오류 등) 직원이 여권과 탑승권으로 확인합니다.','출국장 혼잡 정도에 따라 전용 게이트가 일반 출국장보다 늦어질 수 있습니다.','미국 노선은 카운터 발권 후 등록되며, 미국 교통보안청(TSA) 추가 검색 대상이 되면 탑승구에서 별도 확인을 거칩니다.']]]},
 {id:'tokyo',cat:'취항',route:'NRT',title:'도쿄/나리타 첫 운항',period:['2026.12.12','2027.01.21'],
  thumb:{l1:'도쿄/나리타',l2:'1월 8일 첫 운항',bg:'#ECEFF6',art:'img:img/aircraft.jpg'},
  hero:{bg:'#13306B',kick:'2027.01.08 첫 운항',big:['도쿄/나리타','매일 09:30 출발'],sub:'첫 2주 탑승분 운임 20% 자동 할인',art:'img/aircraft.jpg'},
  tiersTitle:'운항 시간 (현지 시각)',tiers:[['GT101','09:30 → 11:55','서울/도산 → 도쿄/나리타'],['GT102','13:10 → 15:55','도쿄/나리타 → 서울/도산']],
  info:[['할인','2027.01.08 ~ 01.21 탑승분 운임 20% (검색 결과에 자동 반영)'],['시작 운임','라이트 세이버 편도 총액 129,000원부터 (유류할증료·세금 포함)']],cta:['도쿄 항공권 보기','route'],
  notes:[['운항',['운항 시간은 정부 인가 결과와 공항 슬롯 사정에 따라 바뀔 수 있으며, 바뀌면 예약하신 분께 문자와 이메일로 안내해 드립니다.']],...N.fare({max:'제한 없음'}).slice(1)]},
 {id:'firstflight',cat:'이벤트',title:'GT101 첫 운항 탑승객 기념품 증정',period:['2027.01.08','2027.01.08'],
  thumb:{l1:'GT101 탑승객',l2:'기념품 증정',bg:'#FFF0E4',art:'ill:gift'},
  hero:{bg:'#E85F12',kick:'GT101 · 2027.01.08',big:['첫 운항 탑승객','기념품 증정'],sub:'1월 8일 GT101 탑승객 전원',art:'ill:gift'},
  tiersTitle:'기념품',tiers:[['787-9 모형','1:400','첫 운항 에디션'],['탑승 기념 증서','기장 서명',''],['창문 키링','한정 색상','']],
  info:[['대상','2027.01.08(금) GT101 서울/도산 → 도쿄/나리타 탑승객 전원 (유아 포함)'],['수령 장소','도산국제공항 T1 탑승구 앞 (탑승권 확인)']],cta:['GT101 예매하기','route'],
  notes:[['증정 기준',['기념품은 2027년 1월 8일 GT101편에 실제 탑승하신 고객께 탑승구에서 탑승권 확인 후 증정하며, 미탑승 고객께는 추후 별도로 발송하지 않습니다.','기념품은 탑승객 1인당 1세트로 한정되며, 구성품 및 색상은 선택하실 수 없습니다.','유아 동반 고객께도 유아 1인당 1세트를 증정합니다.']],['제세공과금',['기념품은 1세트당 시가 50,000원 이하로, 「소득세법」상 기타소득 과세 대상(1건당 5만 원 초과)에 해당하지 않습니다.']],['양도 및 재판매',['수령하신 기념품의 양도 또는 재판매로 인해 발생하는 분쟁에 대하여 당사는 책임을 지지 않습니다.']],['운항 일정 변경',['GT101편이 결항되거나 운항일이 변경되는 경우, 실제 첫 운항편에 탑승하시는 고객께 증정합니다.']]]},
 {id:'osaka',cat:'취항',route:'KIX',title:'오사카/간사이 운항 시작',period:['2026.12.12','2027.01.28'],
  thumb:{l1:'오사카/간사이',l2:'08:40 출발',bg:'#F7E8EE',art:'img:img/kix.jpg'},
  hero:{bg:'#6E2643',kick:'2027.01.15 운항 시작',big:['오사카/간사이','08:40 출발 10:30 도착'],sub:'첫 2주 탑승분 운임 20% 자동 할인',art:'img/kix.jpg'},
  tiersTitle:'운항 시간 (현지 시각)',tiers:[['GT111','08:40 → 10:30','서울/도산 → 오사카/간사이'],['GT112','11:40 → 13:35','오사카/간사이 → 서울/도산']],
  info:[['할인','2027.01.15 ~ 01.28 탑승분 운임 20% (자동 반영)'],['수하물','라이트 세이버는 위탁 수하물이 포함되지 않습니다']],cta:['오사카 항공권 보기','route'],
  notes:N.fare({max:'제한 없음'}).slice(1)},
 {id:'bkk5kg',cat:'부가서비스',route:'BKK',code:'BKK5KG',title:'방콕 노선 수하물 5kg 추가 무료',period:['2026.12.12','2027.03.31'],
  thumb:{l1:'방콕 노선',l2:'수하물 5kg 더',bg:'#FFF2DD',art:'img:img/bkk.jpg'},
  hero:{bg:'#7D4410',kick:'2027.01.26 운항 시작',big:['방콕 노선','수하물 5kg 추가 무료'],sub:'코드 BKK5KG 입력 시 적용',art:'img/bkk.jpg'},
  tiersTitle:'혜택',tiers:[['추가 위탁 수하물','5kg','35,000원 상당 · 1인 1구간']],
  info:[['예매 기간','2026.12.12(토) ~ 2027.03.31(수)'],['탑승 기간','2027.01.26(화) ~ 2027.04.30(금)'],['노선','서울/도산 ↔ 방콕/수완나품 (화·목·토)']],
  steps:['[프로모션 코드]란에 BKK5KG 입력','방콕 항공편 조회','부가서비스 화면에서 +5kg 무료 확인'],cta:['코드 적용 후 예매하기','code'],
  notes:[['적용',['추가 5kg은 운임에 포함된 무료 수하물에 더해지며, 한 개 가방의 최대 무게(32kg)를 양도하실 수 없습니다.','쓰지 않은 무게는 다른 탑승객에게 양도하거나 돈으로 환급받으실 수 없습니다.','유아는 제외됩니다. 공항에서 5kg를 넘긴 무게는 공항 초과 수하물 요금을 받습니다.']],...N.fare({max:'해당 없음'}).slice(2)]},
 {id:'usaearly',cat:'할인',route:'LAX',code:'USAEARLY',title:'미주 노선 그릿 프리미엄 10% 할인',period:['2026.12.12','2027.01.31'],
  thumb:{l1:'미주 노선 프리미엄',l2:'10% 할인',bg:'#F6EADC',art:'img:img/premium.jpg'},
  hero:{bg:'#8A4210',kick:'LA · 샌프란시스코 · 뉴욕',big:['미주 노선 프리미엄','10% 할인'],sub:'코드 USAEARLY · 2월 1일 ~ 4월 30일 탑승',art:'img/lax.jpg'},
  tiersTitle:'할인 내용',tiers:[['프리미엄 클래식·플렉스','10%','1인 1구간 최대 30만 원']],
  info:[['예매 기간','2026.12.12(토) ~ 2027.01.31(일)'],['탑승 기간','2027.02.01(월) ~ 2027.04.30(금)'],['노선','로스앤젤레스, 샌프란시스코, 뉴욕/뉴어크']],
  steps:['[프로모션 코드]란에 USAEARLY 입력','미주 노선 검색 후 프리미엄 운임 선택','결제 화면에서 할인 금액 확인'],cta:['코드 적용 후 예매하기','code'],
  notes:N.fare({max:'300,000원',lead:7})},
 {id:'london',cat:'할인',route:'LHR',code:'LONDON27',logo:'img/logo_wdf_w.png',title:'런던/히드로 사전 예약 7% 할인 + World Duty Free 쿠폰',period:['2026.12.12','2027.03.27'],
  thumb:{l1:'런던/히드로',l2:'7% 할인 + 면세 쿠폰',bg:'#E2F0EE',art:'img:img/lhr.jpg'},
  hero:{bg:'#1B5450',kick:'2027.03.28 운항 시작',big:['런던/히드로','사전 예약 7% 할인'],sub:'히드로 공항 World Duty Free 10% 쿠폰을 함께 드립니다',art:'img/lhr.jpg'},
  tiersTitle:'혜택',tiers:[['항공 운임','7%','1인 1구간 최대 12만 원'],['World Duty Free','10%','주류·담배 제외']],
  info:[['예매 기간','2026.12.12(토) ~ 2027.03.27(토)'],['탑승 기간','2027.03.28(일) ~ 2027.06.30(수)'],['운항','GT901 매일 12:30 출발']],cta:['코드 적용 후 예매하기','code'],
  notes:[...N.fare({max:'120,000원',lead:7}),...N.coupon('World Duty Free',{where:'런던/히드로',valid:'런던 출국 시 히드로 공항 면세 구역에서'}),['영국 입국',['한국 여권으로 영국에 관광 목적으로 입국하려면 출발 전 ETA(전자여행허가)를 받아야 합니다.']]]},
 {id:'disney',cat:'서비스',demo:1,title:'기내에서 디즈니+ 오리지널 시리즈 무료 시청',period:['2027.01.08','2027.12.31'],
  thumb:{l1:'기내에서',l2:'디즈니+ 무료 시청',bg:'#E2E7F6',art:'img:img/kv_disney_w.jpg'},
  hero:{bg:'#0B1A52',kick:'기내 엔터테인먼트',big:['기내에서','디즈니+ 무료 시청'],sub:'전 좌석 13인치 모니터 · 마블, 스타워즈, 픽사 시리즈',art:'img/kv_disney_w.jpg'},
  tiersTitle:'이용 안내',tiers:[['좌석 모니터','무료','전 좌석'],['개인 기기','무료','기내 와이파이 연결 후']],
  info:[['라인업','마블, 스타워즈, 디즈니, 픽사, 내셔널 지오그래픽 시리즈'],['이용','좌석 모니터 > 엔터테인먼트 > 디즈니+']],cta:['콘텐츠 목록 보기','ife'],
  notes:[['이용',['콘텐츠는 저작권 계약에 따라 매월 바뀌며, 일부 에피소드만 제공될 수 있습니다.','개인 기기로 보려면 디즈니+ 계정이 필요하며, 기내에서 새로 가입하는 경우 디즈니+의 가입 조건을 따릅니다.','기내에서 상영 화면을 촬영하거나 녹화하는 것은 저작권법에 따라 금지됩니다.','관람 등급이 정해진 작품은 보호자 설정으로 제한하실 수 있습니다.']]]},
 {id:'starlink',cat:'서비스',title:'스타링크 기내 와이파이 전 노선 무료',period:['2027.01.08','2027.12.31'],
  thumb:{l1:'기내 와이파이',l2:'전 노선 무료',bg:'#E1E5EE',art:'img:img/starlink_w.jpg'},
  hero:{bg:'#060B1A',kick:'GRIT AIR × STARLINK',big:['기내 와이파이','전 노선 무료'],sub:'가입·결제 없이 성(영문)과 좌석 번호만 입력',art:'img/starlink_w.jpg'},
  tiersTitle:'이용 안내',tiers:[['요금','무료','전 노선 · 전 좌석'],['기기','여러 대','휴대폰·태블릿·노트북'],['스트리밍','가능','영상·음악·게임']],
  info:[['연결','GRIT-Starlink 선택 → 기내 포털(wifi.gritair.com)에서 성과 좌석 번호 입력'],['시작 시점','탑승 후 바로 (일부 공항은 이륙 후)']],cta:['와이파이 이용 방법','wifi'],
  notes:[['서비스',['위성 상태, 기상, 비행 경로에 따라 일시적으로 중단되거나 저하될 수 있으며, 이로 인한 보상은 하지 않습니다.','중국, 인도, 파키스탄, 러시아 등 일부 국가 상공에서는 해당 국가 규정에 따라 서비스가 중단됩니다.','음성·영상 통화, 실시간 방송, 다른 승객과 승무원 촬영은 할 수 없습니다.']]]},
 {id:'meal15',cat:'부가서비스',title:'사전 주문 기내식 15% 할인',period:['2026.12.12','2027.02.28'],
  thumb:{l1:'사전 주문 기내식',l2:'15% 할인',bg:'#F3ECE2',art:'img:img/meal.jpg'},
  hero:{bg:'#3F2A1A',kick:'도쿄 · 오사카 노선',big:['사전 주문 기내식','15% 할인'],sub:'출발 48시간 전까지 주문하면 자동 할인',art:'img/meal.jpg'},
  tiersTitle:'메뉴',tiers:[['불고기 덮밥','12,800원','정가 15,000원'],['들기름 막국수','11,900원','정가 14,000원'],['치킨 샌드위치·음료','10,200원','정가 12,000원']],
  info:[['주문 마감','출발 48시간 전'],['주문','예매할 때 부가서비스 화면, 또는 나의 예약']],cta:['기내식 메뉴 보기','meal'],
  notes:[['주문과 취소',['출발 48시간 전까지 취소하면 전액 환불하며, 그 뒤에는 환불하지 않습니다. 단 그릿에어 사정으로 결항되면 전액 환불합니다.','알레르기 유발 성분은 메뉴별로 표시합니다. 기내식은 같은 주방에서 만들어 교차 오염 가능성이 있습니다.','그릿 프리미엄은 전 노선 기내식이 무료이므로 이 할인 대상이 아닙니다.']]]},
 {id:'student',cat:'할인',code:'GRITSTUDENT',title:'만 18~29세 운임 7% 할인',period:['2026.12.12','2027.12.31'],
  thumb:{l1:'만 18~29세',l2:'운임 7% 할인',bg:'#E8EDF7',art:'ill:cap'},
  hero:{bg:'#273A8A',kick:'청년 할인',big:['만 18~29세','운임 7% 할인'],sub:'코드 GRITSTUDENT · 세이버·클래식 운임',art:'ill:cap'},
  tiersTitle:'할인 내용',tiers:[['만 18~29세 탑승객','7%','1인 1구간 최대 8만 원']],info:[['나이 기준','탑승일 기준 만 나이'],['대상 운임','세이버, 클래식']],cta:['코드 적용 후 예매하기','code'],
  notes:[['나이 확인',['나이 조건에 맞는 탑승객만 할인되며, 같은 예약의 다른 탑승객은 정상 운임입니다.','공항에서 여권으로 생년월일을 확인합니다. 조건에 맞지 않으면 할인 금액을 받은 뒤 탑승하실 수 있습니다.']],...N.fare({max:'80,000원',exPF:1})]},
 {id:'family',cat:'할인',code:'FAMILY4',title:'4명 이상 예약 시 운임 5% 할인',period:['2026.12.12','2027.12.31'],
  thumb:{l1:'4명 이상 예약 시',l2:'운임 5% 할인',bg:'#FFEFE4',art:'ill:family'},
  hero:{bg:'#394626',kick:'가족·친구 여행',big:['4명 이상 예약 시','운임 5% 할인'],sub:'코드 FAMILY4 · 전 노선',art:'ill:family'},
  tiersTitle:'할인 내용',tiers:[['4명 이상','5%','1인 1구간 최대 10만 원']],info:[['조건','한 예약에 성인·소아 합계 4명 이상']],cta:['코드 적용 후 예매하기','code'],
  notes:N.fare({max:'100,000원',minPax:4})},
 {id:'signup',cat:'회원',title:'회원 가입 시 1만 원 할인 쿠폰',period:['2026.12.12','2027.12.31'],
  thumb:{l1:'회원 가입하면',l2:'1만 원 쿠폰',bg:'#FFEDE1',art:'ill:ticket:₩10,000'},
  hero:{bg:'#E25A10',kick:'신규 회원',big:['회원 가입하면','1만 원 할인 쿠폰'],sub:'항공 운임 10만 원 이상 결제 시 사용',art:'ill:ticket:₩10,000'},
  tiersTitle:'혜택',tiers:[['가입 즉시','10,000원','발급일부터 90일']],info:[['사용 조건','항공 운임 100,000원 이상'],['확인','마이페이지 > 쿠폰함']],cta:['회원 가입하기','signup'],
  notes:[['쿠폰',['만 14세 이상 신규 회원에게 1인 1회 발급합니다. 탈퇴 후 다시 가입해도 다시 발급하지 않습니다.','예약 1건에 1장만 쓸 수 있으며, 프로모션 코드와 함께 이용하실 수 있습니다.','쿠폰을 쓴 예약을 취소하면 유효기간이 남은 경우에만 쿠폰을 되돌려 드립니다.','쿠폰은 현금으로 교환하거나 다른 회원에게 양도하실 수 없습니다.']]]},
];
const evEnd=e=>e.period[1].replace(/\./g,'-')<TODAY;
const evPer=e=>e.period[0]===e.period[1]?e.period[0]:`${e.period[0]} ~ ${e.period[1]}`;
function evCard(e){const end=evEnd(e),ph=e.thumb.art.startsWith('img:'),src=ph?e.thumb.art.slice(4):'',bg=ph?(TBG[src]||e.thumb.bg):e.thumb.bg,dk=ph&&lum(bg)<.55;return `<a class="pcd" href="#/event/${e.id}"><div class="pcd-c ${ph?'ph':'il'} ${dk?'dk':''}" style="background:${bg}">${ph?`<img src="${src}" alt="" loading="lazy">`:`<div class="a">${ART(e.thumb.art)}</div>`}<div class="t"><b>${e.thumb.l1}</b><b>${e.thumb.l2}</b></div>${end?'<span class="end">종료</span>':''}</div><h3>${e.title}</h3><span class="per">${evPer(e)}</span></a>`}
const lum=h=>{const n=parseInt(h.slice(1),16);return (0.299*(n>>16)+0.587*(n>>8&255)+0.114*(n&255))/255};
const miniCard=e=>`<a href="#/event/${e.id}" style="background:${e.thumb.art.startsWith('img:')?(TBG[e.thumb.art.slice(4)]||e.thumb.bg):e.thumb.bg}" class="${e.thumb.art.startsWith('img:')?'ph':'il'} ${e.thumb.art.startsWith('img:')&&lum(TBG[e.thumb.art.slice(4)]||'#fff')<.55?'dk':''}"><span class="a">${ART(e.thumb.art)}</span><div><small>${e.cat}</small><b>${e.thumb.l1} ${e.thumb.l2}</b></div></a>`;
const EVCATS=['전체','할인','결제 혜택','제휴','취항','부가서비스','서비스','회원','이벤트'];
function vEvents(q){const P=new URLSearchParams(q||'');const st=P.get('s')||'live';const cat=P.get('c')||'전체';const list=EVENTS.filter(e=>(st==='end'?evEnd(e):!evEnd(e))&&(cat==='전체'||e.cat===cat));
  return `<div class="page">${ph('프로모션','',['홈','프로모션'])}<div class="wrap" style="padding-top:24px">
  <div class="tabs" style="margin-bottom:20px"><a class="${st==='live'?'on':''}" href="#/events">진행 중인 프로모션</a><a class="${st==='end'?'on':''}" href="#/events?s=end">종료된 프로모션</a></div>
  <div class="evf"><div class="chips">${EVCATS.map(c=>`<a class="${c===cat?'on':''}" href="#/events?s=${st}&c=${encodeURIComponent(c)}">${c}</a>`).join('')}</div><span class="tiny">총 ${list.length}건</span></div>
  ${list.length?`<div class="ev-list">${list.map(evCard).join('')}</div>`:`<div class="empty">${I('coupon')}<p>${st==='end'?'종료된 프로모션이 없습니다.':'이 분류에 진행 중인 프로모션이 없습니다.'}</p></div>`}</div></div>`}
function vEvent(id){const e=EVENTS.find(x=>x.id===id);if(!e)return redirectHome();const H=e.hero,live=EVENTS.filter(x=>x.id!==id&&!evEnd(x));const end=evEnd(e);
  const map=e.map==='skyliner'?`<div class="evd-map"><div class="nm-wrap" id="skymap"><div class="nm-load">지도를 불러오는 중입니다</div></div><p class="tiny">정차역과 소요 시간은 열차에 따라 다릅니다. 지도 데이터 Natural Earth.</p></div>`:'';
  const cta=([l,a])=>a==='code'?`<button class="btn pri l" id="useC">${l}</button>`:a==='route'?`<button class="btn pri l" data-pr="${e.route}" id="rtC">${l}</button>`:a==='book'?`<button class="btn pri l" id="bkC">${l}</button>`:`<a class="btn pri l" href="${{checkin:'#/checkin',signup:'#/signup',ife:'#/info/ife',wifi:'#/info/wifi',meal:'#/info/meal'}[a]}">${l}</a>`;
  return `<div class="page"><div class="wrap evd">
  <div class="evd-h"><a class="back" href="#/events">${I('chevron-left','sm')} 프로모션</a><h1>${e.title}</h1><div class="m"><span>${end?'<em class="end">종료</em>':''}${evPer(e)}</span><button class="btn xs line" id="shareE">${I('share','sm')} 공유</button></div></div>
  <article class="evd-b">
   <section class="evd-hero ${/_w\.jpg$/.test(H.art)?'kv':''}" style="background:${H.bg}">${H.art.startsWith('ill:')?`<div class="evd-ill">${ART(H.art)}</div>`:`<picture><source media="(max-width:860px)" srcset="${H.art.replace('_w.jpg','_m.jpg')}"><img src="${H.art}" alt=""></picture>`}<div class="c">${e.logo?`<span class="co lg">${LOGO(20,1)}<b>GRIT AIR</b><i>×</i><img src="${e.logo}" alt="${e.partner||'World Duty Free'}"></span>`:e.partner?`<span class="co">GRIT AIR × ${e.partner}</span>`:`<span class="co">${H.kick}</span>`}<h2>${H.big.join('<br>')}</h2><p>${H.sub}</p></div></section>
   <section class="evd-s"><h3>${e.tiersTitle}</h3><div class="evd-t n${e.tiers.length}">${e.tiers.map(([a,b,c])=>`<div><span>${a}</span><strong>${b}</strong>${c?`<small>${c}</small>`:''}</div>`).join('')}</div>${map}
   ${e.code?`<div class="evd-code"><div><small>프로모션 코드</small><b class="en">${e.code}</b></div><button class="btn s dark" id="cpC">${I('copy','sm')} 복사</button></div>`:''}</section>
   <section class="evd-s"><h3>상세 안내</h3><dl class="evd-i">${e.info.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></section>
   ${e.steps?`<section class="evd-s"><h3>참여 방법</h3><ol class="evd-st">${e.steps.map((s,i)=>`<li><em class="en">${String(i+1).padStart(2,'0')}</em>${s}</li>`).join('')}</ol></section>`:''}
   <div class="evd-cta">${end?`<button class="btn l" disabled>종료된 프로모션입니다</button>`:cta(e.cta)}</div>
  </article>
  <section class="evd-n"><h3>유의사항</h3>${e.notes.map(([t,l])=>`<h4>${t}</h4><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul>`).join('')}
   ${e.pnotes?`<details class="evd-p"><summary>${e.pnotes.t}</summary><ul>${e.pnotes.items.map(x=>`<li>${x}</li>`).join('')}</ul></details>`:''}
   </section>
  <section class="evd-o"><h3>진행 중인 다른 프로모션</h3>${live.slice(0,6).map(x=>`<a href="#/event/${x.id}"><span>${x.title}</span><em>${evPer(x)}</em></a>`).join('')}</section>
  <div style="text-align:center;margin-top:40px"><a class="btn line" href="#/events">목록</a></div></div></div>`}
function bEvent(id){const e=EVENTS.find(x=>x.id===id);if(!e)return;if($('#skymap'))drawSkyliner($('#skymap'));
 $('#shareE').onclick=()=>copy(`[그릿에어] ${e.title}\n기간 ${evPer(e)}${e.code?'\n코드 '+e.code:''}`,'프로모션 내용을 복사했습니다.');
 $('#cpC')&&($('#cpC').onclick=()=>copy(e.code,`${e.code} 코드를 복사했습니다.`));
 $('#bkC')&&($('#bkC').onclick=()=>go('#/book'));
 $('#useC')&&($('#useC').onclick=()=>{S.promo=e.code;if(e.route){S.trip='rt';S.segs=[{f:'DSN',t:e.route,d:null},{f:e.route,t:'DSN',d:null}]}saveS();WT='book';go('#/');setTimeout(()=>{toast(`${e.code} 코드를 넣었습니다.`);$('#bwc')&&$('#bwc').scrollIntoView({behavior:'smooth',block:'center'})},300)})}
