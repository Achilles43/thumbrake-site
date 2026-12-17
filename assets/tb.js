/* tb.js v2 — Thumbrake: tracking, lead forms, menu, video, + motion layer
   (smooth scroll, reveal, split text, counters, cursor, magnetic, marquee,
   feed "thumb-brake" demo, pinned horizontal works, steps progress, FAQ). */
(function(){
var D=document, W=window, root=D.documentElement;
var RM0=W.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,RM=false;
var FINE=W.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches;
var $=function(s,c){return (c||D).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s))};
var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};

/* ---------------- tracking (unchanged API) ---------------- */
W.dataLayer=W.dataLayer||[];
/* Meta Pixel — Thumbrake Pixel */
(function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)})(W,D,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','1198980606161284');fbq('track','PageView');
(function(){var seg=location.pathname.split('/').filter(Boolean);if(seg.length&&['privacy','team','plan'].indexOf(seg[0])<0){fbq('track','ViewContent',{content_name:(D.title||'').split(' — ')[0].slice(0,80),content_category:seg[0],content_ids:[seg.join('/')],content_type:'service'})}})();
function eid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)}
W.tbTrack=function(ev,p){try{var o={event:ev};for(var k in p||{})o[k]=p[k];dataLayer.push(o);if(!W.fbq)return;p=p||{};
 if(ev==='generate_lead')fbq('track','Lead',{content_name:p.form||'form',content_category:p.need||'',value:0,currency:'USD'},{eventID:eid()});
 else if(ev==='contact_click')fbq('track','Contact',{method:p.method||''},{eventID:eid()});
 else if(ev==='quiz_start')fbq('trackCustom','QuizStart');
 else if(ev==='quiz_complete')fbq('trackCustom','QuizComplete',{plan:p.plan||''});
 else if(ev==='team_pick')fbq('trackCustom','TeamPick',{project:p.project||''});
}catch(e){}};
D.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'',m=null;
 if(/wa\.me|whatsapp/i.test(h))m='whatsapp';else if(/t\.me\//i.test(h))m='telegram';else if(/^tel:/i.test(h))m='phone';else if(/^mailto:/i.test(h))m='email';
 if(m)tbTrack('contact_click',{method:m,link_url:h})},true);

/* ---------------- theme ---------------- */
var tgls=$$('.tgl');
function setTheme(t){if(t==='dark')root.setAttribute('data-theme','dark');else root.removeAttribute('data-theme');try{localStorage.setItem('tb-theme',t)}catch(e){}
 var m=$('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='dark'?'#0E0E0E':'#F3EFE6')}
tgls.forEach(function(b){b.addEventListener('click',function(){var d=root.getAttribute('data-theme')==='dark';setTheme(d?'light':'dark');tbTrack('theme_toggle',{theme:d?'light':'dark'})})});

/* ---------------- mobile menu ---------------- */
var bg=$('.burger');
if(bg){bg.addEventListener('click',function(e){e.stopPropagation();var o=D.body.classList.toggle('menu-open');bg.setAttribute('aria-expanded',o);if(W.__lenis){o?__lenis.stop():__lenis.start()}});
 D.addEventListener('keydown',function(e){if(e.key==='Escape'){D.body.classList.remove('menu-open');if(W.__lenis)__lenis.start()}});
 $$('.mnav a').forEach(function(a){a.addEventListener('click',function(){D.body.classList.remove('menu-open');if(W.__lenis)__lenis.start()})})}

/* ---------------- smooth scroll (Lenis) ---------------- */
var scrollY=W.pageYOffset, ticking=false, subs=[];
function onScroll(fn){subs.push(fn)}
function emit(){scrollY=W.pageYOffset;subs.forEach(function(f){f(scrollY)})}
function startLenis(){
 if(RM0||!W.Lenis)return false;
 var l=new Lenis({duration:1.15,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t))},smoothWheel:true,touchMultiplier:1.4});
 W.__lenis=l;l.on('scroll',emit);
 function raf(t){l.raf(t);requestAnimationFrame(raf)}requestAnimationFrame(raf);
 $$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var id=a.getAttribute('href');if(id.length<2)return;var t=$(id);if(!t)return;e.preventDefault();l.scrollTo(t,{offset:-80})})});
 return true}
if(!startLenis()){W.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(function(){emit();ticking=false})}},{passive:true})}
W.addEventListener('resize',function(){emit()});

/* ---------------- progress + nav hide ---------------- */
var pr=$('.prog'), top=$('.top'), lastY=0;
onScroll(function(y){var h=root.scrollHeight-innerHeight;if(pr)pr.style.transform='scaleX('+(h>0?y/h:0)+')';
 if(top&&!D.body.classList.contains('menu-open')){if(y>lastY+6&&y>160)top.classList.add('hide');else if(y<lastY-6)top.classList.remove('hide')}lastY=y});

/* ---------------- split words ---------------- */
$$('[data-split]').forEach(function(el){
 var i=0;(function walk(n){$$(':scope > *',n);Array.prototype.slice.call(n.childNodes).forEach(function(c){
  if(c.nodeType===3){var parts=c.textContent.split(/(\s+)/),f=D.createDocumentFragment();parts.forEach(function(p){if(!p)return;if(/^\s+$/.test(p)){f.appendChild(D.createTextNode(p));return}
   var w=D.createElement('span');w.className='sw-w';var s=D.createElement('span');s.textContent=p;s.style.setProperty('--i',i++);w.appendChild(s);f.appendChild(w)});n.replaceChild(f,c)}
  else if(c.nodeType===1&&!c.classList.contains('hl')&&c.tagName!=='BR'){walk(c)}
  else if(c.nodeType===1&&c.classList.contains('hl')){var w2=D.createElement('span');w2.className='sw-w';w2.style.overflow='visible';var s2=D.createElement('span');s2.style.setProperty('--i',i++);c.parentNode.replaceChild(w2,c);s2.appendChild(c);w2.appendChild(s2)}
 })})(el);
 el.setAttribute('data-rv','t');el.style.opacity=1;el.style.transform='none'});

/* ---------------- reveal ---------------- */
var rv=$$('[data-rv],.in-view');
if(!('IntersectionObserver'in W)||RM){rv.forEach(function(e){e.classList.add('in')})}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});rv.forEach(function(e){io.observe(e)})}

/* ---------------- counters ---------------- */
$$('[data-count]').forEach(function(el){var end=parseFloat(el.getAttribute('data-count'));
 function run(){if(RM){el.textContent=end;return}var t0=null;function st(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1500);p=1-Math.pow(1-p,4);el.textContent=Math.round(end*p);if(p<1)requestAnimationFrame(st)}requestAnimationFrame(st)}
 if('IntersectionObserver'in W){var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){run();o.disconnect()}},{threshold:.6});o.observe(el)}else run()});

/* ---------------- videos: play when visible + sound ---------------- */
$$('video').forEach(function(v){if('IntersectionObserver'in W){new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})},{threshold:.3}).observe(v)}});
$$('.snd').forEach(function(s){var box=s.parentNode,v=box.querySelector('video');if(!v)return;
 s.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var on=v.muted;
  $$('video').forEach(function(x){if(x!==v){x.muted=true;var b=x.parentNode.querySelector('.snd');if(b)b.textContent='🔊 ხმით ნახვა'}});
  v.muted=!on;if(on){v.currentTime=0;v.play()}s.textContent=on?'🔇 ხმის გამორთვა':'🔊 ხმით ნახვა';if(on)tbTrack('video_sound',{video:v.dataset.name||''})})});

/* ---------------- marquee (velocity reactive) ---------------- */
var mqs=$$('.mq .tr').map(function(tr){return {el:tr,x:0,dir:tr.parentNode.hasAttribute('data-rev')?1:-1}});
if(mqs.length&&!RM){var vel=0,prevY=W.pageYOffset;
 onScroll(function(y){vel=clamp((y-prevY),-60,60);prevY=y});
 (function loop(){vel*=.9;mqs.forEach(function(m){var w=m.el.scrollWidth/2;m.x+=m.dir*(0.6+Math.abs(vel)*.35)*(vel<-1?-1:1);if(m.x<-w)m.x+=w;if(m.x>0)m.x-=w;m.el.style.transform='translate3d('+m.x+'px,0,0)'});requestAnimationFrame(loop)})()}

/* ---------------- custom cursor + magnetic ---------------- */
if(FINE&&!RM){
 var c=D.createElement('div');c.className='cur';c.innerHTML='<span></span>';var dt=D.createElement('div');dt.className='cur-dot';D.body.appendChild(c);D.body.appendChild(dt);
 var mx=-100,my=-100,cx=-100,cy=-100,lab=c.firstChild;
 D.addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;D.body.classList.add('has-cur');dt.style.transform='translate('+mx+'px,'+my+'px)'});
 D.addEventListener('mouseleave',function(){D.body.classList.remove('has-cur')});
 (function f(){cx+=(mx-cx)*.18;cy+=(my-cy)*.18;c.style.transform='translate('+cx+'px,'+cy+'px)';requestAnimationFrame(f)})();
 D.addEventListener('mouseover',function(e){var t=e.target.closest('[data-cur],a,button,summary,.opt,input,select');c.classList.remove('hov','lbl');lab.textContent='';
  if(!t)return;var l=t.getAttribute&&t.getAttribute('data-cur');if(l){c.classList.add('lbl');lab.textContent=l}else if(!/INPUT|SELECT/.test(t.tagName))c.classList.add('hov')});
 $$('.btn,.tgl,.burger').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;b.style.translate=(x*.18)+'px '+(y*.25)+'px'});
  b.addEventListener('mouseleave',function(){b.style.translate=''})});
}

/* ---------------- hero: sticker parallax + phone tilt ---------------- */
var stage=$('.stage');
if(stage&&FINE&&!RM){var ph=$('.phone',stage),sks=$$('.stk',stage);
 W.addEventListener('mousemove',function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
  if(ph)ph.style.transform='rotate(4deg) rotateY('+(x*14)+'deg) rotateX('+(-y*10)+'deg)';
  sks.forEach(function(s,i){var k=(i+1)*14;s.style.transform='translate('+(x*k)+'px,'+(y*k)+'px)'})})}
if(stage&&!RM){onScroll(function(y){if(y>innerHeight*1.2)return;$$('.stk',stage).forEach(function(s,i){s.style.marginTop=(-y*(.08+i*.05))+'px'})})}

/* ---------------- feed demo: scroll fast, then STOP on our reel ---------------- */
var feed=$('.feed');
if(feed&&!RM){var fp=$('.fphone',feed),strip=$('.strip',feed),meter=$('.meter',feed),lbl=meter&&$('b',meter),bar=meter&&$('.bar i',meter),blur=$('.blur',feed);
 var posts=$$('.post',strip),usIdx=posts.findIndex(function(p){return p.classList.contains('us')}),stopped=false;
 function upd(){var r=feed.getBoundingClientRect(),total=feed.offsetHeight-innerHeight,p=clamp(-r.top/total,0,1),ph=posts[0].offsetHeight;
  // ease-out: fast at start, brakes to a halt on our reel at p=.72
  var q=clamp(p/.72,0,1),e=1-Math.pow(1-q,3.2),y=e*usIdx*ph;strip.style.transform='translate3d(0,'+(-y)+'px,0)';
  var spd=q<1?(1-q)*1:0;if(bar){bar.style.setProperty('--spd',Math.max(.03,spd));bar.style.background=spd<.05?'var(--lime)':'var(--hot)'}
  if(blur)blur.style.setProperty('--bl',(spd*6).toFixed(1)+'px');
  var s=q>=1;if(s!==stopped){stopped=s;fp.classList.toggle('stopped',s);if(lbl)lbl.textContent=s?'გაჩერდა ✋':'სქროლავს…';if(s)tbTrack('feed_demo_stop',{})}}
 onScroll(upd);upd()}

/* ---------------- pinned horizontal works ---------------- */
var hw=$('.hw');
if(hw&&!RM){var tr=$('.track',hw);
 function size(){if(innerWidth<=640){hw.style.height='';tr.style.transform='';return}var d=tr.scrollWidth-innerWidth;hw.style.height=(innerHeight+Math.max(0,d))+'px'}
 function mv(){if(innerWidth<=640)return;var r=hw.getBoundingClientRect(),d=tr.scrollWidth-innerWidth,p=clamp(-r.top/(hw.offsetHeight-innerHeight||1),0,1);tr.style.transform='translate3d('+(-p*d)+'px,0,0)'}
 size();W.addEventListener('resize',size);W.addEventListener('load',size);onScroll(mv);mv()}

/* ---------------- services stack: scale back as next card covers ---------------- */
var cards=$$('.stack .sc');
if(cards.length&&!RM){onScroll(function(){if(innerWidth<=1020){cards.forEach(function(c){c.style.transform=''});return}
 cards.forEach(function(c,i){var n=cards[i+1];if(!n){c.style.transform='';return}var a=c.getBoundingClientRect(),b=n.getBoundingClientRect(),ov=clamp((a.bottom-b.top)/a.height,0,1);c.style.transform='scale('+(1-ov*.06)+')';c.style.filter='brightness('+(1-ov*.12)+')'})})}

/* ---------------- steps progress fill ---------------- */
$$('.steps').forEach(function(s){var f=D.createElement('i');f.className='fill';s.appendChild(f);
 onScroll(function(){var r=s.getBoundingClientRect(),p=clamp((innerHeight*.85-r.top)/(r.height+innerHeight*.35),0,1);f.style.transform='scaleX('+p+')'})});

/* ---------------- FAQ smooth accordion ---------------- */
$$('.faq details').forEach(function(d){var s=$('summary',d),a=$('.ans',d);if(!a||RM)return;
 s.addEventListener('click',function(e){e.preventDefault();if(d.open){var h=a.scrollHeight;a.animate([{height:h+'px'},{height:'0px'}],{duration:350,easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish=function(){d.open=false;if(W.__lenis)__lenis.resize()}}
  else{d.open=true;var h2=a.scrollHeight;a.animate([{height:'0px'},{height:h2+'px'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish=function(){if(W.__lenis)__lenis.resize()};tbTrack('faq_open',{q:s.textContent.slice(0,60)})}})});

/* ---------------- footer wordmark letters ---------------- */
$$('.foot .word').forEach(function(w){var t=w.textContent;w.textContent='';t.split('').forEach(function(ch){var s=D.createElement('span');s.textContent=ch;w.appendChild(s)})});

/* ---------------- works filter ---------------- */
$$('.flt').forEach(function(f){var bs=$$('button',f),items=$$('[data-cat]',f.parentNode);
 bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.toggle('on',x===b)});var c=b.dataset.f;
  items.forEach(function(it){var show=c==='all'||it.dataset.cat===c;it.classList.toggle('hide',!show)});if(W.__lenis)__lenis.resize()})})});

/* ---------------- lead forms (unchanged behaviour) ---------------- */
var WORKER='https://snowy-fire-6121.kvaratskhelia-giorgi777.workers.dev';
W.tbSend=function(rec){try{fetch(WORKER+'/offer',{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'text/plain'},body:JSON.stringify(rec)}).catch(function(){})}catch(e){}};
W.tbContact=function(c){c=(c||'').trim();var mail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c),tel=/^[+\d][\d\s()-]{6,}$/.test(c);return {ok:mail||tel,email:mail?c:'',phone:tel?c:''}};
$$('form.lf[data-src]').forEach(function(f){var h=$('.hint',f);
 f.addEventListener('submit',function(e){e.preventDefault();var E=f.elements,name=E.name.value.trim(),c=tbContact(E.contact.value),biz=E.biz?E.biz.value.trim():'',sel=E.q?E.q.options[E.q.selectedIndex].text:'';
  if(!name||!c.ok){h.textContent='შეიყვანე სახელი და სწორი ტელეფონი ან მეილი.';h.style.color='var(--hot)';f.animate&&f.animate([{transform:'translateX(0)'},{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'translateX(0)'}],{duration:300});return}
  var src=f.dataset.src;
  tbSend({lang:'ka',name:name,email:c.email,phone:c.phone,business:biz,url:location.href,answers:{industry:biz,goal:src,website:sel,needs:[src]},services:['[Thumbrake] '+src],summaryEn:'Thumbrake lead — '+src+(sel?' — '+sel:''),summaryKa:'Thumbrake ლიდი — '+src+(sel?' — '+sel:'')});
  tbTrack('generate_lead',{form:src});f.classList.add('done')})});

emit();
})();
/* mega menu: click toggle + outside close */
(function(){var dd=document.querySelectorAll('.dd');dd.forEach(function(d){var b=d.querySelector('button');b.addEventListener('click',function(e){e.stopPropagation();var o=d.classList.toggle('open');b.setAttribute('aria-expanded',o)})});
document.addEventListener('click',function(e){dd.forEach(function(d){if(!d.contains(e.target)){d.classList.remove('open');d.querySelector('button').setAttribute('aria-expanded','false')}})});
document.addEventListener('keydown',function(e){if(e.key==='Escape')dd.forEach(function(d){d.classList.remove('open')})})})();
/* clients wall: filter, tap-to-flip, stamp-in, 2-row marquee */
(function(){
var RM=false;
document.querySelectorAll('.cw-wrap').forEach(function(w){var bs=w.querySelectorAll('.cw-flt button'),ts=w.querySelectorAll('.ct2:not(.next)'),grid=w.querySelector('.cw');
 bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.toggle('on',x===b)});var c=b.dataset.f;
  ts.forEach(function(t){var show=c==='all'||(' '+t.dataset.cat+' ').indexOf(' '+c+' ')>-1;t.classList.toggle('out',!show)});
  grid.classList.remove('in');void grid.offsetWidth;grid.classList.add('in');if(window.__lenis)__lenis.resize();window.tbTrack&&tbTrack('clients_filter',{f:c})})});
 ts.forEach(function(t){t.addEventListener('click',function(){if(matchMedia('(hover:none)').matches){var o=t.classList.contains('flip');ts.forEach(function(x){x.classList.remove('flip')});if(!o)t.classList.add('flip')}})})});
document.querySelectorAll('.mq2 .row').forEach(function(r,i){if(RM)return;var x=i%2?-r.scrollWidth/2:0,dir=i%2?1:-1,v=0,py=pageYOffset;
 window.addEventListener('scroll',function(){v=Math.max(-50,Math.min(50,pageYOffset-py));py=pageYOffset},{passive:true});
 (function f(){v*=.9;var w=r.scrollWidth/2;x+=dir*(.5+Math.abs(v)*.3);if(x<-w)x+=w;if(x>0)x-=w;r.style.transform='translate3d('+x+'px,0,0)';requestAnimationFrame(f)})()});
})();
/* scroll scenes engine: sets --p (0..1) and cumulative .stN classes */
(function(){
var RM=false;
var sc=[].slice.call(document.querySelectorAll('.scene'));
sc.forEach(function(s){s._n=+s.dataset.steps||4;s._st=-1});
function setStep(s,st){if(st===s._st)return;for(var k=1;k<=s._n;k++)s.classList.toggle('st'+k,k<=st);if(st>s._st&&st===s._n&&window.tbTrack)tbTrack('scene_done',{scene:s.dataset.name||''});s._st=st}
if(RM){sc.forEach(function(s){s.style.setProperty('--p',1);setStep(s,s._n)});}
var rf=[].slice.call(document.querySelectorAll('.reels-focus'));
function tick(){var vh=innerHeight;
 sc.forEach(function(s){var r=s.getBoundingClientRect();if(r.bottom<-vh||r.top>2*vh)return;var tot=s.offsetHeight-vh;var p=tot>0?Math.max(0,Math.min(1,-r.top/tot)):(r.top<vh*.5?1:0);
  s.style.setProperty('--p',p.toFixed(4));var st=Math.min(s._n,Math.floor(p*(s._n+0.999)*1.0+0.0001));if(p>=.97)st=s._n;setStep(s,st)});
 rf.forEach(function(s){var r=s.getBoundingClientRect(),c=r.top+r.height/2,on=Math.abs(c-vh/2)<vh*.22&&innerWidth>1020;if(on!==s._on){s._on=on;s.classList.toggle('focus',on)}});
 requestAnimationFrame(tick)}
if(!RM)requestAnimationFrame(tick);
// funnel drop positions
document.querySelectorAll('.s-funnel .drops').forEach(function(d){for(var i=0;i<14;i++){var e=document.createElement('i');e.style.setProperty('--x',(8+Math.random()*84)+'%');e.style.setProperty('--d',(-Math.random()*2.4)+'s');d.appendChild(e)}});
})();
/* founder avatar: face follows cursor, wave on tap/first view */
(function(){var av=document.querySelector('.av');if(!av)return;var f=av.querySelector('.face');
 if(window.matchMedia&&matchMedia('(hover:hover)').matches){window.addEventListener('mousemove',function(e){var r=av.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;var dx=(e.clientX-(r.left+r.width/2))/innerWidth,dy=(e.clientY-(r.top+r.height/2))/innerHeight;f.style.transform='translate('+(dx*10).toFixed(1)+'px,'+(dy*8).toFixed(1)+'px)'})}
 function wave(){av.classList.remove('wave');void av.offsetWidth;av.classList.add('wave');setTimeout(function(){av.classList.remove('wave')},2200)}
 av.addEventListener('click',wave);
 if('IntersectionObserver'in window){var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){setTimeout(wave,500);o.disconnect()}},{threshold:.6});o.observe(av)}})();

/* team: project picker */
(function(){var w=document.querySelector('#team .tpb'),g=document.querySelector('#team .roles');if(!w||!g)return;
w.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var on=b.classList.contains('on');
w.querySelectorAll('button').forEach(function(x){x.classList.remove('on')});
if(on){g.classList.remove('pick');g.querySelectorAll('.rl').forEach(function(r){r.classList.remove('off')});return}
b.classList.add('on');g.classList.add('pick');var rs=b.dataset.roles.split(' ');
g.querySelectorAll('.rl').forEach(function(r){r.classList.toggle('off',rs.indexOf(r.dataset.r)<0)});
if(window.tbTrack)tbTrack('team_pick',{project:b.textContent})});})();
