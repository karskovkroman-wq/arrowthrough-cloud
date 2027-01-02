// Free book finder, moon and sunset, and "What's my IP?" in the Tools tab
(()=>{
const el=(tag,cls,text,to)=>{const e=document.createElement(tag);e.className=cls||'';e.textContent=text||'';if(to)to.append(e);return e};
const page=document.getElementById('time');if(!page)return;
const tool=name=>{const d=el('details','box note','');el('summary','',name,d).style.cursor='pointer';
  const before=[...page.querySelectorAll('details')].find(x=>x.textContent.includes('Photo info cleaner'));before?before.before(d):page.append(d);return d};
const button=(text,to,fn)=>{const b=el('button','chip',text,to);b.type='button';b.style.margin='0 0 14px';b.onclick=fn;return b};
const json=async u=>{const r=await fetch(u);if(!r.ok)throw 0;return r.json()};

const books=tool('📚 Free book finder');
el('p','','Books that Open Library lists as free to read in full.',books);
const q=el('input','chip w','',books);q.type='search';q.placeholder='Book name or author';q.setAttribute('aria-label','Book name or author');q.style.marginBottom='14px';
let ask=0;const out=el('div','','');
const find=async()=>{
  const words=q.value.trim(),n=++ask;if(words.length<2){out.textContent='Type at least 2 letters';return}
  out.textContent='Searching…';
  try{const d=await json('https://openlibrary.org/search.json?limit=12&fields=key,title,author_name,cover_i&q='+encodeURIComponent(words+' ebook_access:public'));if(n!==ask)return;
    out.textContent=d.docs.length?'':'No free book found for that.';
    for(const b of d.docs){const a=el('a','box note','',out);a.href='https://openlibrary.org'+b.key;a.target='_blank';a.rel='noopener';a.style.cssText='display:flex;gap:12px;align-items:center;margin-bottom:10px';
      if(b.cover_i){const i=el('img','','',a);i.alt='';i.loading='lazy';i.src=`https://covers.openlibrary.org/b/id/${b.cover_i}-M.jpg`;i.style.cssText='width:60px;height:90px;object-fit:cover;flex:none'}
      const t=el('div','','',a);el('b','',b.title,t);el('div','',(b.author_name||[]).slice(0,2).join(', '),t)}
  }catch(e){if(n===ask)out.textContent='Couldn’t search books right now.'}
};
button('Search',books,find);q.onkeydown=e=>{if(e.key==='Enter')find()};books.append(out);

// moon age from a known new moon; close to within about a day
const moon=(now=Date.now())=>{const month=29.530588853,age=(((now-Date.UTC(2000,0,6,18,14))/864e5)%month+month)%month,i=Math.round(age/month*8)%8;
  return {icon:['🌑','🌒','🌓','🌔','🌕','🌖','🌗','🌘'][i],name:['New moon','Waxing crescent','First quarter','Waxing gibbous','Full moon','Waning gibbous','Last quarter','Waning crescent'][i],lit:Math.round((1-Math.cos(2*Math.PI*age/month))*50)}};
const sky=tool('🌙 Moon and sunset');
const now=el('div','','',sky),sun=el('div','','',sky);
let loaded='';
sky.addEventListener('toggle',async()=>{
  if(!sky.open)return;const m=moon();now.textContent='';el('div','',m.icon,now).style.fontSize='72px';el('b','',m.name,now);el('p','','About '+m.lit+'% lit. The picture is for the Northern Hemisphere.',now);
  if(loaded===new Date().toDateString())return;sun.textContent='Finding sunset time…';
  try{const g=await json('/api/geo');if(g.lat==null)throw 0;
    const d=await json(`https://api.open-meteo.com/v1/forecast?latitude=${g.lat}&longitude=${g.lon}&daily=sunrise,sunset&timezone=auto&forecast_days=1`);
    const t=s=>new Date('2000-01-01T'+s.slice(11)).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
    sun.textContent='';el('p','','🌇 Sunset: '+t(d.daily.sunset[0]),sun);el('p','','🌅 Sunrise: '+t(d.daily.sunrise[0]),sun);el('p','','For about '+(g.city||'your area')+', today.',sun);loaded=new Date().toDateString();
  }catch(e){sun.textContent='Couldn’t get the sunset time right now.'}
});

const ip=tool('🌐 What’s my IP?');
el('p','','Shows your connection’s public address and rough area. A VPN or mobile network can show a different place.',ip);
const res=el('div','','');
button('Check my IP',ip,async()=>{
  res.textContent='Checking…';
  try{const d=await json('/api/myip');res.textContent='';
    for(const [k,v] of [['IP address',d.ip],['Area',[d.city,d.country].filter(Boolean).join(', ')],['Network',d.org]])el('p','',k+': '+(v||'not known'),res).style.wordBreak='break-all';
  }catch(e){res.textContent='Couldn’t check right now.'}
});ip.append(res);
})();
