const SERVICES=[
["Facials & Skincare","Facial"],["Facials & Skincare","Acne Facial"],["Facials & Skincare","Men's Facial"],["Facials & Skincare","Facial Extractions"],["Facials & Skincare","Dermaplaning"],["Facials & Skincare","Microdermabrasion"],
["Hair Removal","Hair Removal"],["Body Treatments","Body Treatments"],["Massage","Massage"],["Makeup","Makeup"]];
const WHATSAPP="27693235842"; // salon WhatsApp number, no + or spaces
const $=s=>document.querySelector(s);
const grid=$('#grid');
if(grid){const limit=+grid.dataset.limit||SERVICES.length;
 SERVICES.slice(0,limit).forEach(([c,n])=>{
  const d=document.createElement('div');d.className='card';
  const t=document.createElement('span');t.className='tag';t.textContent=c;
  const h=document.createElement('h3');h.textContent=n;
  const s=document.createElement('small');s.textContent='Price on request';
  const b=document.createElement('a');b.className='btn';b.href='booking.html?service='+encodeURIComponent(n);b.textContent='Book';
  d.append(t,h,s,b);grid.append(d)})}
const f=$('#f');
if(f){let time='';const svc=$('#svc');
 SERVICES.forEach(([c,n])=>{const o=document.createElement('option');o.textContent=n;svc.append(o)});
 const q=new URLSearchParams(location.search).get('service');if(q)svc.value=q;
 for(let h=9;h<17;h++)['00','30'].forEach(m=>{const t=String(h).padStart(2,'0')+':'+m;
  const b=document.createElement('button');b.type='button';b.textContent=t;
  b.onclick=()=>{time=t;document.querySelectorAll('#slots button').forEach(x=>x.classList.toggle('on',x===b))};$('#slots').append(b)});
 $('#date').min=new Date().toISOString().slice(0,10);
 f.addEventListener('submit',e=>{e.preventDefault();const ok=$('#ok');ok.hidden=false;
  if(!time){ok.textContent='Please pick a preferred time.';return}
  const n=$('#note').value.trim();
  const m="Hi Haven! I'd like to book: "+svc.value+' on '+$('#date').value+' at '+time+'. Name: '+$('#name').value.trim()+'. Phone: '+$('#phone').value.trim()+(n?'. Note: '+n:'');
  ok.textContent='';const a=document.createElement('a');a.className='btn fill';a.target='_blank';a.rel='noopener';
  a.href='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(m);a.textContent='Send request on WhatsApp';
  ok.append('Almost done! ',a);window.open(a.href,'_blank')})}
const burger=$('.burger'),menu=$('header nav');
if(burger){
 burger.onclick=()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
 menu.querySelectorAll('a').forEach(a=>a.onclick=()=>menu.classList.remove('open'));
}
.burger{display:none;background:none;border:1px solid var(--line);border-radius:10px;width:44px;height:44px;cursor:pointer;position:relative}
.burger span,.burger:before,.burger:after{content:"";position:absolute;left:11px;right:11px;height:2px;background:var(--green);border-radius:2px}
.burger:before{top:14px}
.burger span{top:21px}
.burger:after{top:28px}
img{max-width:100%}
input,select,textarea{font-size:16px}

@media(max-width:860px){
 .wrap{padding:0 20px}
 .top .wrap{justify-content:center}
 .top .wrap span:last-child{display:none}
 header .wrap{height:68px}
 .burger{display:block}
 header nav{display:none;position:absolute;top:100%;left:0;right:0;background:#fff;flex-direction:column;align-items:stretch;gap:0;padding:8px 20px 20px;border-bottom:1px solid var(--line);box-shadow:0 12px 24px rgba(0,0,0,.08)}
 header nav.open{display:flex}
 header nav a:not(.btn){display:block;padding:14px 0;border-bottom:1px solid var(--line)}
 header nav .btn{text-align:center;margin-top:16px}
 .logo b{font-size:19px}
 section{padding:56px 0}
 .head{margin-bottom:32px}
 .hero{padding:40px 0 50px}
 .hero .wrap{gap:36px}
 .hero p{font-size:17px}
 .hero .btns .btn{flex:1;text-align:center;padding:12px 16px}
 .tile{min-height:150px;font-size:19px}
 .tile:first-child{min-height:320px}
 .band{padding:36px 0}
 .band b{font-size:26px}
 .cta{padding:54px 0}
 .pagehead.services-hero,.booking-hero,.contact-hero{min-height:300px}
 .contact-hero{padding-bottom:70px}
 .cgrid{margin-top:-50px}
 .mapbox,.mapbox iframe{min-height:280px}
 .gpanel{padding:28px 24px}
 .fgrid{gap:28px}
}

@media(max-width:480px){
 .logo b{font-size:17px}
 .mark{width:40px;height:40px}
 .band .wrap{gap:26px 12px}
 .btn{padding:12px 22px}
}