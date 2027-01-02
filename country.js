// Country tab, plus emoji on headings across the site
(()=>{
const el=(tag,cls,text,to)=>{const e=document.createElement(tag);e.className=cls||'';e.textContent=text||'';if(to)to.append(e);return e};
document.head.insertAdjacentHTML('beforeend','<style>nav.tabs{flex-wrap:nowrap;overflow-x:auto;justify-content:safe center;padding:0 10px;scrollbar-width:none}nav.tabs .chip{flex:none}#country select{width:100%;font:inherit;padding:10px;background:var(--card);color:var(--ink);border:1px solid var(--ink);border-radius:4px}#country .box{display:block;margin-top:8px;padding:10px 12px}#country a.box{color:inherit;text-decoration:none}</style>');

const EMOJI=[['Free on Epic','🎁'],['Coming next','⏭️'],['Roblox','🟥'],['free to keep','🆓'],['on sale','🏷️'],['Steam sales','💸'],['Steam','🎮'],['Overwatch','🛡️'],['Wikipedia','📚'],['outages','🔌'],['App status','✅'],['Local news','🏘️'],['Major today','🔥'],['More stories','🗞️'],['Date and time','⏰'],['Calendar','🗓️'],['Weather','⛅'],['World map','🗺️'],['speed test','🚀'],['Apps and Browser','🧭'],['Radio','📻'],['Currency','💱'],['Translate','🈯'],['Phone tools','📱'],['QR','🔳'],['NFC','📶'],['Bluetooth','🔵'],['Flashlight','🔦'],['Near me','📍'],['OSINT','🕵️'],['IdSnoop','🔎'],['Social media','💬'],['Art','🎨'],['Files','📁'],['Internet &','🌐'],['Favourites','⭐']];
function decorate(){document.querySelectorAll('h2,summary').forEach(h=>{const t=h.textContent,m=EMOJI.find(e=>t.includes(e[0]));
  // Steam and Epic titles show the store's mark instead of an emoji
  const st=/\bSteam\b/.test(t),ep=/\bEpic\b/.test(t);if(st||ep){h.classList.add(st&&ep?'s-both':st?'s-steam':'s-epic');return}if(m&&!t.startsWith(m[1]))h.prepend(m[1]+' ')})}
let wait;new MutationObserver(()=>{clearTimeout(wait);wait=setTimeout(decorate,50)}).observe(document.body,{childList:true,subtree:true});decorate();

const MONEY={};'PHPHP USUSD GBGBP CACAD AUAUD NZNZD JPJPY KRKRW CNCNY HKHKD SGSGD MYMYR IDIDR THTHB VNVND ININR PKPKR BDBDT LKLKR NPNPR KHKHR MMMMK LALAK BNBND MNMNT AEAED SASAR QAQAR KWKWD OMOMR BHBHD JOJOD ILILS LBLBP IQIQD IRIRR TRTRY RURUB UAUAH BYBYN KZKZT UZUZS PLPLN CZCZK HUHUF RORON BGEUR SESEK NONOK DKDKK ISISK CHCHF RSRSD ALALL BABAM MKMKD MDMDL GEGEL AMAMD AZAZN BRBRL MXMXN ARARS CLCLP COCOP PEPEN UYUYU PYPYG BOBOB VEVES ECUSD PAUSD CRCRC GTGTQ HNHNL NINIO SVUSD DODOP CUCUP JMJMD TTTTD ZAZAR EGEGP NGNGN KEKES GHGHS TZTZS UGUGX ETETB MAMAD DZDZD TNTND LYLYD SDSDG AOAOA MZMZN ZMZMW BWBWP NANAD MUMUR RWRWF SNXOF CIXOF CMXAF FJFJD PGPGK AFAFN MVMVR BTBTN MOMOP'.split(' ').forEach(s=>MONEY[s.slice(0,2)]=s.slice(2));
'AT BE HR CY EE FI FR DE GR IE IT LV LT LU MT NL PT SK SI ES'.split(' ').forEach(c=>MONEY[c]='EUR');

const json=async u=>{const r=await fetch(u,{signal:AbortSignal.timeout(20000)});if(!r.ok)throw 0;return r.json()};
const num=n=>Number(n).toLocaleString();
const link=(text,sub,href,to)=>{const a=el('a','box','',to);if(/^https?:/.test(href)){a.href=href;a.target='_blank';a.rel='noopener'}el('div','',text,a);if(sub)el('small','',sub,a);return a};
const day=t=>t?new Date(t).toLocaleDateString():'';
let built=false,countries=[],pick,body,turn=0;

// Big map of the chosen country. It can zoom and move only inside that country
const shut=new Set();
let holder,mapNote,map,outline,wanted='',area=null;
const loadMap=()=>new Promise((ok,no)=>{
  if(window.L)return ok();
  const css=el('link','','',document.head);css.rel='stylesheet';css.href='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
  const js=el('script','','',document.head);js.src='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';js.onload=ok;js.onerror=()=>{js.remove();no()};
});
async function shape(cc){
  try{const old=JSON.parse(localStorage.getItem('shape:'+cc));if(old)return old}catch(e){}
  const name=new Intl.DisplayNames(['en'],{type:'region'}).of(cc);
  const base='https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&polygon_geojson=1&polygon_threshold=0.02&accept-language=en&countrycodes='+cc.toLowerCase()+'&q='+encodeURIComponent(name);
  let found=(await json(base+'&featureType=country'))[0];
  if(!found)found=(await json(base))[0]; // places like Hong Kong aren't listed as countries
  if(!found?.geojson)throw 0;
  try{localStorage.setItem('shape:'+cc,JSON.stringify(found.geojson))}catch(e){}
  return found.geojson;
}
// the main land and its nearby islands, so far-away territories don't stretch the map across the world
function frame(geo){
  const rings=geo.type==='Polygon'?[geo.coordinates[0]]:geo.type==='MultiPolygon'?geo.coordinates.map(p=>p[0]):[];
  const boxes=rings.map(r=>{let w=180,e=-180,so=90,n=-90;for(const [x,y] of r){w=Math.min(w,x);e=Math.max(e,x);so=Math.min(so,y);n=Math.max(n,y)}return {w,e,s:so,n,size:(e-w)*(n-so)}});
  if(!boxes.length)throw 0;
  const main=boxes.reduce((a,b)=>b.size>a.size?b:a),mid=b=>[(b.w+b.e)/2,(b.s+b.n)/2],[mx,my]=mid(main);
  const near=boxes.filter(b=>{const [x,y]=mid(b);return Math.abs(x-mx)<25&&Math.abs(y-my)<20});
  return [[Math.min(...near.map(b=>b.s)),Math.min(...near.map(b=>b.w))],[Math.max(...near.map(b=>b.n)),Math.max(...near.map(b=>b.e))]];
}
window.xShape=shape;window.xFrame=frame; // the flight tracker uses the same borders
function fit(){
  if(!map||!area)return;
  map.invalidateSize();map.setMinZoom(0);map.setMaxBounds(null);
  const edge=L.latLngBounds(area).pad(.05),zoom=map.getBoundsZoom(edge);
  map.setView(edge.getCenter(),zoom,{animate:false});map.setMinZoom(zoom);map.setMaxBounds(edge);
}
async function showMap(cc){
  wanted=cc;area=null;mapNote.textContent='Loading map…';holder.style.visibility='hidden';
  try{
    const [,geo]=await Promise.all([loadMap(),shape(cc)]);
    if(wanted!==cc)return;
    if(!map){
      map=L.map(holder,{maxBoundsViscosity:1,worldCopyJump:false});
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
    }
    outline?.remove();outline=L.geoJSON(geo,{style:{color:'#d62839',weight:2,fill:false},interactive:false}).addTo(map);
    area=frame(geo);holder.style.visibility='';fit();setTimeout(fit,450); // again once the tab has slid in
    mapNote.textContent='Pinch or use + and − to zoom. Change the country in the list above.';
  }catch(e){if(wanted===cc)mapNote.textContent='Couldn’t load the map. Choose the country again to retry.'}
}
addEventListener('resize',()=>{if(holder?.offsetHeight)fit()});

// Biggest job groups, from the International Labour Organization (ILOSTAT), through this site
const JOBS={1:['Managers','shop, office and company managers'],2:['Professionals','teachers, nurses, doctors, engineers, IT'],3:['Technicians and associate professionals','technicians, sales agents, office supervisors'],4:['Office clerks','secretaries, cashiers’ clerks, call centres'],5:['Service and sales workers','sellers, cooks, waiters, guards, caregivers'],6:['Farming, forestry and fishing','skilled farmers and fishers'],7:['Craft and trade workers','builders, electricians, mechanics'],8:['Machine operators and drivers','factory operators, drivers'],9:['Basic (elementary) jobs','cleaners, labourers, helpers']};
async function jobs(box,iso3){
  const d=await json('/api/jobs?c='+iso3);
  if(!d.jobs.length){link('No job figures for this country','','',box);return}
  d.jobs.forEach((j,i)=>{const [name,examples]=JOBS[j.group];link((i+1)+'. '+name,'Like: '+examples+' · '+num(j.people)+' workers'+(j.share?' ('+j.share+'%)':''),'',box)});
  el('p','note',`Figures from ${d.year} (ILOSTAT). These are job groups, ranked by how many people work in them. It doesn’t show how secure a job is.`,box);
}

// Government (Wikidata), soldiers and spending (World Bank), police (Wikipedia). Each line loads on its own
let spend,police,votes;
const clean=x=>{const c=x.cloneNode(true);c.querySelectorAll('sup,style,.reference').forEach(e=>e.remove());c.querySelectorAll('br,li').forEach(e=>e.append(', '));return c.textContent.replace(/\[.*?\]|•/g,'').replace(/\s+/g,' ').replace(/( ,)+/g,',').replace(/^[\s,]+|[\s,]+$/g,'')};
const wiki=async(page,extra)=>new DOMParser().parseFromString((await json('https://en.wikipedia.org/w/api.php?action=parse&page='+encodeURIComponent(page)+extra+'&prop=text&format=json&formatversion=2&origin=*')).parse.text,'text/html');
const plain=s=>String(s).replace(/\(.*?\)|\*/g,'').trim().toLowerCase();
const WB='https://api.worldbank.org/v2/country/';
async function leaders(box,cc,name,c){
  const line=()=>link('Loading…','','',box).firstChild,gov=line(),state=line(),head=line(),others=line(),vote=line(),army=line(),rank=line(),cops=line();
  const names=[name,c.name,{CZ:'Czech Republic',TR:'Turkey',PS:'Palestine',HK:'Hong Kong',MO:'Macau'}[cc]].filter(Boolean).map(plain);
  const fail=p=>{p.textContent='Couldn’t load this right now'};
  const government=async()=>{
    const q=`SELECT ?formLabel ?sLabel ?sposLabel ?hLabel ?hposLabel WHERE{?c wdt:P297 "${cc}". FILTER NOT EXISTS{?c wdt:P576 ?gone} OPTIONAL{?c wdt:P122 ?form} OPTIONAL{?c wdt:P35 ?s} OPTIONAL{?c wdt:P1906 ?spos} OPTIONAL{?c wdt:P6 ?h} OPTIONAL{?c wdt:P1313 ?hpos} SERVICE wikibase:label{bd:serviceParam wikibase:language "en".}}`;
    const rows=(await json('https://query.wikidata.org/sparql?format=json&query='+encodeURIComponent(q))).results.bindings;
    const all=k=>[...new Set(rows.map(r=>r[k]?.value).filter(v=>v&&!/^Q\d+$/.test(v)))].join(', ');
    gov.textContent='🏛️ Government type: '+(all('formLabel')||'not listed');
    state.textContent='👤 Head of state: '+(all('sLabel')||'not listed')+(all('sposLabel')?' ('+all('sposLabel')+')':'');
    head.textContent='👤 Head of government: '+(all('hLabel')||'not listed')+(all('hposLabel')?' ('+all('hposLabel')+')':'');
  };
  // Vice president, speaker, chief justice and so on: the government box on the country's Wikipedia page
  const officials=async()=>{
    const q=`SELECT ?t WHERE{?c wdt:P297 "${cc}". FILTER NOT EXISTS{?c wdt:P576 ?gone} ?a schema:about ?c; schema:isPartOf <https://en.wikipedia.org/>; schema:name ?t.} LIMIT 1`;
    const title=(await json('https://query.wikidata.org/sparql?format=json&query='+encodeURIComponent(q))).results.bindings[0]?.t?.value||name;
    const box1=[...(await wiki(title,'&section=0&redirects=1')).querySelectorAll('table.infobox tr')],found=[];let inside=false;
    for(const tr of box1){
      const th=tr.querySelector('th'),td=tr.querySelector('td'),label=th?clean(th):'';
      if(/^Government\b/.test(label)){inside=true;continue}
      if(!inside)continue;
      if(/^(Legislature|Establishment|Formation|History|Independence|Area|Population)/i.test(label))break;
      if(label&&td&&clean(td))found.push(label+': '+clean(td));
    }
    others.textContent='👥 Top officials:\n'+(found.join('\n')||'none listed');others.style.whiteSpace='pre-line';
  };
  const election=async()=>{
    votes||=wiki('List_of_next_general_elections','').then(doc=>{
      const out=[];
      for(const t of doc.querySelectorAll('table')){
        const top=t.rows[0]?.textContent||'',a=top.search(/legislat|parliament/i),b=top.search(/president/i);if(a<0||b<0)continue;
        for(const r of t.rows){
          const cells=[];for(const x of r.cells)for(let i=0;i<x.colSpan;i++)cells.push(clean(x));
          // country, then term, last and next for each of the two kinds of election
          if(cells.length>=7&&r.querySelector('td'))out.push({country:cells[0],parliament:cells[a<b?3:6],president:cells[a<b?6:3]});
        }
      }
      if(!out.length)throw 0;return out;
    }).catch(e=>{votes=null;throw e});
    const r=(await votes).find(x=>names.includes(plain(x.country)));
    const show=v=>v&&/\d{4}/.test(v)?v:'none listed';
    vote.textContent=r?'🗳️ Next elections:\nParliament: '+show(r.parliament)+'\nPresident: '+show(r.president):'🗳️ Next election: not listed';vote.style.whiteSpace='pre-line';
  };
  const soldiers=async()=>{
    const r=(await json(WB+cc+'/indicator/MS.MIL.TOTL.P1?format=json&mrnev=1'))[1]?.[0];
    army.textContent='🪖 Soldiers (active, incl. paramilitary): '+(r?num(r.value)+' ('+r.date+', World Bank)':'no data');
  };
  const ranking=async()=>{
    spend||=json(WB+'all/indicator/MS.MIL.XPND.CD?format=json&mrnev=1&per_page=400').then(d=>d[1]).catch(e=>{spend=null;throw e});
    const real=new Set(countries.map(x=>x.iso2Code)),list=(await spend).filter(r=>real.has(r.country.id)).sort((a,b)=>b.value-a.value);
    const at=list.findIndex(r=>r.country.id===cc);
    rank.textContent='🌐 Military spending rank: '+(at<0?'no data':'#'+(at+1)+' of '+list.length+' · $'+num(Math.round(list[at].value/1e6))+' million ('+list[at].date+')');
  };
  const officers=async()=>{
    police||=json('https://en.wikipedia.org/w/api.php?action=parse&page=List_of_countries_and_dependencies_by_number_of_police_officers&prop=text&format=json&formatversion=2&origin=*')
      .then(d=>{const table=[...new DOMParser().parseFromString(d.parse.text,'text/html').querySelectorAll('table')].find(t=>/Active force/i.test(t.rows[0]?.textContent));
        if(!table)throw 0;return [...table.rows].slice(1).map(r=>[...r.cells].map(x=>x.textContent.replace(/\[.*?\]/g,'').trim()))})
      .catch(e=>{police=null;throw e});
    const r=(await police).find(r=>names.includes(plain(r[0])));
    cops.textContent='👮 Police officers: '+(r?r[1]+' ('+r[3]+', Wikipedia)':'no figure listed');
  };
  await Promise.all([government().catch(()=>{fail(gov);state.parentNode.remove();head.parentNode.remove()}),soldiers().catch(()=>fail(army)),ranking().catch(()=>fail(rank)),officials().catch(()=>fail(others)),election().catch(()=>fail(vote)),officers().catch(()=>fail(cops))]);
  el('p','note','Updates when the sources do, and can lag behind real events. The rank is by money spent, not fighting strength.',box);
  link('Check military strength rank on Global Firepower ↗','','https://www.globalfirepower.com/countries-listing.php',box);
}

// each part loads on its own, so one failing source doesn't break the others
function part(title,work){
  // open by default; a section you close stays closed when you change country
  const key=title.startsWith('🏳️')?'about':title,d=el('details','fold','',body);d.open=!shut.has(key);el('summary','',title,d);
  d.ontoggle=()=>{if(d.isConnected)d.open?shut.delete(key):shut.add(key)};
  const box=el('div','','',d),wait=el('p','note','Loading…',box),mine=turn;
  work(box).then(()=>wait.remove()).catch(()=>{if(mine===turn)wait.textContent='Couldn’t load this right now'});
}
async function show(cc){
  turn++;body.textContent='';
  const c=countries.find(x=>x.iso2Code===cc);if(!c)return;
  showMap(cc);
  const name=c.name,lat=+c.latitude,lon=+c.longitude,q=encodeURIComponent(name);
  const extra=json('/api/country?cc='+cc);extra.catch(()=>{});

  part('🏳️ '+name,async box=>{
    el('div','box','🏛️ Capital: '+(c.capitalCity||'none listed')+' · 🧭 Region: '+c.region.value.trim(),box);
    for(const [code,label] of [['SP.POP.TOTL','👥 People'],['SM.POP.TOTL','🛬 Foreign-born or foreign residents']]){
      const p=el('div','box',label+': …',box);
      json(`https://api.worldbank.org/v2/country/${cc}/indicator/${code}?format=json&mrnev=1`).then(d=>p.textContent=`${label}: ${num(d[1][0].value)} (${d[1][0].date}, World Bank)`).catch(()=>p.textContent=label+': no data');
    }
  });
  part('🎖️ Government, military and police',box=>leaders(box,cc,name,c));
  part('💼 Top 5 most common jobs',box=>jobs(box,c.id));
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
      const buttons=el('div','','',row);buttons.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin-top:10px';
      for(const [label,href] of [['▶ YouTube','https://www.youtube.com/results?search_query='+encodeURIComponent(t+' '+a)],['Apple Music',[].concat(s.link)[0].attributes.href]]){const l=el('a','chip',label,buttons);l.href=href;l.target='_blank';l.rel='noopener'}});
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
  page.textContent='';el('h2','','🌍 Country',page);pick=el('select','','',page);pick.setAttribute('aria-label','Choose a country');
  holder=el('div','','',page);holder.style.cssText='height:55vh;margin-top:10px;border:1px solid var(--ink);border-radius:4px;position:relative;z-index:0;visibility:hidden';
  holder.ontouchstart=e=>e.stopPropagation(); // dragging the map mustn't switch tabs
  mapNote=el('p','note','',page);map=null;body=el('div','','',page);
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
