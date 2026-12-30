
// CHAGEE student project: navigation, search, tabs, modals, form validation
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700&family=Fraunces:wght@500;700&display=swap';document.head.append(f);
const mb=$('#menuBtn'),nav=$('#nav');
mb.onclick=()=>mb.setAttribute('aria-expanded',nav.classList.toggle('open'));
// Search: jump to the page whose keywords match
const pages={'index.html':'home music video story brand','about.html':'halal jakim about references sources mission values history timeline competitors tealive mixue','menu.html':'menu drinks list all tea matcha coffee jasmine oolong products series latte frappe brew fruit watermelon price','team.html':'team author project responsibilities members roles students','contact.html':'facebook instagram tiktok social guestbook contact form email feedback','faq.html':'faq questions help answers','testimonials.html':'testimonials reviews feedback comments','links.html':'links external official websites','sitemap.html':'sitemap site map branches outlet stores location pages'};
$('#search').onsubmit=e=>{e.preventDefault();const q=$('#q').value.trim().toLowerCase();
 const hit=Object.keys(pages).find(p=>q&&pages[p].includes(q));hit?location.href=hit:alert('No page found for "'+q+'". Try: tea, team, contact.')};
// Modals (native dialog)
$$('dialog [data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
const st=$('#openStory');if(st)st.onclick=()=>$('#story').showModal();
$$('[data-modal]').forEach(b=>b.onclick=()=>{const[t,d]=b.dataset.modal.split('|');$('#mt').textContent=t;$('#mb').textContent=d;$('#info').showModal()});
// Tabs
$$('[role=tab]').forEach(t=>t.onclick=()=>{$$('[role=tab]').forEach(x=>x.setAttribute('aria-selected',x===t));
 $$('[role=tabpanel]').forEach(p=>p.hidden=p.id!==t.dataset.tab)});
// Form entries go to the team's WhatsApp.
// Paste the CallMeBot API key between the quotes to send automatically. While it is empty, WhatsApp opens instead.
const CALLMEBOT_KEY='';
const toWhatsApp=(el,text)=>{const show=(c,t)=>{el.className=c;el.textContent=t};
 if(CALLMEBOT_KEY){show('','Sending...');
  fetch('https://api.callmebot.com/whatsapp.php?phone=60139464989&apikey='+encodeURIComponent(CALLMEBOT_KEY)+'&text='+encodeURIComponent(text),{mode:'no-cors'})
  .then(()=>show('ok','Thank you. Your entry has been submitted.')).catch(()=>show('err','Not sent. Check your internet connection and try again.'));return}
 const url='https://wa.me/60139464989?text='+encodeURIComponent(text);window.open(url,'_blank','noopener');
 show('ok','Almost done: press Send in WhatsApp. ');
 const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.textContent='Open WhatsApp';el.append(a)};
// Contact form validation
const cf=$('#cf');if(cf)cf.onsubmit=e=>{e.preventDefault();const m=$('#msg');
 if(![...cf.querySelectorAll('[required]')].every(i=>i.value.trim())||!/^\S+@\S+\.\S+$/.test($('#e').value)||!/^\+?\d{9,13}$/.test($('#contactPhone').value.replace(/[\s-]/g,''))){m.className='err';m.textContent='Please fill in every field with a valid email address and phone number.';return}
 toWhatsApp(m,'CHAGEE website feedback\nName: '+$('#n').value.trim()+'\nEmail: '+$('#e').value.trim()+'\nPhone: '+$('#contactPhone').value.trim()+'\nMessage: '+$('#m').value.trim())};
// Accessibility: text size and high contrast (remembered when storage is available)
let fs=100;try{fs=+(localStorage.getItem("fs")||100)}catch(e){}const setFs=n=>{fs=Math.min(150,Math.max(80,n));document.documentElement.style.fontSize=fs+'%';try{localStorage.setItem('fs',fs)}catch(e){}};setFs(fs);
$('#fp').onclick=()=>setFs(fs+10);$('#fm').onclick=()=>setFs(fs-10);
const hc=$('#hc');
const contrast=v=>{document.body.classList.toggle('hc',v);hc.setAttribute('aria-pressed',String(v))};
try{contrast(localStorage.getItem('contrast')==='on')}catch(e){}
hc.onclick=()=>{contrast(!document.body.classList.contains('hc'));try{localStorage.setItem('contrast',document.body.classList.contains('hc')?'on':'off')}catch(e){}};
// Back to top
const tb=$('#topBtn');addEventListener('scroll',()=>tb.hidden=scrollY<300);tb.onclick=()=>scrollTo({top:0});
// Slideshow
const sl=$('#slide');if(sl){const d=[['Jasmine Green Milk Tea','The signature drink, loved for its fragrant jasmine tea.'],['Peach Oolong Milk Tea','A favourite in Malaysia and Singapore.'],['Watermelon series','Limited-time drinks made with fresh fruit.']];let i=0;
 let ft;const paint=()=>{sl.dataset.theme=['jasmine','peach','watermelon'][i];sl.innerHTML='<h3></h3><p></p>';sl.firstChild.textContent=d[i][0];sl.lastChild.textContent=d[i][1];sl.classList.remove('fade')};
 const show=(n,instant)=>{i=(n+d.length)%d.length;if(instant||matchMedia('(prefers-reduced-motion:reduce)').matches){paint();return}sl.classList.add('fade');clearTimeout(ft);ft=setTimeout(paint,350)};
 $('#prev').onclick=()=>show(i-1);$('#next').onclick=()=>show(i+1);show(0,true);
 let loop;const rotate=$('#rotate');
 const autoplay=v=>{clearInterval(loop);loop=v?setInterval(()=>show(i+1),6000):null;
 if(rotate)rotate.textContent=v?'Pause slides':'Play slides';sl.setAttribute('aria-live',v?'off':'polite')};
 if(rotate)rotate.onclick=()=>autoplay(!loop);
 autoplay(!matchMedia('(prefers-reduced-motion:reduce)').matches);
 // Sound: short two-note bell (Web Audio)
 $('#bell').onclick=()=>{const c=new AudioContext();[660,880].forEach((fr,k)=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=fr;o.connect(g);g.connect(c.destination);g.gain.setValueAtTime(.2,c.currentTime+k*.3);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+k*.3+.8);o.start(c.currentTime+k*.3);o.stop(c.currentTime+k*.3+.8)})}}
// Guestbook (stored in this browser only)
const gb=$('#gb');if(gb){let e=[];try{e=JSON.parse(localStorage.getItem('gb')||'[]')}catch(x){}
 const draw=()=>{gb.innerHTML='';if(!e.length)gb.textContent='No entries yet. Be the first to sign.';e.forEach(v=>{const li=document.createElement('li');li.textContent=v.n+': '+v.m;gb.append(li)})};draw();
 $('#gbf').onsubmit=ev=>{ev.preventDefault();const n=$('#gn').value.trim(),m=$('#gm').value.trim();if(!n||!m){alert('Please add your name and a comment.');return}e.unshift({n,m});try{localStorage.setItem('gb',JSON.stringify(e.slice(0,20)))}catch(x){}draw();ev.target.reset();
 toWhatsApp($('#gbs'),'CHAGEE website guestbook\nName: '+n+'\nComment: '+m)}}
// Menu filter
const mf=$$('[data-f]');mf.forEach(b=>b.onclick=()=>{mf.forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.drink').forEach(d=>d.hidden=b.dataset.f!=='all'&&d.dataset.s!==b.dataset.f)});
// Background music: original generated tracks made with the Web Audio API (no audio files, no copyright)
// Change MUSIC_STYLE to 'lofi' (soft chill chords, default) or 'zither' (plucked melody).
(()=>{const MUSIC_STYLE='lofi';const bar=$('.a11y');if(!bar||!window.AudioContext)return;
const btn=document.createElement('button');btn.id='musicBtn';btn.setAttribute('aria-pressed','false');btn.textContent='Music: off';bar.prepend(btn);
let ac,master,bus,timer,on=false,bt=0,i=3,noise;
const lofi=MUSIC_STYLE==='lofi';
const scale=[293.66,329.63,369.99,440,493.88,587.33,659.25,739.99];
const chords=[[261.63,329.63,392,493.88],[220,261.63,329.63,392],[174.61,220,261.63,329.63],[196,246.94,293.66,349.23]];const bass=[65.41,55,87.31,98];
const init=()=>{ac=new AudioContext();master=ac.createGain();master.gain.value=0;master.connect(ac.destination);
 const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=lofi?1500:2600;const dl=ac.createDelay();dl.delayTime.value=lofi?.36:.45;const fb=ac.createGain();fb.gain.value=lofi?.3:.38;
 lp.connect(master);lp.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(master);bus=lp;
 noise=ac.createBuffer(1,ac.sampleRate*.1,ac.sampleRate);noise.getChannelData(0).forEach((_,n,a)=>a[n]=Math.random()*2-1);
 if(!lofi)[146.83,220].forEach(f=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=.06;o.connect(g);g.connect(master);o.start()})};
const tone=(f,t,d,v,type)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(bus);o.start(t);o.stop(t+d+.1)};
const hat=t=>{const s=ac.createBufferSource(),h=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;h.type='highpass';h.frequency.value=7000;g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.001,t+.06);s.connect(h);h.connect(g);g.connect(master);s.start(t)};
const lofiBeat=()=>{const t=ac.currentTime+.05,c=Math.floor(bt/4)%4,b=bt%4;
 if(b===0){chords[c].forEach((f,k)=>{tone(f,t+k*.12,3.2,.16);tone(f*2,t+k*.12,1.2,.04)});tone(bass[c],t,3.3,.3,'triangle')}
 if(b===2&&Math.random()<.7)tone(chords[c][Math.floor(Math.random()*4)]*2,t+.1,1.4,.07);
 if(b%2===1)hat(t);bt++};
const zitherStep=()=>{i=Math.max(0,Math.min(7,i+Math.floor(Math.random()*5)-2));const t=ac.currentTime+.05;if(Math.random()<.8)tone(scale[i],t,1.8,.5,'triangle');if(Math.random()<.2)tone(scale[Math.max(0,i-3)]/2,t+.3,1.8,.5,'triangle')};
// Try autoplay, retry on a user gesture if the browser suspends audio.
const video=document.getElementById('promo');
let enabled=true,leaving=false;
try{enabled=localStorage.getItem('music')!=='off'}catch(e){}
const canPlay=()=>enabled&&!document.hidden&&!leaving&&(!video||video.paused||video.ended);
const render=()=>{
 const playing=!!(on&&ac&&ac.state==='running');
 btn.setAttribute('aria-pressed',String(enabled));
 btn.textContent=!enabled?'Music: off':playing?'Music: on':video&&!video.paused?'Music: paused':'Music: auto';
 btn.title=enabled?'Turn off background music':'Play background music';
};
const sync=()=>{
 if(!canPlay()){
  clearInterval(timer);on=false;
  if(ac){master.gain.cancelScheduledValues(ac.currentTime);master.gain.setValueAtTime(0,ac.currentTime)}
 }else if(ac&&ac.state==='running'&&!on){
  on=true;master.gain.cancelScheduledValues(ac.currentTime);
  master.gain.setValueAtTime(0,ac.currentTime);
  master.gain.linearRampToValueAtTime(.16,ac.currentTime+1.2);
  const step=lofi?lofiBeat:zitherStep;
  step();timer=setInterval(step,lofi?857:700);
 }else if(ac&&ac.state!=='running'){clearInterval(timer);on=false}
 render();
};
const start=()=>{
 if(!canPlay()){sync();return}
 try{
  if(!ac){init();ac.onstatechange=sync}
  if(ac.state!=='running')ac.resume().then(sync,render);
  sync();
 }catch(e){render()}
};
btn.onclick=()=>{
 enabled=!enabled;
 try{localStorage.setItem('music',enabled?'on':'off')}catch(e){}
 start();
};
const retry=e=>{
 if(!on&&canPlay()&&!btn.contains(e.target)&&e.target!==video)start();
};
for(const type of ['click','keydown','touchend'])document.addEventListener(type,retry,true);
if(video)for(const type of ['play','pause','ended','error'])video.addEventListener(type,start);
document.addEventListener('visibilitychange',start);
window.addEventListener('pagehide',()=>{leaving=true;sync()});
window.addEventListener('pageshow',()=>{leaving=false;start()});
start();
})();
// Falling tea leaves across the whole Home page (skipped when the visitor prefers reduced motion)
(()=>{const hero=$('.hero');if(!hero||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const box=document.createElement('div');box.className='leaves';box.setAttribute('aria-hidden','true');
 const cols=['#7fae7a','#a9c98f','#5f8f63','#3f7a55'],r=(a,b)=>a+Math.random()*(b-a);
 for(let k=0;k<28;k++){const l=document.createElement('i'),w=r(10,20);
  l.style.cssText=`left:${r(0,100)}%;width:${w}px;height:${w*1.6}px;--c:${cols[k%cols.length]};opacity:${r(.5,.9)};animation-duration:${r(9,17)}s,${r(3,6)}s,${r(5,10)}s;animation-delay:${-r(0,16)}s,${-r(0,6)}s,${-r(0,10)}s`;
  box.append(l)}
 document.body.append(box);const setDrop=()=>box.style.setProperty('--drop',(innerHeight+80)+'px');setDrop();addEventListener('resize',setDrop)})();

// Malaysia clock
(() => {
  const day = document.getElementById('currentDate');
  const clock = document.getElementById('currentTime');
  if (!day || !clock) return;
  const timeZone = 'Asia/Kuala_Lumpur';
  const dateFormat = new Intl.DateTimeFormat('en-GB', {
    timeZone, weekday:'long', day:'numeric', month:'long', year:'numeric'
  });
  const timeFormat = new Intl.DateTimeFormat('en-US', {
    timeZone, hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:true
  });
  function tick() {
    const now = new Date();
    const today = dateFormat.format(now);
    if (day.textContent !== today) day.textContent = today;
    clock.textContent = timeFormat.format(now);
  }
  tick();
  setInterval(tick, 1000);
  document.addEventListener('visibilitychange', tick);
})();
