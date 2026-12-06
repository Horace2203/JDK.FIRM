document.querySelector('.burger').onclick=()=>document.querySelector('nav').classList.toggle('open');
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.12});
document.querySelectorAll('.rev').forEach(el=>io.observe(el));
// Une seule vidéo à la fois
document.addEventListener('play',e=>{document.querySelectorAll('video').forEach(v=>{if(v!==e.target&&!v.hasAttribute('data-bg'))v.pause()})},true);
const f=document.getElementById('contact-form');
if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
const en=document.documentElement.lang=='en';const t=`${en?'Hello JDK.Firm':'Bonjour JDK.Firm'},%0A${en?'Name':'Nom'} : ${d.get('nom')}%0A${en?'Subject':'Sujet'} : ${d.get('sujet')}%0A${d.get('msg')}`;
location.href=`https://wa.me/2290196278113?text=${t}`};
