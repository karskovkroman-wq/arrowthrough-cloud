// "Near me" tab. Your position stays in this browser, except what OpenStreetMap needs to draw the map and find places (and Waze for traffic)
(()=>{
const page=document.getElementById('near');if(!page)return;
const el=(tag,cls,text,to)=>{const e=document.createElement(tag);e.className=cls||'';e.textContent=text||'';if(to)to.append(e);return e};
el('h2','','Near me',page);
el('p','note','Your location is only used while this is on. It goes to OpenStreetMap to find places, and this site doesn’t save it.',page);
const power=el('button','chip w','Turn on location',page),status=el('p','note','Location is off',page),toast=el('p','note','',page);
const body=el('div','','',page),find=el('input','q','',body);find.placeholder='Search: restaurant, store… press Enter';find.style.marginTop='8px';
const bar=el('div','row','',body),all=el('button','chip w','All nearby',bar),unit=el('button','chip w','',bar),traffic=el('button','chip w','Traffic',bar);
const holder=el('div','','',body);holder.style.cssText='height:45vh;margin-top:8px;isolation:isolate';
const list=el('div','','',body);body.hidden=true;toast.hidden=true;toast.style.cssText='position:fixed;left:14px;right:14px;top:14px;z-index:20;border:1px solid var(--ink)';
// dragging the map must not switch tabs
for(const t of ['touchstart','touchend'])holder.addEventListener(t,e=>e.stopPropagation(),{passive:true});
let miles;try{miles=localStorage.getItem('miles')}catch(e){}
miles=miles?miles==='1':/-(US|GB)$/.test(navigator.language);
let watch=null,me=null,map,dot,layer,heading=null,places=[],seen=null,from=null,fetched=0,busy=false,query='',timer;

const load=()=>window.L?Promise.resolve():new Promise((ok,no)=>{
  const css=el('link','','',document.head);css.rel='stylesheet';css.href='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
  const js=el('script','','',document.head);js.src='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';js.onload=ok;js.onerror=()=>{js.remove();no()};
});
const rad=d=>d*Math.PI/180;
const meters=(a,b)=>{const x=rad(b.lon-a.lon)*Math.cos(rad((a.lat+b.lat)/2)),y=rad(b.lat-a.lat);return Math.hypot(x,y)*6371000};
const bearing=(a,b)=>(Math.atan2(rad(b.lon-a.lon)*Math.cos(rad((a.lat+b.lat)/2)),rad(b.lat-a.lat))*180/Math.PI+360)%360;
const side=d=>['north','northeast','east','southeast','south','southwest','west','northwest'][Math.round(d/45)%8];
const far=m=>miles?(m<160?Math.round(m*3.281)+' ft':(m/1609.34).toFixed(2)+' mi'):(m<1000?Math.round(m)+' m':(m/1000).toFixed(2)+' km');

function update(){
  unit.textContent=miles?'Miles':'Kilometers';
  if(!me)return;
  guideUpdate();
  places.forEach(p=>{p.m=meters(me,p);const b=bearing(me,p);
    p.info.textContent=p.kind+' · '+far(p.m)+' '+side(b);
    p.arrow.hidden=heading==null;p.arrow.style.transform=`rotate(${b-heading}deg)`});
}
// Guide me: arrow and distance to one place, with a buzz on arrival
const panel=el('div','box note','',document.body);panel.hidden=true;
panel.style.cssText='position:fixed;left:14px;right:14px;bottom:80px;z-index:30;text-align:center;border:2px solid var(--ink)';
const gName=el('b','','',panel),gArrow=el('div','','↑',panel),gDist=el('div','','',panel),gNote=el('small','','',panel),gStop=el('button','chip w','Cancel',panel);
gArrow.style.cssText='font-size:5rem;line-height:1.1';gDist.style.fontSize='1.8rem';gNote.style.display='block';gStop.style.textAlign='center';
let target=null,arrived=false,awake=null;
const stayAwake=async()=>{try{const l=await navigator.wakeLock.request('screen');if(target)awake=l;else l.release()}catch(e){}};
function unguide(){target=null;panel.hidden=true;try{awake?.release()}catch(e){}awake=null}
function guide(p){target=p;arrived=false;gName.textContent=p.name;panel.hidden=false;stayAwake();guideUpdate()}
function guideUpdate(){
  if(!target||!me)return;
  const d=meters(me,target),b=bearing(me,target);
  if(!arrived&&d<=20&&me.acc<=50){arrived=true;navigator.vibrate?.([400,150,400,150,800])}
  gArrow.textContent=arrived?'✓':'↑';gArrow.style.transform=arrived||heading==null?'':`rotate(${b-heading}deg)`;
  gArrow.hidden=!arrived&&heading==null;
  gDist.textContent=arrived?'You’ve arrived':far(d)+' to go';
  gNote.textContent=arrived?'GPS is approximate. Look around you.':'Head '+side(b)+' · GPS accurate to about '+far(me.acc)+(heading==null?' · No compass signal':'');
}
gStop.onclick=unguide;
document.addEventListener('visibilitychange',()=>{if(target&&!document.hidden)stayAwake()});

const sort=()=>places.slice().sort((a,b)=>a.m-b.m).forEach(p=>list.append(p.row));

function draw(found){
  list.textContent='';layer.clearLayers();
  places=found.map(p=>({...p,m:meters(me,p)})).sort((a,b)=>a.m-b.m).slice(0,30);
  places.forEach(p=>{
    p.row=el('div','box note','',list);const top=el('b','',p.name,p.row);
    p.arrow=el('span','','↑',p.row);p.arrow.style.cssText='float:right;font-size:1.8rem;line-height:1';
    top.style.display='inline-block';top.style.maxWidth='85%';
    p.info=el('small','','',p.row);p.info.style.display='block';
    const go=el('a','chip','Directions',p.row);go.href=`https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=${p.lat},${p.lon}`;go.target='_blank';go.rel='noopener';go.style.cssText='display:inline-block;margin-top:6px';
    const g=el('button','chip','Guide me',p.row);g.style.margin='6px 0 0 6px';g.onclick=()=>guide(p);
    L.circleMarker([p.lat,p.lon],{radius:7,color:'#d00'}).bindTooltip(el('span','',p.name)).addTo(layer);
  });
  update();
}
const get=async url=>{const r=await fetch(url,{signal:AbortSignal.timeout(25000)});if(!r.ok)throw 0;return r.json()};
const overpass=async q=>(await get('https://overpass-api.de/api/interpreter?data='+encodeURIComponent(`[out:json][timeout:20];(${q});out center 500;`))).elements.map(e=>{
  const t=e.tags||{},kind=(t.amenity||t.shop||t.tourism||t.leisure||'place').replace(/_/g,' ');
  return {id:e.type+e.id,name:t.name||kind,kind,lat:e.lat??e.center?.lat,lon:e.lon??e.center?.lon};
}).filter(p=>p.lat!=null);
const around=r=>{const a=`(around:${r},${me.lat},${me.lon})`;return `nwr${a}[shop][name];nwr${a}[amenity~"^(restaurant|cafe|fast_food|bar|pharmacy|hospital|clinic|bank|atm|fuel|police|marketplace|toilets|cinema|library)$"];nwr${a}[tourism~"^(hotel|hostel|attraction|museum|guest_house)$"];nwr${a}[leisure=park][name];`};

// forgives doubled letters and missing apostrophes: "jolibee" finds Jollibee, "mcdonalds" finds McDonald's
const loose=q=>q.toLowerCase().replace(/['’]/g,'').replace(/(.)\1+/gu,'$1').split(/[ -]+/).map(word=>[...word].map(c=>c+'+').join("('|’)?")).join('[ _-]*');
async function search(){
  if(!me||busy)return;busy=true;fetched=Date.now();from=me;const q=query;
  status.textContent=q?'Searching…':'Looking around you…';
  try{
    let found;
    if(q){
      const w=loose(q),shops=/^(store|shop)s?$/i.test(q);
      // nearest first: widen the circle only while there are fewer than 5 matches
      for(const r of [1500,5000,20000]){
        const a=`(around:${r},${me.lat},${me.lon})`;
        found=await overpass(shops?`nwr${a}[shop];`:`nwr${a}[name~"${w}",i];nwr${a}[brand~"${w}",i];`+(r<20000?`nwr${a}[amenity~"${w}",i];nwr${a}[shop~"${w}",i];nwr${a}[tourism~"${w}",i];`:''));
        if(found.length>=5||(shops&&found.length))break;
      }
      if(!found.length){ // a place farther away, but never beyond about 50 km
        const d=await get('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=10&bounded=1&viewbox='+[me.lon-.45,me.lat+.45,me.lon+.45,me.lat-.45]+'&q='+encodeURIComponent(q));
        found=d.map(p=>({id:'n'+p.place_id,name:p.display_name,kind:p.type.replace(/_/g,' '),lat:+p.lat,lon:+p.lon}));
      }
    }else{
      found=await overpass(around(600));
      if(found.length<5)found=await overpass(around(3000));
    }
    if(watch==null||q!==query)return;
    draw(found);
    if(!q){
      const fresh=places.filter(p=>seen&&!seen.has(p.id));
      if(fresh.length){toast.textContent='New nearby: '+fresh.slice(0,3).map(p=>p.name).join(', ')+(fresh.length>3?' +'+(fresh.length-3):'');toast.hidden=false;clearTimeout(timer);timer=setTimeout(()=>toast.hidden=true,5000)}
      seen=new Set([...(seen||[]),...places.map(p=>p.id)]);
    }
    status.textContent=(places.length?places.length+' places':'Nothing found on OpenStreetMap')+' · location accurate to about '+far(me.acc);
  }catch(e){status.textContent='Couldn’t load places. The free map server may be busy. Trying again soon.';from=null}
  finally{busy=false;if(watch!=null&&q!==query){fetched=0;search()}}
}
// automatic refresh after moving about 150 m, never more than every 30 seconds
const refresh=()=>{if(me&&Date.now()-fetched>30000&&(!from||(!query&&meters(from,me)>150)))search()};

function compass(e){
  const a=e.webkitCompassHeading??(e.absolute&&e.alpha!=null?360-e.alpha:null);
  if(a==null)return;heading=(a+(screen.orientation?.angle||0))%360;update();
}
function moved(pos){
  const first=!me;me={lat:pos.coords.latitude,lon:pos.coords.longitude,acc:pos.coords.accuracy};
  if(!map)return;
  if(dot)dot.setLatLng([me.lat,me.lon]);else dot=L.circleMarker([me.lat,me.lon],{radius:9,color:'#fff',fillColor:'#06f',fillOpacity:1}).addTo(map);
  if(first){map.setView([me.lat,me.lon],16);search()}
  update();if(Date.now()-moved.sorted>3000){moved.sorted=Date.now();sort()}
  refresh();
}
moved.sorted=0;
function off(message){
  unguide();
  if(watch!=null)navigator.geolocation.clearWatch(watch);
  watch=me=seen=from=null;heading=null;fetched=0;places=[];list.textContent='';
  if(layer)layer.clearLayers();if(dot){dot.remove();dot=null}
  removeEventListener('deviceorientationabsolute',compass);removeEventListener('deviceorientation',compass);
  body.hidden=true;toast.hidden=true;power.textContent='Turn on location';status.textContent=message||'Location is off';
}
power.onclick=async()=>{
  if(watch!=null)return off();
  if(!navigator.geolocation)return off('This browser can’t share a location');
  watch=-1;power.textContent='Turn off location';status.textContent='Finding you…';
  // iPhones ask permission for the compass, and only right after a tap
  try{window.DeviceOrientationEvent?.requestPermission?.().catch(()=>{})}catch(e){}
  try{await load()}catch(e){return off('Couldn’t load the map. Try again.')}
  if(watch!==-1)return;
  body.hidden=false;
  if(!map){map=L.map(holder).setView([0,0],2);layer=L.layerGroup().addTo(map);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'}).addTo(map)}
  map.invalidateSize();
  addEventListener('deviceorientationabsolute',compass);addEventListener('deviceorientation',compass);
  watch=navigator.geolocation.watchPosition(moved,e=>{if(e.code===1)off('Location is blocked. Allow it in your browser’s site settings.');else status.textContent='Waiting for a GPS signal…'},{enableHighAccuracy:true,maximumAge:2000});
};
find.onkeydown=e=>{if(e.key!=='Enter')return;query=find.value.replace(/[^\p{L}\p{N} '-]/gu,'').trim();fetched=0;search()};
all.onclick=()=>{find.value=query='';fetched=0;search()};
unit.onclick=()=>{miles=!miles;try{localStorage.setItem('miles',miles?'1':'0')}catch(e){}update()};
// Waze's own live map, kept on its own screen
const box=el('dialog','','',document.body);box.style.padding='8px';
el('button','chip','Close',box).onclick=()=>{box.close()};
const road=el('div','','',box);box.onclose=()=>road.textContent='';
traffic.onclick=()=>{if(!me)return;const f=el('iframe','','',road);f.src=`https://embed.waze.com/iframe?zoom=15&lat=${me.lat}&lon=${me.lon}&pin=1`;f.title='Waze traffic';f.style.cssText='width:100%;height:65vh;margin-top:8px;border:0';box.showModal()};
setInterval(refresh,10000);update();
})();
