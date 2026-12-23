/* GRIT AIR — router */
function route(){
  const h=location.hash.slice(1)||'/';const [path,q]=h.split('?');const p=path.split('/').filter(Boolean);const k=p[0]||'';
  if(k==='book'&&!p[1]){WT='book';location.replace('#/');setTimeout(()=>{const c=$('#bwc');c&&c.scrollIntoView({behavior:'smooth',block:'center'})},250);return}
  D=store.get('draft',null);if(window.__wl){window.__wl.release().catch(()=>{});window.__wl=null}clearTimeout(heroT);clearInterval(typeof fidsT!=='undefined'?fidsT:0);clearInterval(typeof fiaT!=='undefined'?fiaT:0);clearInterval(typeof ifeT!=='undefined'?ifeT:0);if(typeof ifeS!=='undefined'&&ifeS&&ifeS.play){ifeSave();ifeS.play=null}document.body.classList.remove('fids-on');
  if(k===''&&q){const t=new URLSearchParams(q).get('trip');if(['rt','ow','mc'].includes(t)){S.trip=t;norm();WT='book';setTimeout(()=>{const c=$('#bwc');c&&c.scrollIntoView({behavior:'smooth',block:'center'})},300)}else if(t)history.replaceState(null,'','#/')}
  const R={
   '':[renderHome,bindHome],
   book:p[1]==='flights'?[()=>vFlights(p[2]),()=>bFlights(p[2])]:p[1]==='pax'?[vPax,bPax]:p[1]==='extras'?[vExtras,bExtras]:p[1]==='seats'?[vSeats,bSeats]:p[1]==='pay'?[vPay,bPay]:p[1]==='done'?[()=>vDone(p[2]),()=>bDone(p[2])]:[redirectHome,()=>{}],
   manage:p[1]?[()=>vManage(p[1]),()=>bManage(p[1])]:[vManageList,()=>$$('[data-lk]').forEach(b=>b.onclick=()=>lookup($('#lkP').value,$('#lkN').value,'manage'))],
   checkin:p[1]?[()=>vCheckin(p[1]),()=>bCheckin(p[1])]:[vCheckinHome,()=>$$('[data-lk]').forEach(b=>b.onclick=()=>lookup($('#lkP').value,$('#lkN').value,'checkin'))],
   pass:[()=>vPass(p[1],p[2],p[3]),()=>bPass(p[1],p[2],p[3])],
   status:[()=>vStatus(q),bStatus],schedule:[vSchedule,bSchedule],'fare-calendar':[()=>vFareCal(q),bFareCal],network:[vNetwork,()=>drawNetwork($('#netmap'))],fleet:[vFleet,()=>{}],dest:[()=>vDest(p[1]),()=>{}],
   notice:[()=>vNotice(p[1],q),()=>{const n=$('#nq');n&&(n.oninput=()=>$$('#nl .nrow').forEach(a=>a.style.display=a.dataset.t.includes(n.value.trim())?'':'none'))}],
   events:[()=>vEvents(q),()=>{}],event:[()=>vEvent(p[1]),()=>bEvent(p[1])],
   info:[()=>vInfo(p[1]),()=>bInfo(p[1])],faq:[()=>vFaq(q),bFaq],support:[()=>vForm(p[1]),()=>bForm(p[1])],sitemap:[vSitemap,()=>{}],shop:[vShop,bShop],magazine:[()=>vMagazine(q),bMagazine],
   fids:[()=>vFids(q),bFids],fia:[()=>vFia(q),bFia],ife:[()=>vIfe(q),()=>bIfe(q)],...(typeof XR==='function'?XR(p,q):{}),
   login:[vLogin,bLogin],signup:[vSignup,bSignup],my:[()=>vMy(p[1]),()=>bMy(p[1])],
  };
  const [v,b]=R[k]||[redirectHome,()=>{}];
  const flow=k==='book'&&p[1]!=='done';document.body.classList.toggle('flow',flow);
  $('#view').innerHTML=v()+(flow||k==='pass'||k==='fids'||k==='fia'||k==='magazine'?'':footerHTML());
  if(!(k==='book'&&route.last===h))scrollTo(0,0);route.last=h;
  b();
  $$('[data-pr]').forEach(x=>x.onclick=()=>presetRoute('DSN',x.dataset.pr));
  $$('.gnb>div').forEach((d,i)=>d.classList.toggle('on',({'':0,book:0,manage:0,'fare-calendar':0,events:1,event:1,checkin:2,pass:2,status:3,schedule:3,network:3,fleet:3,dest:3,info:4,shop:4,notice:5,faq:5,support:5,sitemap:5})[k]===i));
  $$('#bnav a').forEach(a=>a.classList.toggle('on',a.dataset.r==='#/'+k||(k===''&&a.dataset.r==='#/')||(k==='pass'&&a.dataset.r==='#/checkin')||(k==='book'&&a.dataset.r==='#/book')));
  const bl=$('#bell');if(bl){const d=bl.querySelector('.dot');if(upcoming().length&&!d)bl.insertAdjacentHTML('beforeend','<i class="dot"></i>');if(!upcoming().length&&d)d.remove()}
}
window.addEventListener('hashchange',route);
window.addEventListener('scroll',()=>{$('#topb').classList.toggle('on',scrollY>600)},{passive:true});
$('#topb').onclick=()=>scrollTo({top:0,behavior:'smooth'});
renderShell();route();
