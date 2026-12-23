/* real-geography maps (d3-geo + Natural Earth via jsdelivr) */
const GEO_LIB=['d3geo.js'];
let _geoP=null;const _atlas={};
function geoReady(){if(_geoP)return _geoP;_geoP=GEO_LIB.reduce((p,u)=>p.then(()=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})),Promise.resolve());return _geoP}
function atlas(f){return _atlas[f]||(_atlas[f]=fetch(f).then(r=>r.json()))}
function geoFail(el){el.innerHTML='<p class="tiny" style="padding:40px;text-align:center">지도를 불러오지 못했습니다. 네트워크 연결을 확인해 주시기 바랍니다.</p>'}
function drawNetwork(el){geoReady().then(()=>atlas('land110.json')).then(land=>{
 const W=1000,H=520;
 const pr=d3.geoNaturalEarth1().rotate([-143,0]).fitExtent([[60,30],[W-60,H-30]],{type:'MultiPoint',coordinates:[[-8,58],[-70,44],[98,6],[150,64],[-160,16],[10,40]]});
 const OFF={DSN:[-12,-10,'end'],NRT:[10,-8,'start'],KIX:[8,16,'start'],BKK:[-10,4,'end'],GUM:[10,4,'start'],LAX:[-10,16,'end'],SFO:[-10,-8,'end'],EWR:[-10,-10,'end'],LHR:[10,-6,'start'],CDG:[10,12,'start'],FCO:[10,24,'start'],HNL:[10,4,'start'],SEA:[10,-4,'start']};
 const path=d3.geoPath(pr),grat=d3.geoGraticule10();
 const O=GEO.DSN,P=c=>pr(GEO[c]);
 const live=DEST.map(c=>[c,0]),soon=SOON.map(s=>[s[0],1]);
 el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" class="nm" role="img" aria-label="그릿에어 노선도"><path class="gr" d="${path(grat)}"/><path class="ld" d="${path(land)}"/>${[...soon,...live].map(([c,s])=>`<path class="rt ${s?'soon':''}" d="${path({type:'LineString',coordinates:[O,GEO[c]]})}"/>`).join('')}
 ${[...live,...soon].map(([c,s])=>{const [x,y]=P(c);const nm=AP[c]?AP[c].c:(SOON.find(z=>z[0]===c)||[])[1];const [dx,dy,an]=OFF[c]||[9,4,'start'];return `<g class="pt ${s?'soon':''}" transform="translate(${x},${y})"><circle r="${s?4:5.5}"/><text x="${dx}" y="${dy}" text-anchor="${an}">${nm} <tspan class="en">${c}</tspan></text></g>`}).join('')}
 <g class="pt hub" transform="translate(${P('DSN')})"><circle r="9"/><text x="-14" y="-12" text-anchor="end">서울/도산 <tspan class="en">DSN</tspan></text></g></svg>`;
}).catch(()=>geoFail(el))}
function drawSkyliner(el){geoReady().then(()=>atlas('kanto.json')).then(land=>{
 const W=900,H=420;
 const S=[['우에노',[139.7745,35.7114],'l'],['닛포리',[139.7710,35.7281],'l'],['나리타공항 제2·3터미널',[140.3863,35.7727],'r'],['나리타공항 제1터미널',[140.3929,35.7640],'r']];
 const R=[[139.7745,35.7114],[139.7710,35.7281],[139.8104,35.7415],[139.8770,35.7461],[139.9430,35.7720],[140.0600,35.7850],[140.1640,35.7830],[140.2790,35.7810],[140.3863,35.7727],[140.3929,35.7640]];
 const pr=d3.geoMercator().fitExtent([[60,40],[W-60,H-40]],{type:'MultiPoint',coordinates:[[139.62,35.52],[140.5,35.9]]});
 const path=d3.geoPath(pr);
 el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" class="nm sk" role="img" aria-label="케이세이 스카이라이너 노선도"><rect width="${W}" height="${H}" class="sea"/><path class="ld" d="${path(land)}"/><text class="bay" x="${pr([139.86,35.6])[0]}" y="${pr([139.86,35.6])[1]}">도쿄만</text>${[['도쿄',139.70,35.68],['지바',140.12,35.61],['후나바시',139.98,35.69],['사쿠라',140.22,35.72],['인자이',140.15,35.83]].map(([n,a,b])=>{const [x,y]=pr([a,b]);return `<g class="cty" transform="translate(${x},${y})"><circle r="3"/><text x="6" y="4">${n}</text></g>`}).join('')}<path class="ln" d="${path({type:'LineString',coordinates:R})}"/>
 ${S.map(([n,c,s])=>{const [x,y]=pr(c);return `<g class="st" transform="translate(${x},${y})"><circle r="7"/><text x="${s==='l'?-12:12}" y="${n.includes('2·3')?-12:20}" text-anchor="${s==='l'?'end':'start'}">${n}</text></g>`}).join('')}
 <g class="tm" transform="translate(${pr([140.05,35.84])})"><rect x="-44" y="-17" width="88" height="34" rx="17"/><text y="6">최단 41분</text></g></svg>`;
}).catch(()=>geoFail(el))}
