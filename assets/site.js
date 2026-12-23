(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;

// header + menu
const hdr=$('.hdr');const onS=()=>hdr&&hdr.classList.toggle('scrolled',scrollY>30);onS();addEventListener('scroll',onS,{passive:true});
const bg=$('.burger'),nav=$('.nav');if(bg){bg.addEventListener('click',()=>{const o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)});$$('.nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')))}

// split giant letters
$$('[data-split]').forEach(el=>{const t=el.textContent;el.textContent='';[...t].forEach((c,i)=>{const s=document.createElement('span');s.textContent=c;s.style.animationDelay=(.08*i+.1)+'s';el.appendChild(s)})});
requestAnimationFrame(()=>setTimeout(()=>document.body.classList.add('is-in'),60));

// count up
const fmt=(n,d)=>n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
function count(el){if(el.dataset.done)return;el.dataset.done=1;const to=+el.dataset.count,d=+(el.dataset.dec||0),pre=el.dataset.pre||'',suf=el.dataset.suf||'';if(reduce){el.textContent=pre+fmt(to,d)+suf;return}const t0=performance.now(),dur=1600;(function f(t){const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=pre+fmt(to*e,d)+suf;if(p<1)requestAnimationFrame(f)})(t0)}
setTimeout(()=>$$('.hero [data-count]').forEach(count),1500);

// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');$$('[data-count]',e.target).forEach(count);io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -40px'});
$$('.reveal').forEach(el=>io.observe(el));

// hero parallax (cursor)
const hero=$('.hero');
if(hero&&fine&&!reduce){
 const L=[[ '.portrait',18,6],['.giant.back',-34,0],['.giant.outline',-34,0],['.fc1',26,4],['.fc2',38,5],['.ticket',30,10]].map(([s,m,r])=>({el:$(s,hero),m,r})).filter(o=>o.el);
 let tx=0,ty=0,cx=0,cy=0;
 hero.addEventListener('mousemove',e=>{const b=hero.getBoundingClientRect();tx=(e.clientX-b.left)/b.width-.5;ty=(e.clientY-b.top)/b.height-.5});
 hero.addEventListener('mouseleave',()=>{tx=0;ty=0});
 (function loop(){if(innerWidth<=980){L.forEach(o=>o.el.style.transform='');requestAnimationFrame(loop);return}cx+=(tx-cx)*.07;cy+=(ty-cy)*.07;L.forEach(o=>{const base=o.el.classList.contains('portrait')||o.el.classList.contains('giant')?'translateX(-50%) ':'';const rot=o.el.classList.contains('ticket')?' rotate('+(-8+cx*o.r)+'deg)':(o.el.classList.contains('portrait')?' rotateY('+(cx*o.r)+'deg)':'');o.el.style.transform=base+'translate3d('+(cx*o.m)+'px,'+(cy*o.m*.6)+'px,0)'+rot});requestAnimationFrame(loop)})();
}

// glow
const gl=$('.glow');if(gl&&fine){addEventListener('mousemove',e=>{gl.style.left=e.clientX+'px';gl.style.top=e.clientY+'px'},{passive:true})}

// scroll story
const story=$('.story');
if(story){
 const slides=$$('.slide',story),rows=$$('.ledger li',story),fl=$$('.floaters svg',story),cnt=$('.counter b',story),bar=$('.counter i',story);
 const cols=(story.dataset.colors||'').split(',');let cur=-1;
 const set=i=>{if(i===cur)return;cur=i;slides.forEach((s,k)=>s.classList.toggle('on',k===i));rows.forEach(r=>{const k=+r.dataset.step;r.classList.toggle('on',k===i);r.classList.toggle('seen',k<=i)});if(cols[i])story.style.backgroundColor=cols[i];if(cnt)cnt.textContent=String(i+1).padStart(2,'0');$$('[data-count]',slides[i]).forEach(count)};
 const desk=()=>innerWidth>920;
 const onScroll=()=>{if(!desk()){story.style.backgroundColor='';return}const b=story.getBoundingClientRect(),h=b.height-innerHeight,p=Math.min(1,Math.max(0,-b.top/h));set(Math.min(slides.length-1,Math.floor(p*slides.length*.999)));if(bar)bar.style.setProperty('--p',p);fl.forEach((f,k)=>{const sp=+(f.dataset.speed||1);f.style.transform='translate3d(0,'+(-p*260*sp)+'px,0) rotate('+(p*120*(k%2?1:-1))+'deg)'})};
 if(desk())set(0);addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
 if(!desk())$$('[data-count]',story).forEach(el=>io.observe(el.closest('.slide')||el));
}

// lightbox
const lb=$('.lb');if(lb){const im=$('img',lb);$$('[data-zoom]').forEach(b=>b.addEventListener('click',()=>{im.src=b.dataset.zoom;im.alt=b.querySelector('img')?.alt||'';lb.classList.add('open')}));lb.addEventListener('click',e=>{if(e.target!==im)lb.classList.remove('open')});addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('open')})}

// article: progress + toc
const prog=$('.progress'),prose=$('.prose');
if(prog&&prose){addEventListener('scroll',()=>{const b=prose.getBoundingClientRect();prog.style.width=Math.min(100,Math.max(0,(-b.top+innerHeight*.3)/b.height*100))+'%'},{passive:true})}
const tl=$$('.toc a');if(tl.length){const hs=tl.map(a=>$(a.getAttribute('href'))).filter(Boolean);const tio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){tl.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}}),{rootMargin:'-20% 0px -70% 0px'});hs.forEach(h=>tio.observe(h))}

// year
$$('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
})();
