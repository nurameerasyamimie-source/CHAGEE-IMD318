// Branch map: simplified outline of Malaysia drawn from approximate coordinates
(()=>{const box=document.getElementById('mymap');if(!box)return;
const P=(lon,lat)=>lon<108?[(lon-99.4)*88+130,(7.0-lat)*88+20]:[(lon-109.3)*54+610,(7.6-lat)*54+100];
const west=[[100.1,6.4],[100.4,6.55],[101.1,5.7],[101.8,5.8],[102.1,6.22],[102.7,5.7],[103.4,4.8],[103.45,3.8],[103.45,2.9],[103.85,2.4],[104.28,1.38],[103.75,1.45],[103.4,1.3],[102.9,1.8],[102.25,2.15],[101.7,2.6],[101.3,3.0],[100.7,3.9],[100.6,4.4],[100.35,5.0],[100.35,5.9]];
const east=[[109.65,2.05],[110.3,1.7],[111.2,1.5],[111.4,2.4],[113,3.2],[114,4.4],[114.3,4.55],[114.8,4.1],[115.2,4.9],[115.5,5.4],[116.1,6.1],[116.75,7.0],[117.2,6.6],[117.7,6.2],[119.25,5.35],[118.2,4.95],[118.6,4.4],[117.6,4.2],[115.9,4.3],[115.5,3.1],[114.8,2.3],[114.5,1.45],[113,1.45],[112.2,1.1],[111.5,1],[110.5,0.95],[109.65,1.55]];
// smooth coastline through the points
const coast=a=>{const q=a.map(c=>P(...c)),n=q.length,m=i=>q[(i+n)%n];let d='M'+q[0];
 for(let i=0;i<n;i++){const[p0,p1,p2,p3]=[m(i-1),m(i),m(i+1),m(i+2)];d+=`C${p1[0]+(p2[0]-p0[0])/8},${p1[1]+(p2[1]-p0[1])/8} ${p2[0]-(p3[0]-p1[0])/8},${p2[1]-(p3[1]-p1[1])/8} ${p2}`}return d+'Z'};
const land=a=>{const d=coast(a);return`<path class="ripple r2" d="${d}"/><path class="ripple r1" d="${d}"/><path class="land" d="${d}" filter="url(#sh)"/><path class="stitch" d="${d}"/>`};
// label position for each state: x, y, alignment
const lab={Perlis:[145,40,'end'],Kedah:[145,100,'end'],Penang:[145,162,'end'],Perak:[145,232,'end'],Selangor:[145,322,'end'],'Kuala Lumpur':[145,372,'end'],Putrajaya:[145,422,'end'],'Negeri Sembilan':[145,472,'end'],Melaka:[230,520,'end'],Kelantan:[465,100,'start'],Terengganu:[495,160,'start'],Pahang:[510,255,'start'],Johor:[530,470,'start'],Sarawak:[805,440,'middle'],Sabah:[1075,160,'middle'],Labuan:[885,170,'middle']};
const PIN='M0 0C-4-9-15-15-15-27A15 15 0 1 1 15-27C15-15 4-9 0 0Z';
const at={Perlis:[100.2,6.45],Kedah:[100.6,5.9],Penang:[100.33,5.38],Perak:[101.0,4.6],Kelantan:[102.1,5.5],Terengganu:[103.0,5.1],Pahang:[102.6,3.8],Selangor:[101.35,3.4],'Kuala Lumpur':[101.8,3.2],Putrajaya:[101.65,2.75],'Negeri Sembilan':[102.2,2.8],Melaka:[102.3,2.25],Johor:[103.3,1.9],Sarawak:[112.5,2.4],Sabah:[116.8,5.5],Labuan:[115.2,5.3]};
const list=s=>BRANCHES[s].split('\n').map(l=>l.split('|'));
const HQ={name:'CHAGEE Malaysia head office',area:'Level 9, The Gardens South Tower, Mid Valley City, 57000 Kuala Lumpur'};
const [hx,hy]=P(101.05,2.55);
const pin=(s,c)=>{const[x,y]=P(...c),[lx,ly,an]=lab[s],n=list(s).length,ex=an==='end'?lx+6:an==='start'?lx-6:lx,ey=an==='middle'?(ly>y?ly-16:ly+8):ly-4;
 return`<g class="pin" tabindex="0" role="button" data-s="${s}" aria-label="${s}, ${n} branches"><path class="lead" d="M${x} ${y}L${ex} ${ey}"/><circle class="dot" cx="${x}" cy="${y}" r="3"/><text class="name" x="${lx}" y="${ly}" text-anchor="${an}">${s}</text><g transform="translate(${x} ${y})"><g class="drop"><path d="${PIN}"/><text y="-22">${n}</text></g></g></g>`};
box.innerHTML=`<svg viewBox="0 0 1180 590" role="group" aria-label="Map of Malaysia"><defs>
<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f5a80"/><stop offset="1" stop-color="#183451"/></linearGradient>
<pattern id="wv" width="40" height="20" patternUnits="userSpaceOnUse"><path d="M0 10Q10 3 20 10T40 10" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="1.5"/></pattern>
<filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="3" dy="7" stdDeviation="6" flood-color="#06121f" flood-opacity=".45"/></filter></defs>
<rect width="1180" height="590" fill="url(#sea)"/><rect width="1180" height="590" fill="url(#wv)"/><rect class="frame" x="10" y="10" width="1160" height="570" rx="10"/>
${land(west)}${land(east)}
<text class="sea" x="690" y="80">South China Sea</text><text class="sea" x="42" y="270" transform="rotate(-90 42 270)">Strait of Malacca</text>
<text class="region" x="390" y="562">PENINSULAR MALAYSIA</text><text class="region" x="915" y="500">EAST MALAYSIA</text>
<g transform="translate(1105 75)" class="compass"><circle r="32"/><path d="M0-28L7 0L0 28L-7 0Z"/><path d="M-28 0L0-7L28 0L0 7Z" opacity=".5"/><text y="-38">N</text></g>
${Object.entries(at).map(([s,c])=>pin(s,c)).join('')}
<g class="pin hq" tabindex="0" role="button" data-hq aria-label="Head office"><path class="lead" d="M${P(101.68,3.12)}L560 360"/><g transform="translate(585 370)"><g class="drop"><path d="${PIN}" transform="scale(1.35)"/><text y="-32">HQ</text></g><text class="name" y="20" text-anchor="middle">Head office</text></g></g></svg>
<label for="st">Or choose a state</label> <select id="st"><option value="">Select</option>${Object.keys(at).map(s=>`<option>${s}</option>`).join('')}</select>
<div class="mapcols"><ul id="bl" aria-label="Branches"></ul><div id="bd" aria-live="polite"><p>Click a number on the map to see the branches in that state.</p></div></div>`;
const bl=box.querySelector('#bl'),bd=box.querySelector('#bd');
const show=(title,area,q)=>{bd.innerHTML='<h3></h3><p></p><a class="btn" target="_blank" rel="noopener">See photos on Google Maps</a>';
 bd.querySelector('h3').textContent=title;bd.querySelector('p').textContent=area;bd.querySelector('a').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q)};
const state=s=>{box.querySelectorAll('.pin').forEach(p=>p.classList.toggle('on',p.dataset.s===s));box.querySelector('#st').value=s;bl.innerHTML='';
 if(!s)return;bd.innerHTML='';const h=document.createElement('p');h.textContent=s+': '+list(s).length+' branches listed'+(s==='Selangor'?' (incomplete, see the official list)':'')+'. Choose one.';bd.append(h);
 list(s).forEach(([n,a])=>{const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=()=>show('CHAGEE '+n,a+', '+s,'CHAGEE '+n+', '+a+', '+s);li.append(b);bl.append(li)})};
box.querySelectorAll('.pin').forEach(p=>{p.onclick=()=>{if(p.hasAttribute('data-hq')){state('');p.classList.add('on');show(HQ.name,HQ.area,'Chagee Malaysia, '+HQ.area)}else state(p.dataset.s)};
 p.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();p.onclick()}}});
box.querySelector('#st').onchange=e=>state(e.target.value);
})();
(()=>{const n=document.getElementById('listed');if(n)n.textContent=Object.values(BRANCHES).reduce((t,v)=>t+v.split('\n').length,0)})();
