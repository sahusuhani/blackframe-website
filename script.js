// Shared header and footer so every page stays in sync
const page=location.pathname.split('/').pop()||'index.html';
const links=[['index.html','Home'],['about.html','About'],['services.html','Services'],['portfolio.html','Portfolio'],['contact.html','Contact']];
document.getElementById('site-header').innerHTML='<div class="wrap nav"><a class="brand" href="index.html"><img src="images/logo.jpeg" alt="BLACK FRAME"></a><nav aria-label="Main"><button class="burger" id="burger" aria-label="Open menu" aria-expanded="false">&#9776;</button><ul id="menu">'+
 links.map(l=>'<li><a class="l'+(l[0]===page?' on':'')+'" href="'+l[0]+'">'+l[1]+'</a></li>').join('')+
 '<li><a class="btn lem" style="padding:9px 20px" href="contact.html#quote">Request a quote</a></li></ul></nav></div>';
document.getElementById('site-footer').innerHTML='<div class="wrap"><span>&copy; 2026 BLACK FRAME. Kanpur, Uttar Pradesh, India.</span></div><div class="mega" aria-hidden="true">BLACK FRAME</div>';
document.body.insertAdjacentHTML('beforeend','<div class="curtain"></div><div class="glow"></div><div class="float"><a class="ig" href="https://instagram.com/blackframe__" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6"/></svg></a><a class="wa" href="https://wa.me/918799360640?text=Hi%20BLACK%20FRAME%2C%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path d="M3 21l1.65-4.9A9 9 0 1 1 8 19.4L3 21z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.5-2-1.5-2.5-2.5l.8-1-1-2L9 8.5z"/></svg></a></div>');

// scroll reveal (runs early so content always appears)
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

// icons turn horizontal at the end of the page
const fl=document.querySelector('.float');
function atEnd(){fl.classList.toggle('open',innerHeight+scrollY>=document.documentElement.scrollHeight-300)}
addEventListener('scroll',atEnd,{passive:true});
addEventListener('resize',atEnd);
atEnd();

// menu
const burger=document.getElementById('burger'),menu=document.getElementById('menu');
burger.onclick=()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)};

// page transitions
const cur=document.querySelector('.curtain'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
addEventListener('pageshow',e=>{if(e.persisted)cur.classList.remove('in')});
document.querySelectorAll('a[href]').forEach(a=>{
 const h=a.getAttribute('href');
 if(!h.endsWith('.html')&&!h.includes('.html#'))return;
 a.addEventListener('click',e=>{
  if(still||e.metaKey||e.ctrlKey||e.shiftKey)return;
  e.preventDefault();cur.classList.add('in');setTimeout(()=>location.href=a.href,500);
 });
});

// cursor glow (mouse only)
const glow=document.querySelector('.glow');
if(matchMedia('(pointer:fine)').matches){let gx=0,gy=0,t=false;addEventListener('mousemove',e=>{gx=e.clientX;gy=e.clientY;if(!t){t=true;requestAnimationFrame(()=>{glow.style.transform='translate('+(gx-210)+'px,'+(gy-210)+'px)';t=false})}})}
// portfolio filter
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 document.querySelectorAll('.work .ph').forEach(c=>c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.c!==b.dataset.f));
});

// quote form opens WhatsApp with the message filled in
const qf=document.getElementById('qf');
if(qf)qf.onsubmit=e=>{
 e.preventDefault();
 const v=id=>document.getElementById(id).value.trim(),err=document.getElementById('err');
 if(!v('n')||!v('m')){err.textContent='Please enter your name and project details.';return}
 err.textContent='';
 const t='Hi BLACK FRAME, I’d like a quote.\nName: '+v('n')+'\nBusiness: '+(v('b')||'-')+'\nService: '+v('s')+'\nProject: '+v('m');
 window.open('https://wa.me/918799360640?text='+encodeURIComponent(t),'_blank');
};
// interactive quotes: click a line for another one
document.querySelectorAll('.qt').forEach(q=>{
 const lines=[q.textContent.trim(),...(q.dataset.alt||'').split('|')].filter(Boolean);
 let i=0;
 const draw=()=>{q.innerHTML=lines[i].split(' ').map((w,n)=>'<span class="w" style="animation-delay:'+n*60+'ms">'+w+'</span>').join(' ')};
 const next=()=>{i=(i+1)%lines.length;draw()};
 draw();
 q.onclick=next;
 q.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();next()}};
});
// play reels only while visible
const vio=new IntersectionObserver(es=>es.forEach(e=>{
 const v=e.target;
 if(e.isIntersecting){v.play().catch(()=>{})}else{v.pause()}
}),{threshold:.25});
document.querySelectorAll('video').forEach(v=>vio.observe(v));