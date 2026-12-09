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
