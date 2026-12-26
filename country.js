// Country tab, plus emoji on headings across the site
(()=>{
const el=(tag,cls,text,to)=>{const e=document.createElement(tag);e.className=cls||'';e.textContent=text||'';if(to)to.append(e);return e};
document.head.insertAdjacentHTML('beforeend','<style>nav.tabs{flex-wrap:nowrap;overflow-x:auto;justify-content:safe center;padding:0 10px;scrollbar-width:none}nav.tabs .chip{flex:none}#country select{width:100%;font:inherit;padding:10px;background:var(--card);color:var(--ink);border:1px solid var(--ink);border-radius:4px}#country .box{display:block;margin-top:8px;padding:10px 12px}#country a.box{color:inherit;text-decoration:none}</style>');

const EMOJI=[['Free on Epic','🎁'],['Coming next','⏭️'],['Roblox','🟥'],['free to keep','🆓'],['on sale','🏷️'],['Steam sales','💸'],['Steam','🎮'],['Overwatch','🛡️'],['Wikipedia','📚'],['outages','🔌'],['App status','✅'],['Local news','🏘️'],['Major today','🔥'],['More stories','🗞️'],['Date and time','⏰'],['Calendar','🗓️'],['Weather','⛅'],['World map','🗺️'],['speed test','🚀'],['Apps and Browser','🧭'],['Radio','📻'],['Currency','💱'],['Translate','🈯'],['Phone tools','📱'],['QR','🔳'],['NFC','📶'],['Bluetooth','🔵'],['Flashlight','🔦'],['Near me','📍'],['OSINT','🕵️'],['IdSnoop','🔎'],['Social media','💬'],['Art','🎨'],['Files','📁'],['Internet &','🌐'],['Favourites','⭐']];
function decorate(){document.querySelectorAll('h2,summary').forEach(h=>{const t=h.textContent,m=EMOJI.find(e=>t.includes(e[0]));if(m&&!t.startsWith(m[1]))h.prepend(m[1]+' ')})}
let wait;new MutationObserver(()=>{clearTimeout(wait);wait=setTimeout(decorate,50)}).observe(document.body,{childList:true,subtree:true});decorate();

const MONEY={};'PHPHP USUSD GBGBP CACAD AUAUD NZNZD JPJPY KRKRW CNCNY HKHKD SGSGD MYMYR IDIDR THTHB VNVND ININR PKPKR BDBDT LKLKR NPNPR KHKHR MMMMK LALAK BNBND MNMNT AEAED SASAR QAQAR KWKWD OMOMR BHBHD JOJOD ILILS LBLBP IQIQD IRIRR TRTRY RURUB UAUAH BYBYN KZKZT UZUZS PLPLN CZCZK HUHUF RORON BGEUR SESEK NONOK DKDKK ISISK CHCHF RSRSD ALALL BABAM MKMKD MDMDL GEGEL AMAMD AZAZN BRBRL MXMXN ARARS CLCLP COCOP PEPEN UYUYU PYPYG BOBOB VEVES ECUSD PAUSD CRCRC GTGTQ HNHNL NINIO SVUSD DODOP CUCUP JMJMD TTTTD ZAZAR EGEGP NGNGN KEKES GHGHS TZTZS UGUGX ETETB MAMAD DZDZD TNTND LYLYD SDSDG AOAOA MZMZN ZMZMW BWBWP NANAD MUMUR RWRWF SNXOF CIXOF CMXAF FJFJD PGPGK AFAFN MVMVR BTBTN MOMOP'.split(' ').forEach(s=>MONEY[s.slice(0,2)]=s.slice(2));
'AT BE HR CY EE FI FR DE GR IE IT LV LT LU MT NL PT SK SI ES'.split(' ').forEach(c=>MONEY[c]='EUR');

const json=async u=>{const r=await fetch(u,{signal:AbortSignal.timeout(20000)});if(!r.ok)throw 0;return r.json()};
const num=n=>Number(n).toLocaleString();
const link=(text,sub,href,to)=>{const a=el('a','box','',to);if(/^https?:/.test(href)){a.href=href;a.target='_blank';a.rel='noopener'}el('div','',text,a);if(sub)el('small','',sub,a);return a};
const day=t=>t?new Date(t).toLocaleDateString():'';
let built=false,countries=[],pick,body,turn=0;

// each part loads on its own, so one failing source doesn't break the others
function part(title,work){
  el('h2','',title,body);const box=el('div','','',body),wait=el('p','note','Loading…',box),mine=turn;
  work(box).then(()=>wait.remove()).catch(()=>{if(mine===turn)wait.textContent='Couldn’t load this right now'});
}
async function show(cc){
  turn++;body.textContent='';
  const c=countries.find(x=>x.iso2Code===cc);if(!c)return;
  const name=c.name,lat=+c.latitude,lon=+c.longitude,q=encodeURIComponent(name);
  const extra=json('/api/country?cc='+cc);extra.catch(()=>{});

  part('🏳️ '+name,async box=>{
    el('div','box','🏛️ Capital: '+(c.capitalCity||'none listed')+' · 🧭 Region: '+c.region.value.trim(),box);
    for(const [code,label] of [['SP.POP.TOTL','👥 People'],['SM.POP.TOTL','🛬 Foreign-born or foreign residents']]){
      const p=el('div','box',label+': …',box);
      json(`https://api.worldbank.org/v2/country/${cc}/indicator/${code}?format=json&mrnev=1`).then(d=>p.textContent=`${label}: ${num(d[1][0].value)} (${d[1][0].date}, World Bank)`).catch(()=>p.textContent=label+': no data');
    }
  });
  part('💵 Money',async box=>{
    const cur=MONEY[cc],r=(await json('https://open.er-api.com/v6/latest/USD')).rates;
    if(!r[cur])return void el('div','box','No rate for this country',box);
    const f=v=>v.toLocaleString(undefined,{maximumSignificantDigits:5});
    el('div','box',`$1 (USD) = ${f(r[cur])} ${cur}`,box);
    el('div','box',['EUR','GBP','JPY','CNY','KRW','SAR','AED','SGD','AUD'].filter(x=>x!==cur&&r[x]).map(x=>`1 ${x} = ${f(r[cur]/r[x])} ${cur}`).join('\n'),box).style.whiteSpace='pre-line';
    link('Rates by Exchange Rate API, updated daily','','https://www.exchangerate-api.com',box);
  });
  if(lat||lon)part('🌬️ Air quality',async box=>{
    const a=(await json(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi,pm2_5,pm10&timezone=auto`)).current;
    const v=a.us_aqi,word=v<=50?'🟢 Good':v<=100?'🟡 Moderate':v<=150?'🟠 Unhealthy for sensitive people':v<=200?'🔴 Unhealthy':v<=300?'🟣 Very unhealthy':'🟤 Hazardous';
    el('div','box',`${word} · AQI ${v}\nPM2.5: ${a.pm2_5} · PM10: ${a.pm10}\nEstimate for ${c.capitalCity||name} from a forecast model (Open-Meteo), not a street sensor`,box).style.whiteSpace='pre-line';
  });
  if(lat||lon)part('🌋 Earthquakes, last 30 days',async box=>{
    const from=new Date(Date.now()-2592e6).toISOString().slice(0,10);
    const d=await json(`https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=${from}&latitude=${lat}&longitude=${lon}&maxradiuskm=1200&minmagnitude=4&orderby=time&limit=10`);
    el('p','note',`Magnitude 4+ within 1,200 km of ${c.capitalCity||name} (USGS). Can include nearby countries.`,box);
    if(!d.features.length)el('div','box','None recorded',box);
    d.features.forEach(x=>link(`M ${x.properties.mag.toFixed(1)} · ${x.properties.place}`,new Date(x.properties.time).toLocaleString(),x.properties.url,box));
  });
  const list=(title,key,empty,note,row)=>part(title,async box=>{
    const l=(await extra)[key];if(!l)throw 0;
    el('p','note',note,box);if(!l.length)el('div','box',empty,box);l.forEach((x,i)=>row(x,i,box));
  });
  const story=(x,i,box)=>link(x.title,day(x.time),x.link,box);
  list('🚨 Disaster alerts','disasters','No current alerts listed','From GDACS. In an emergency follow your local authorities.',story);
  list('📈 Trending searches','trends','Google has no trends for this country','Google Trends',(x,i,box)=>link(`${i+1}. ${x.title}`,x.extra&&x.extra+' searches','https://www.google.com/search?q='+encodeURIComponent(x.title),box));
  list('🎤 Concerts and festivals','events','No news found','Recent news headlines, not an official schedule. Check dates in each story.',story);
  list('📢 Government and national events','gov','No news found','Recent news headlines. Check official government pages.',story);
  part('🎵 Top songs',async box=>{
    const songs=[].concat((await json(`https://itunes.apple.com/${cc.toLowerCase()}/rss/topsongs/limit=10/json`)).feed.entry||[]);
    el('p','note','Apple’s iTunes chart for this country',box);
    songs.forEach((s,i)=>{const t=s['im:name'].label,a=s['im:artist'].label,row=el('div','box','',box);el('div','',`${i+1}. ${t} · ${a}`,row);
      for(const [label,href] of [['▶ YouTube','https://www.youtube.com/results?search_query='+encodeURIComponent(t+' '+a)],['Apple Music',[].concat(s.link)[0].attributes.href]]){const l=el('a','chip',label,row);l.href=href;l.target='_blank';l.rel='noopener';l.style.marginRight='6px'}});
  });
  part('📸 Famous places',async box=>{
    const sparql=`SELECT DISTINCT ?pLabel ?n WHERE{?c wdt:P297 "${cc}".VALUES ?t{wd:Q570116 wd:Q46169 wd:Q40080 wd:Q33506 wd:Q23413 wd:Q8502 wd:Q8072 wd:Q23442}?p wdt:P31 ?t;wdt:P17 ?c;wikibase:sitelinks ?n.SERVICE wikibase:label{bd:serviceParam wikibase:language "en".}}ORDER BY DESC(?n) LIMIT 10`;
    link('🔍 See popular spots on Google Maps','What people are visiting now','https://www.google.com/maps/search/?api=1&query=tourist+spots+in+'+q,box);
    const rows=(await json('https://query.wikidata.org/sparql?format=json&query='+encodeURIComponent(sparql))).results.bindings;
    el('p','note','Well-known places by number of Wikipedia pages (Wikidata)',box);
    rows.forEach(r=>link(r.pLabel.value,'','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(r.pLabel.value+' '+name),box));
  });
}
window.xCountry=async page=>{
  if(built)return;built=true;
  page.textContent='';el('h2','','🌍 Country',page);pick=el('select','','',page);pick.setAttribute('aria-label','Choose a country');body=el('div','','',page);
  try{
    const [all,geo]=await Promise.all([json('https://api.worldbank.org/v2/country?format=json&per_page=400'),json('/api/geo').catch(()=>({}))]);
    countries=all[1].filter(c=>c.region.id!=='NA').sort((a,b)=>a.name.localeCompare(b.name));
    countries.forEach(c=>el('option','',c.name,pick).value=c.iso2Code);
    let saved;try{saved=localStorage.getItem('country')}catch(e){}
    pick.value=[saved,geo.country,'US'].find(x=>countries.some(c=>c.iso2Code===x));
    pick.onchange=()=>{try{localStorage.setItem('country',pick.value)}catch(e){}show(pick.value)};
    show(pick.value);
  }catch(e){built=false;body.textContent='';el('p','note','Couldn’t load. Open this tab again to retry.',body)}
};
})();
