/* Thumbrake industry-page demos. Each .dm[data-demo] reads its JSON config. All data is illustrative. */
(function(){
const h=(t,a={},...k)=>{const e=document.createElement(t);for(const[x,v]of Object.entries(a)){if(x==='on')for(const[ev,f]of Object.entries(v))e.addEventListener(ev,f);else if(x==='html')e.innerHTML=v;else if(v!==false&&v!=null)e.setAttribute(x,v===true?'':v)}k.flat().forEach(c=>c!=null&&e.append(c.nodeType?c:document.createTextNode(c)));return e};
const okBox=(t,s)=>h('div',{class:'ok'},t,s?h('small',{},s):null);
const R={};

/* ---------- building / apartment picker ---------- */
R.building=(el,c)=>{
 const ST={f:'თავისუფალი',r:'დაჯავშნილი',s:'გაყიდული'};
 const pat=c.pattern; // rows top->bottom, chars f/r/s
 let room=0,sel=null;
 const tw=h('div',{class:'tw'}),side=h('div',{});
 const types=[1,2,3,2];const areas={1:[42,48],2:[64,72],3:[88,104]};
 const cells=[];
 pat.forEach((row,ri)=>{const fl=pat.length-ri+c.floor0-1;const r=h('div',{class:'fl'},h('em',{},fl));
  [...row].forEach((s,ci)=>{const rooms=types[ci];const a=areas[rooms][(fl+ci)%2];const id=fl+'0'+(ci+1);
   const b=h('button',{class:'ap '+s,type:'button','aria-label':`ბინა ${id}, ${rooms} ოთახიანი, ${ST[s]}`});
   b.dataset.rooms=rooms;cells.push({b,s,rooms,a,id,fl});b.addEventListener('click',()=>pick(cells.find(x=>x.b===b)));r.append(b)});tw.append(r)});
 tw.append(h('div',{class:'gr'}));
 const filt=h('div',{class:'pills'},...[['ყველა',0],['1 ოთახი',1],['2 ოთახი',2],['3 ოთახი',3]].map(([t,v])=>{const p=h('button',{class:'pill'+(v===0?' on':''),type:'button'},t);p.onclick=()=>{room=v;filt.querySelectorAll('.pill').forEach(x=>x.classList.toggle('on',x===p));cells.forEach(x=>x.b.classList.toggle('dim',v&&x.rooms!==v))};return p}));
 const plan=rooms=>{const P={1:[[0,0,60,100,'მისაღები'],[60,0,40,55,'საძინ.'],[60,55,40,45,'სვ.წ.']],2:[[0,0,55,100,'მისაღები'],[55,0,45,50,'საძინ. 1'],[55,50,45,50,'საძინ. 2']],3:[[0,0,45,100,'მისაღები'],[45,0,30,50,'საძინ. 1'],[75,0,25,50,'საძინ. 2'],[45,50,55,50,'საძინ. 3']]}[rooms];
  return h('div',{class:'plan'},...P.map(([x,y,w,hh,t])=>h('span',{style:`left:${x}%;top:${y}%;width:${w}%;height:${hh}%`},t)))};
 function pick(x){cells.forEach(y=>y.b.classList.toggle('sel',y===x));sel=x;
  side.replaceChildren(h('h4',{},'ბინა №'+x.id),h('p',{class:'sm'},x.fl+' სართული'),plan(x.rooms),
   h('dl',{},h('dt',{},'ოთახები'),h('dd',{},x.rooms+1+' ('+x.rooms+' საძინებელი)'),h('dt',{},'ფართი'),h('dd',{},x.a+' მ²'),h('dt',{},'სტატუსი'),h('dd',{class:'st-'+x.s},ST[x.s])),
   x.s==='s'?h('p',{class:'sm'},'ეს ბინა გაყიდულია. აირჩიე მწვანე ბინა.'):h('button',{class:'go',type:'button',on:{click:e=>{e.target.replaceWith(okBox('მოთხოვნა გაიგზავნა ✓','ფასს და განვადებას გაყიდვების მენეჯერი გიგზავნის. ლიდი უკვე CRM-შია.'))}}},'ფასის და განვადების მოთხოვნა →'))}
 side.append(h('h4',{},'აირჩიე ბინა'),h('p',{class:'sm'},'დააკლიკე ნებისმიერ ბინას შენობაზე.'),h('div',{class:'lg',style:'flex-direction:column;gap:8px'},h('span',{},h('i',{style:'background:var(--lime)'}),'თავისუფალი'),h('span',{},h('i',{style:'background:#F6C64E'}),'დაჯავშნილი'),h('span',{},h('i',{style:'background:var(--bg2)'}),'გაყიდული')));
 el.append(filt,h('div',{class:'bld'},tw,side));
};

/* ---------- menu + table booking ---------- */
R.menu=(el,c)=>{
 const tabs=h('div',{class:'pills'}),list=h('div',{class:'items'}),wrap=h('div',{});
 const show=i=>{tabs.querySelectorAll('.pill').forEach((p,j)=>p.classList.toggle('on',i===j));list.replaceChildren(...c.cats[i].items.map(([e,n,d,t])=>h('div',{class:'it'},h('span',{class:'em'},e),h('div',{},h('b',{},n),h('small',{},d)),t?h('span',{class:'tg'},t):h('span',{}))))};
 c.cats.forEach((k,i)=>tabs.append(h('button',{class:'pill',type:'button',on:{click:()=>show(i)}},k.n)));
 show(0);
 let g=2,tm=null;const gb=h('b',{},g);
 const times=h('div',{class:'pills'},...c.times.map((t,i)=>{const p=h('button',{class:'pill',type:'button',disabled:c.busy.includes(i)},t);p.onclick=()=>{tm=t;times.querySelectorAll('.pill').forEach(x=>x.classList.toggle('on',x===p))};return p}));
 const book=h('div',{},h('div',{class:'lbl'},'მაგიდის ჯავშანი · დღეს'),h('div',{class:'row'},h('span',{class:'cnt'},h('button',{type:'button','aria-label':'ნაკლები',on:{click:()=>{g=Math.max(1,g-1);gb.textContent=g}}},'−'),gb,h('button',{type:'button','aria-label':'მეტი',on:{click:()=>{g=Math.min(12,g+1);gb.textContent=g}}},'+')),h('span',{class:'sm',style:'margin:0'},'სტუმარი')),h('div',{style:'height:10px'}),times);
 const btn=h('button',{class:'go',type:'button'},'დაჯავშნა →');
 btn.onclick=()=>{if(!tm){times.animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:300});return}btn.replaceWith(okBox(`მაგიდა დაჯავშნილია ✓ ${tm}, ${g} სტუმარი`,'დადასტურება SMS-ით მოვა, რესტორანი ჯავშანს ადმინკაში ხედავს.'))};
 book.append(btn);
 el.append(tabs,list,book);
};

/* ---------- class schedule ---------- */
R.schedule=(el,c)=>{
 const tabs=h('div',{class:'pills'}),list=h('div',{});
 const state=c.days.map(d=>d.cls.map(x=>({...x,me:false})));
 const show=i=>{tabs.querySelectorAll('.pill').forEach((p,j)=>p.classList.toggle('on',i===j));
  list.replaceChildren(...state[i].map(x=>{const left=x.cap-x.taken;const row=h('div',{class:'cls'+(left<=0&&!x.me?' full':'')});
   const bar=h('i',{style:`width:${Math.min(100,x.taken/x.cap*100)}%`});
   const b=h('button',{class:'go',type:'button'},x.me?'✓ ჩაწერილი':left<=0?'სავსეა':'ჩაწერა');
   b.onclick=()=>{if(x.me||left<=0)return;x.me=true;x.taken++;show(i)};
   row.append(h('time',{},x.t),h('div',{},h('b',{},x.n),h('small',{},x.coach+' · '+(x.me?'შენ ხარ ჩაწერილი':left>0?`დარჩა ${left} ადგილი`:'ადგილი აღარ არის')),h('div',{class:'sp'},bar)),b);return row}))};
 c.days.forEach((d,i)=>tabs.append(h('button',{class:'pill',type:'button',on:{click:()=>show(i)}},d.d)));
 show(0);el.append(tabs,list);
};

/* ---------- availability calendar (hotel) ---------- */
R.calendar=(el,c)=>{
 const wk=h('div',{class:'wk'},...['ორ','სამ','ოთხ','ხუთ','პარ','შაბ','კვ'].map(x=>h('span',{},x)));
 const days=h('div',{class:'days'}),sum=h('div',{class:'sum'});let a=null,b=null;
 const blocked=new Set(c.blocked);
 for(let i=0;i<c.offset;i++)days.append(h('span',{class:'d e'}));
 const btns=[];
 for(let d=1;d<=c.days;d++){const x=h('button',{class:'d'+(blocked.has(d)?' x':''),type:'button',disabled:blocked.has(d)},d);x.onclick=()=>click(d);btns[d]=x;days.append(x)}
 const paint=()=>{for(let d=1;d<=c.days;d++){const x=btns[d];x.classList.toggle('a',d===a);x.classList.toggle('b',d===b);x.classList.toggle('in',a&&b&&d>a&&d<b)}};
 function click(d){if(!a||b||d<=a){a=d;b=null}else{for(let k=a;k<=d;k++)if(blocked.has(k)){a=d;b=null;paint();msg('შუაში დაკავებული ღამეა. აირჩიე სხვა დღეები.');return}b=d}paint();
  if(a&&b){const n=b-a;sum.replaceChildren(h('div',{class:'lbl',style:'margin-top:0'},'ოთახი'),h('div',{class:'pills'},...c.rooms.map((r,i)=>{const p=h('button',{class:'pill'+(i===0?' on':''),type:'button'},r);p.onclick=()=>sum.querySelectorAll('.pill').forEach(y=>y.classList.toggle('on',y===p));return p})),
   h('p',{style:'margin:0 0 10px'},h('b',{},`${a}–${b} ${c.month} · ${n} ღამე`)),h('button',{class:'go',type:'button',on:{click:e=>e.target.replaceWith(okBox('ჯავშანი მიღებულია ✓','წინასწარი გადახდა ბარათით, საკომისიოს გარეშე. დადასტურება მეილზე მოდის.'))}},'დაჯავშნა პირდაპირ →'))}
  else msg('ახლა აირჩიე გასვლის დღე.')}
 const msg=t=>sum.replaceChildren(h('p',{class:'sm',style:'margin:0'},t));
 msg('აირჩიე შესვლის დღე. გადახაზული ღამეები დაკავებულია.');
 el.append(h('div',{class:'lbl',style:'margin-top:0'},c.month+' '+c.year),h('div',{class:'cal'},wk,days),sum);
};

/* ---------- quiz (law firm) ---------- */
R.quiz=(el,c)=>{
 const show=(node,hist)=>{el.replaceChildren();
  if(hist.length)el.append(h('button',{class:'back',type:'button',on:{click:()=>{const p=hist.pop();show(p,hist)}}},'← უკან'));
  if(node.r){el.append(h('div',{class:'lbl',style:'margin-top:0'},'შედეგი'),h('h4',{},node.r),h('p',{class:'sm'},node.p),h('button',{class:'go',type:'button',on:{click:e=>e.target.replaceWith(okBox('კონსულტაციის მოთხოვნა გაიგზავნა ✓','შესაბამისი იურისტი 1 სამუშაო დღეში დაგიკავშირდება.'))}},'კონსულტაციის დაჯავშნა →'));return}
  el.append(h('div',{class:'stepn'},...[0,1].map(i=>h('b',{class:i<=hist.length?'on':''}))),h('h4',{},node.q),h('p',{class:'sm'},'აირჩიე, რაც ყველაზე ახლოსაა.'),...node.o.map(([t,n])=>h('button',{class:'opt',type:'button',on:{click:()=>show(n,[...hist,node])}},t+' →')))};
 show(c.tree,[]);
};

/* ---------- filterable catalog (auto, education, travel) ---------- */
R.catalog=(el,c)=>{
 const filt=h('div',{class:'pills'}),cards=h('div',{class:'cards'});let f='*';
 let map=null;
 if(c.map){map=h('div',{class:'map',html:c.map})}
 const items=c.items.map(x=>({...x}));
 const draw=()=>{cards.replaceChildren(...items.filter(x=>f==='*'||x.k===f).map(x=>{
   const b=h('button',{class:'go',type:'button'},x.me?'✓ '+c.done:c.btn);
   b.onclick=()=>{if(x.me)return;if(x.seats!=null){if(x.seats<=0)return;x.seats--}x.me=true;draw();if(map)hl(x)};
   const cd=h('div',{class:'cd'},h('div',{class:'im'},x.e),h('b',{},x.n),h('small',{},x.d));
   if(x.seats!=null)cd.append(h('span',{class:'seat'+(x.seats<=3?' low':'')},x.me?'შენი ადგილი დაჯავშნილია':x.seats>0?`დარჩა ${x.seats} ადგილი`:'ადგილი აღარ არის'));
   cd.append(b);if(map)cd.addEventListener('mouseenter',()=>hl(x));return cd}))};
 const hl=x=>{if(!map)return;map.querySelectorAll('.rt').forEach(r=>r.classList.toggle('on',r.dataset.k===x.r))};
 [['ყველა','*'],...c.filters].forEach(([t,v],i)=>{const p=h('button',{class:'pill'+(i===0?' on':''),type:'button'},t);p.onclick=()=>{f=v;filt.querySelectorAll('.pill').forEach(y=>y.classList.toggle('on',y===p));draw()};filt.append(p)});
 draw();if(map)el.append(map);el.append(filt,cards);
 if(map&&items[0])hl(items[0]);
};

/* ---------- multi-step booking wizard (clinic, beauty, auto service) ---------- */
R.wizard=(el,c)=>{
 const pick=[];
 const show=i=>{el.replaceChildren();
  el.append(h('div',{class:'stepn'},...c.steps.map((_,j)=>h('b',{class:j<=i?'on':''}))));
  if(i>0)el.append(h('button',{class:'back',type:'button',on:{click:()=>{pick.length=i-1;show(i-1)}}},'← უკან'));
  if(i>=c.steps.length){
   el.append(h('h4',{},'შეამოწმე და დაადასტურე'),h('div',{class:'card',style:'margin-bottom:12px'},...c.steps.map((s,j)=>h('div',{class:'row',style:'justify-content:space-between;font-size:14px;padding:4px 0'},h('span',{class:'sm',style:'margin:0'},s.l),h('b',{},pick[j])))),
    h('button',{class:'go',type:'button',on:{click:e=>e.target.replaceWith(okBox(c.ok,c.okp))}},c.cta+' →'));return}
  const s=c.steps[i];el.append(h('h4',{},s.q),h('p',{class:'sm'},s.h||''));
  if(s.slots){el.append(h('div',{class:'pills'},...s.slots.map((t,j)=>h('button',{class:'pill',type:'button',disabled:(s.busy||[]).includes(j),on:{click:()=>{pick[i]=t;show(i+1)}}},t))))}
  else el.append(h('div',{class:'ops'},...s.o.map(([e,t,sm])=>h('button',{class:'op',type:'button',on:{click:()=>{pick[i]=t;show(i+1)}}},h('span',{class:'av'},e),h('span',{},t,sm?h('small',{},sm):null)))))};
 show(0);
};


/* ---------- full mini-website demo (fictional brand) ---------- */
R.site=(el,c)=>{
 const T=c.th;const wrap=el.closest('.msw');
 const ms=h('div',{class:'ms',style:`--mbg:${T.bg};--mink:${T.ink};--mmut:${T.mut};--macc:${T.acc};--mcard:${T.card};--mf:${T.font};--mr:${T.r}`});
 const nav=h('nav',{class:'mnv'}),main=h('main',{class:'mmain'});
 const toast=h('div',{class:'mtoast'});const say=t=>{toast.textContent=t;toast.classList.add('on');clearTimeout(say.t);say.t=setTimeout(()=>toast.classList.remove('on'),2200)};
 const btn=(t,f,cls='')=>h('button',{class:'mbtn '+cls,type:'button',on:{click:f}},t);
 const B={
  hero:b=>h('section',{class:'mhero'},h('div',{},h('h3',{},b.h),h('p',{},b.s),btn(b.cta+' →',()=>go(b.go))),h('div',{class:'mart'},b.art)),
  stats:b=>h('div',{class:'mstats'},...b.i.map(([n,l])=>h('div',{},h('b',{},n),h('span',{},l)))),
  h:b=>h('h4',{class:'mh'},b.h),
  cards:b=>h('div',{class:'mcards'},...b.i.map(([e,t,s,cta])=>h('div',{class:'mcard'},h('div',{class:'mem'},e),h('b',{},t),h('small',{},s),btn(cta,()=>say(b.ok),'sm')))),
  list:b=>h('div',{class:'mlist'},...b.i.map(([e,t,s])=>h('div',{class:'mli'},h('span',{class:'mem2'},e),h('div',{},h('b',{},t),h('small',{},s)),b.btn?btn(b.btn,e2=>{e2.target.textContent='✓';e2.target.disabled=true;say('✓ '+t)},'sm'):null))),
  gallery:b=>h('div',{class:'mgal'},...b.i.map(e=>h('div',{},e))),
  steps:b=>h('div',{class:'msteps'},...b.i.map(([n,t,s])=>h('div',{class:'mst'+(n==='✓'?' done':n==='●'?' now':'')},h('i',{},n),h('div',{},h('b',{},t),h('small',{},s))))),
  form:b=>{const f=h('form',{class:'mform',novalidate:true},h('h4',{class:'mh'},b.h),...b.f.map(x=>h('input',{placeholder:x,'aria-label':x})));
   if(b.chips){const ch=h('div',{class:'mchips'},...b.chips.map((x,i)=>{const p=h('button',{type:'button',class:i?'':'on'},x);p.onclick=()=>ch.querySelectorAll('button').forEach(y=>y.classList.toggle('on',y===p));return p}));f.append(ch)}
   const s=btn(b.cta+' →',e=>{e.preventDefault();f.replaceWith(h('div',{class:'mok'},b.ok))});f.append(s);return f}
 };
 const tabs=c.pages.map(([n],i)=>btn(n,()=>go(i),'tab'));
 function go(i){tabs.forEach((t,j)=>t.classList.toggle('on',i===j));main.replaceChildren(...c.pages[i][1].map(b=>B[b.t](b)));main.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'});ms.classList.remove('open')}
 const burger=h('button',{class:'mburg',type:'button','aria-label':'მენიუ',on:{click:()=>ms.classList.toggle('open')}},'☰');
 nav.append(...tabs);
 ms.append(h('header',{class:'mhd'},h('span',{class:'mlogo'},h('i',{},c.logo),c.brand),nav,burger),main,h('footer',{class:'mft'},`© ${c.brand} · ${c.dom}`),toast);
 const frame=h('div',{class:'bf'},h('div',{class:'bfbar'},h('i'),h('i'),h('i'),h('span',{class:'url'},'🔒 '+c.dom)),ms);
 const dev=h('div',{class:'devt'},...[['🖥 კომპიუტერი',''],['📱 ტელეფონი','m']].map(([t,v],i)=>{const p=h('button',{type:'button',class:'pill'+(i?'':' on')},t);p.onclick=()=>{frame.classList.toggle('mob',v==='m');dev.querySelectorAll('.pill').forEach(y=>y.classList.toggle('on',y===p))};return p}));
 el.append(dev,frame);go(0);
};
function init(){document.querySelectorAll('.dm[data-demo]').forEach(d=>{const cfg=JSON.parse(d.querySelector('script.cfg').textContent);const bd=d.querySelector('.bd');bd.classList.add({menu:'mn',schedule:'sch',quiz:'qz',catalog:'ctg',wizard:'wz'}[d.dataset.demo]||'x');try{R[d.dataset.demo](bd,cfg)}catch(e){console.error(e)}})}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
