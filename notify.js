// "What is this site?" guide, and the arrow notifications
(()=>{
const el=(tag,cls,text,to)=>{const e=document.createElement(tag);e.className=cls||'';e.textContent=text||'';if(to)to.append(e);return e};
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
document.head.insertAdjacentHTML('beforeend',`<style>
.nwin{width:min(94vw,520px);max-width:94vw;max-height:84vh;margin:auto;padding:14px}
.about-btn{display:block;margin:6px auto;background:none;border:0;color:var(--ink);cursor:pointer;font-size:1.15rem}
.about-btn b{display:inline-block;border:1px solid var(--ink);border-radius:50%;width:1.5em;line-height:1.5em;margin-left:6px}
.nwin li{margin:8px 0 0 18px}
.nt{background:var(--ink);color:var(--card);padding:12px 40px 12px 14px;margin-top:10px;clip-path:polygon(0 0,calc(100% - 28px) 0,100% 50%,calc(100% - 28px) 100%,0 100%)}
.nt a,.nt button{display:inline-block;margin:8px 8px 0 0;padding:5px 10px;border:1px solid var(--card);border-radius:20px;background:none;color:inherit;font:inherit;font-size:.85rem;text-decoration:none;cursor:pointer}
.nt small{display:block}
.bell{position:fixed;right:8px;bottom:calc(136px + env(safe-area-inset-bottom,0px));z-index:19;width:48px;height:48px;border-radius:50%;border:1px solid var(--ink);background:var(--card);color:var(--ink);font-size:1.3rem;cursor:pointer}
.bell i{position:absolute;top:-4px;right:-4px;background:#d62839;color:#fff;border-radius:10px;font:normal .75rem sans-serif;padding:2px 6px}
.toast{position:fixed;left:8px;right:8px;top:calc(8px + env(safe-area-inset-top,0px));z-index:30;cursor:pointer}
</style>`);
const dialog=()=>{const d=el('dialog','nwin','',document.body);return d};
const head=(d,title)=>{d.textContent='';el('button','chip','Close',d).onclick=()=>d.close();el('h2','',title,d)};

// THE GUIDE. Add a line here whenever a new feature is added to the site
const ABOUT=[
'🔎 Look up public account info for TikTok, Instagram, Roblox, Pinterest, Minecraft, Steam, Xbox and PSN, using the tools on Links and Player lookup on Today',
'🧑 Search a username, email or name to find public things about it',
'🎵 See when a TikTok video was uploaded',
'🖼️ Reverse search a photo, check its hidden info, or remove that info from your own photo',
'🎮 See the top 10 most played Steam and Roblox games, refreshed about every 15 minutes',
'🎁 See free games on Epic with countdowns in your own time, plus free and sale games on Steam',
'⏳ Count down to the next Steam sales',
'✅ Check if an app or website is having problems',
'📰 Read world news and local news, or type a place to see its news',
'🕒 Check the date and time in other places',
'🗓️ Open a calendar with holidays and mark your own special days. It guesses your country from your internet connection, and you can change it',
'⛅ Check the weather for any city and look around a world map',
'📍 Find places near you, get directions, distance and a compass. Guide me can vibrate when you are close',
'🚗 Check traffic in your area with Waze',
'🌍 See info about a country: government, jobs, money, air, earthquakes, trends, top songs and more',
'📻 Listen to radio from around the world',
'💱 Change money between currencies and translate languages',
'📷 Scan or make QR codes, check Bluetooth devices, read NFC tags on phones that support it',
'🔦 Use the flashlight and SOS mode',
'🚀 Test your internet speed',
'🦁 Search with Brave and get Musify, a free music app for Android',
'⭐ Star your favourite links',
'🔔 Get arrow reminders for free games and your special days'];
const about=dialog();
function openAbout(){
  document.querySelector('.toast')?.remove();
  head(about,'What is this website?');
  el('p','','Arrowthrough is one place for handy links and tools. Here is what it can do:',about);
  const list=el('ul','','',about);ABOUT.forEach(t=>el('li','',t,list));
  // this part reads the site itself, so it updates on its own
  el('h2','','On the site right now',about);
  if(typeof GROUPS!=='undefined')Object.entries(GROUPS).forEach(([g,l])=>el('p','',`🔗 ${g}: ${l.length} links`,about));
  const tools=[...document.querySelectorAll('#time h2')].map(h=>h.textContent);
  if(tools.length)el('p','','🧰 Tools: '+tools.join(' · '),about);
  about.showModal();about.scrollTop=0;
}
const h1=document.querySelector('header h1')||document.querySelector('h1');
if(h1){const b=el('button','about-btn','What is this site');el('b','','?',b);h1.after(b);const s=getComputedStyle(h1);b.style.fontFamily=s.fontFamily;b.style.fontWeight=s.fontWeight;b.style.letterSpacing=s.letterSpacing;b.onclick=openAbout}

// NOTIFICATIONS
const bell=el('button','bell','🔔',document.body),panel=dialog();bell.setAttribute('aria-label','Notifications');
let epic=[],toast;
const off=()=>get('ntOff')||{};
const stamp=d=>new Date(d).toISOString().replace(/[-:]|\.\d+/g,'');
const calLink=(title,dates,extra)=>'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(title)+'&dates='+dates+(extra||'');
const day=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function items(){
  const out=[],muted=off(),marks=get('marks')||{},now=new Date();
  if(!muted.days)for(let i=0;i<=30;i++){
    const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i),k=day(d),next=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1);
    Object.entries(marks).forEach(([date,v])=>{if(date!==k&&!(v.yearly&&date<k&&date.slice(5)===k.slice(5)))return;
      out.push({id:'day:'+k+v.name,icon:i?'🗓️':'🎉',text:v.name,sub:i===0?'That’s today!':i===1?'Tomorrow':'In '+i+' days',soon:i<=3,
        cal:calLink(v.name,k.replace(/-/g,'')+'/'+day(next).replace(/-/g,''),v.yearly?'&recur=RRULE:FREQ=YEARLY':'')})});
  }
  if(!muted.games)epic.forEach(g=>{const end=Date.parse(g.until),left=end-Date.now();if(!(left>0))return;
    const when=Math.max(Date.now()+6e5,end-864e5);
    out.push({id:'epic:'+g.title+g.until,icon:left<864e5?'⏰':'🎁',text:(left<864e5?'Last day to claim ':'Free on Epic: ')+g.title,sub:'Claim before '+new Date(end).toLocaleString(),soon:true,link:g.link,
      cal:calLink('Claim '+g.title+' on Epic',stamp(when)+'/'+stamp(when+18e5),'&details='+encodeURIComponent(g.link))})});
  return out;
}
const unread=()=>{const seen=get('ntSeen')||[];return items().filter(x=>x.soon&&!seen.includes(x.id))};
function badge(){const n=off().all?0:unread().length;bell.textContent=off().all?'🔕':'🔔';if(n)el('i','',String(n),bell)}
function row(x,to){
  const box=el('div','nt','',to);el('b','',x.icon+' '+x.text,box);el('small','',x.sub,box);
  const add=(t,href)=>{const a=el('a','',t,box);a.href=href;a.target='_blank';a.rel='noopener'};
  if(/^https:/.test(x.link))add('Claim ↗',x.link);add('📲 Remind me on my phone',x.cal);
}
function openPanel(){
  toast?.remove();
  head(panel,'🔔 Notifications');
  const list=items();if(!list.length)el('p','','Nothing new. Mark a day in the calendar to get a reminder here.',panel);
  list.forEach(x=>row(x,panel));
  const muted=off();
  for(const [key,label] of [['all','Pop-ups'],['games','Free game alerts'],['days','Calendar alerts']]){
    const b=el('button','chip w',(muted[key]?'🔕 ':'🔔 ')+label+': '+(muted[key]?'Off':'On'),panel);b.style.cssText='display:block;margin-top:10px';
    b.onclick=()=>{const m=off();m[key]=!m[key];set('ntOff',m);openPanel();badge()};
  }
  el('p','note','Pop-ups show while the site is open. For an alert when it’s closed, tap “Remind me on my phone”, then Save in your calendar.',panel);
  set('ntSeen',[...new Set([...(get('ntSeen')||[]),...list.filter(x=>x.soon).map(x=>x.id)])].slice(-100));
  if(!panel.open)panel.showModal();badge();
}
bell.onclick=openPanel;
const popped=new Set();
function pop(){
  const x=unread().find(x=>!popped.has(x.id));if(!x||off().all||document.querySelector('dialog[open]'))return;
  popped.add(x.id);toast?.remove();toast=el('div','nt toast','',document.body);el('b','',x.icon+' '+x.text,toast);el('small','',x.sub,toast);
  const mine=toast;mine.onclick=()=>{mine.remove();openPanel()};setTimeout(()=>mine.remove(),7000);
}
async function check(){
  try{const d=await(await fetch('/api/feed')).json();epic=d.epic?.now||epic}catch(e){}
  badge();pop();
}
setTimeout(check,1500);setInterval(check,9e5);setInterval(()=>{badge();pop()},3e4);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){badge();pop()}});
})();
