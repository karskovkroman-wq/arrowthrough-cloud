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
.bell{position:fixed;right:0;z-index:19;width:66px;height:46px;border:0;padding:0 0 0 12px;background:var(--ink);color:var(--ink);font-size:1.3rem;cursor:pointer;touch-action:none;user-select:none;clip-path:polygon(0 50%,20px 0,100% 0,100% 100%,20px 100%)}
.bell.new{color:var(--card)}
.bell:not(.new)::before{content:'';position:absolute;inset:0;z-index:-1;background:var(--card);clip-path:polygon(3px 50%,21px 2px,calc(100% - 2px) 2px,calc(100% - 2px) calc(100% - 2px),21px calc(100% - 2px))}
.bell.tuck:not(.new)::before{clip-path:polygon(3px 50%,13px 3px,calc(100% - 2px) 3px,calc(100% - 2px) calc(100% - 3px),13px calc(100% - 3px))}
.bell i{position:absolute;top:2px;right:4px;background:#d62839;color:#fff;border-radius:10px;font:normal .75rem sans-serif;padding:2px 6px}
.bell.tuck{width:20px;padding:0 0 0 6px;font-size:1rem;clip-path:polygon(0 50%,12px 0,100% 0,100% 100%,12px 100%)}
.toast{position:fixed;left:8px;right:8px;top:calc(8px + env(safe-area-inset-top,0px));z-index:30;cursor:pointer}
</style>`);
const dialog=()=>{const d=el('dialog','nwin','',document.body);return d};
const head=(d,title)=>{d.textContent='';el('button','chip','Close',d).onclick=()=>d.close();el('h2','',title,d)};

// THE GUIDE. Add a line here whenever a new feature is added to the site
const ABOUT=[
'🔎 Look up public account info for TikTok, Instagram, Roblox, Pinterest, Minecraft, Steam, Xbox, PSN, Telegram and Snapchat, using the tools on Links and Player lookup on Today',
'🧑 Search a username, email or name to find public things about it',
'🎵 See when a TikTok video was uploaded',
'🖼️ Reverse search a photo, check its hidden info, or remove that info from your own photo',
'🎮 See the top 10 most played Steam and Roblox games, refreshed about every 15 minutes',
'🎬 See the 10 most watched movies on Simkl today, this week or this month, with buttons to Letterboxd’s popular films',
'✈️ Look up a public Telegram username in Player lookup to see its name, and its photo or bio when public',
'🧼 Use Photo info cleaner to see and remove a photo’s phone, date and location details',
'📸 Give photos an old-style look with Retro camera',
'↪️ Use Short link revealer to see where a short link goes before opening it',
'🗜️ Open Low Quality Image in Art & photos to compress pictures or make them look low quality',
'📖 Learn 10 new words a day on Today in English or another language, with easy English meanings and a Listen button',
'✏️ Find Angle Ref, photos of head and pose angles for drawing, in Art & photos',
'🔑 Check if a password is in a known leak with Password leak check',
'🗓️ See when a website was registered with Website age check',
'💎 Play Arrow Escapers in the Gem tab: jump, shoot and escape',
'🏆 Save a name, locked on your phone, and try to reach the top 10 leaderboard everyone shares',
'📴 After one visit with internet, open the site offline to play Arrow Escapers, use the photo tools and see saved copies of Today and News',
'🔍 Search Steam and Epic games with pictures and prices, on sale or not',
'🛒 Swipe sideways through popular Steam sales, coming Steam games and well reviewed Epic sales on Today',
'🟥 Swipe the most played Roblox and Steam games, search Roblox games and see free avatar items',
'🎵 Find songs and similar music, save X videos and check an X account for a shadowban, from the Links tab',
'🏆 Swipe through 10 of the biggest games in the world on Today, with published player figures',
'🤖 Open ChatGPT, Gemini, Google Flow and Claude from the AI tab',
'🛰️ See world counters, live flights where you search a country and the map stays inside it, a cyber threat map and city temperatures in the Tracker tab',
'📝 Write private notes with photos in the Tools tab and save them as a PDF or a photo',
'🧰 Tools tab: My notes, Photo info cleaner, Retro camera, Short link revealer, Password leak check, Website age check, QR codes, NFC tags, Bluetooth check, Flashlight, Broken link check, Free book finder, Moon and sunset, and What’s my IP',
'📚 Find free books, see tonight’s moon and sunset time, and check your public IP in Tools',
'🔧 Browse Steam Workshop mods under the Steam most played games, with favourite games and categories',
'🛡️ Get free VPN apps from Internet & websites on the Links tab',
'❓ Tap a most read Wikipedia article to see recent news that may explain why it is trending',
'🎡 Make your own Spin the wheel and tier list with pictures, under the game in the Gem tab',
'🎁 See free games on Epic with countdowns in your own time and the next free game right below, plus free and sale games on Steam',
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
'🔊 Short intro sound when you open the site (you can skip it or turn it off)',
'🛡️ Look up public Overwatch stats by BattleTag in Player lookup',
'🔗 Check all your links for broken ones, try unclear ones again and copy the broken list',
'🕹️ Follow popular paid games that are free now with the Free game tracker',
'📚 See what people are reading most on Wikipedia',
'📜 See what happened on this day in history',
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
const bell=el('button','bell','🔔',document.body),panel=dialog();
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
function badge(){
  const tuck=!!get('ntHide'),n=off().all?0:unread().length;
  bell.classList.toggle('tuck',tuck);bell.classList.toggle('new',n>0);
  // filled while something is new, outline after you've looked
  bell.textContent=tuck?'‹':off().all?'🔕':'🔔';bell.setAttribute('aria-label',tuck?'Show notifications button':'Notifications');
  if(n&&!tuck)el('i','',String(n),bell);
}
// drag it up or down; swipe it right to tuck it away. Its place is remembered
const place=y=>{bell.style.top=Math.min(Math.max(y,60),innerHeight-180)+'px'};
const home=()=>place((get('ntY')??.68)*innerHeight);
let from=null,moved=false;
bell.onpointerdown=e=>{from={x:e.clientX,y:e.clientY,top:bell.offsetTop};moved=false;bell.setPointerCapture(e.pointerId)};
bell.onpointermove=e=>{if(!from)return;if(Math.abs(e.clientY-from.y)>8||Math.abs(e.clientX-from.x)>8)moved=true;if(moved)place(from.top+e.clientY-from.y)};
bell.onpointerup=e=>{if(!from)return;const right=e.clientX-from.x,down=Math.abs(e.clientY-from.y);from=null;if(!moved)return;
  set('ntY',bell.offsetTop/innerHeight);if(right>30&&right>down){set('ntHide',true);badge()}};
bell.onpointercancel=()=>{from=null};
bell.ontouchstart=e=>e.stopPropagation(); // mustn't switch tabs
addEventListener('resize',home);home();badge();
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
  el('button','chip w','➡️ Hide the 🔔 button',panel).onclick=()=>{set('ntHide',true);panel.close();badge()};
  el('p','note','Drag 🔔 up or down to move it, or swipe it right to hide it. Tap the small arrow to bring it back.',panel);
  el('p','note','Pop-ups show while the site is open. For an alert when it’s closed, tap “Remind me on my phone”, then Save in your calendar.',panel);
  set('ntSeen',[...new Set([...(get('ntSeen')||[]),...list.filter(x=>x.soon).map(x=>x.id)])].slice(-100));
  if(!panel.open)panel.showModal();badge();
}
bell.onclick=()=>{if(moved){moved=false;return}if(get('ntHide')){set('ntHide',false);badge()}else openPanel()};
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

// INTRO SOUND: plays once per visit, never loops. Phones block sound until a tap, so it may start on the first tap
(()=>{
let done=false;try{done=sessionStorage.getItem('introDone')}catch(e){}
if(done||get('introOff'))return;
const audio=new Audio('/intro.mp3'),bar=el('div','box','',document.body),text=el('span','','🔊 Tap anywhere to play the intro',bar),stop=el('button','chip','Skip',bar),never=el('button','chip','Don’t play again',bar);
bar.style.cssText='position:fixed;left:8px;right:8px;bottom:calc(68px + env(safe-area-inset-bottom,0px));z-index:21;display:flex;gap:6px;align-items:center;padding:8px;background:var(--card);font-size:.9rem';
text.style.cssText='flex:1;min-width:0';
let over=false;
const finish=()=>{over=true;audio.pause();bar.remove();removeEventListener('click',start,true);try{sessionStorage.setItem('introDone','1')}catch(e){}};
const start=e=>{if(over||bar.contains(e?.target)||!audio.paused)return;audio.play().then(()=>{if(over)return audio.pause();text.textContent='🔊 Playing intro';removeEventListener('click',start,true)}).catch(()=>{})};
stop.onclick=finish;never.onclick=()=>{set('introOff',true);finish()};
audio.onended=finish;audio.onerror=finish;
document.addEventListener('play',e=>{if(!over&&e.target!==audio)finish()},true); // the radio takes over
addEventListener('click',start,true);start();
})();
})();
