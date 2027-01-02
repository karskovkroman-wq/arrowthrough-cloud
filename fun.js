// Spin the wheel and Tier list, under the game in the Gem tab. Saved on this phone
(()=>{
const el=(tag,cls,text,to)=>{const e=document.createElement(tag);e.className=cls||'';e.textContent=text||'';if(to)to.append(e);return e};
const gem=document.getElementById('gem');if(!gem)return;
el('style','',`#gem{color:#fff;--ink:#fff;--card:#000;color-scheme:dark}#gem iframe{height:85%!important;flex:none}
.fun{margin:24px 0;padding:14px;border:1px solid #fff;border-radius:12px}.fun h2{margin:0 0 12px}.fun button,.fun input:not([type=color]),.fun select{font:inherit;color:#fff;background:#000;border:1px solid #fff;border-radius:22px;padding:9px 14px;margin:0 8px 12px 0;max-width:100%}
.fun .wide{display:block;width:100%;box-sizing:border-box}.thumbs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}.fun .thumbs button{padding:0;margin:0;border-radius:8px;overflow:hidden;width:64px;height:64px;font-size:11px}.thumbs img{width:100%;height:100%;object-fit:cover;display:block}`,document.head);

const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){alert('Couldn’t save. Remove some of your own photos.')}};
const btn=(text,to,fn)=>{const b=el('button','',text,to);b.type='button';b.onclick=fn;return b};
const sure=(text,to,fn)=>{const b=btn(text,to,()=>{if(b.dataset.sure)return fn();b.dataset.sure=1;b.textContent='Tap again to delete';setTimeout(()=>{delete b.dataset.sure;b.textContent=text},3000)});return b};
const field=(hint,to)=>{const i=el('input','wide','',to);i.placeholder=hint;i.setAttribute('aria-label',hint);return i};
const picture=(src,alt,to)=>{const i=el('img','','',to);i.alt=alt;i.referrerPolicy='no-referrer';i.loading='lazy';i.src=src;i.onerror=()=>i.replaceWith(alt);return i};

// pictures stay on the web: only their address is kept
async function images(q){
  const get=u=>fetch(u).then(r=>r.ok?r.json():null).catch(()=>null);
  const [w,o]=await Promise.all([get('https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrlimit=8&prop=pageimages&piprop=thumbnail&pithumbsize=250&pilicense=any&format=json&origin=*&gsrsearch='+encodeURIComponent(q)),
    get('https://api.openverse.org/v1/images/?page_size=10&q='+encodeURIComponent(q))]);
  return [...Object.values(w?.query?.pages||{}).sort((a,b)=>a.index-b.index).map(p=>p.thumbnail?.source),...(o?.results||[]).map(r=>r.thumbnail)].filter(Boolean);
}
// thumbnails to choose from, a pasted link, or your own photo
function chooser(to,q,pick){
  to.textContent='';const grid=el('div','thumbs','Searching pictures…',to);
  images(q).then(list=>{grid.textContent=list.length?'':'No picture found. Paste a link or use your own.';for(const src of list){const b=btn('',grid,()=>pick(src));picture(src,q,b)}});
  const link=field('Or paste an image link',to);link.onchange=()=>{const v=link.value.trim();if(/^https:\/\//i.test(v))pick(v);else alert('Paste a link that starts with https://')};
  const file=el('input','','',to);file.type='file';file.accept='image/*';file.hidden=true;btn('Use my own photo',to,()=>file.click());
  file.onchange=async()=>{const f=file.files[0];if(!f)return;const url=URL.createObjectURL(f),img=new Image();img.src=url;
    try{await img.decode();const k=Math.min(1,240/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);pick(c.toDataURL('image/jpeg',.8))}
    catch(e){alert('Couldn’t open that photo.')}finally{URL.revokeObjectURL(url)}};
  btn('Close pictures',to,()=>to.textContent='');
}

const jump=el('div','fun swipe','',gem);
const wheelBox=el('div','fun swipe','',gem),tierBox=el('div','fun swipe','',gem);
btn('🎡 Spin the wheel',jump,()=>wheelBox.scrollIntoView({behavior:'smooth'}));btn('🏆 Tier list',jump,()=>tierBox.scrollIntoView({behavior:'smooth'}));

// ---------- wheel ----------
(()=>{
  el('h2','','🎡 Spin the wheel',wheelBox);
  const blank=()=>({name:'My wheel',items:[]});let data=load('wheels',{list:[blank()],at:0}),turn=0,busy=false;
  const pick=el('select','wide','',wheelBox),name=field('Wheel name',wheelBox),tools=el('div','','',wheelBox);
  const stage=el('div','','',wheelBox);stage.style.cssText='position:relative;width:min(320px,100%);margin:0 auto 12px';
  el('div','','▼',stage).style.cssText='position:absolute;top:-6px;left:0;right:0;text-align:center;font-size:28px;z-index:1';
  const c=el('canvas','','',stage);c.width=c.height=640;c.style.cssText='position:static;width:100%;height:auto;aspect-ratio:1;z-index:0;pointer-events:none;display:block;transition:transform 4s cubic-bezier(.15,.7,.1,1)';
  const spin=btn('SPIN',wheelBox,()=>{
    const items=now().items;if(busy||items.length<2)return;busy=true;result.textContent='';
    const win=crypto.getRandomValues(new Uint32Array(1))[0]%items.length,part=360/items.length;
    turn+=1800+((270-(win+.5)*part-turn%360)+720)%360;c.style.transform=`rotate(${turn}deg)`;
    setTimeout(()=>{busy=false;el('h2','','🎉 '+items[win].text,result);if(items[win].img)picture(items[win].img,items[win].text,result).style.cssText='max-width:100%;max-height:260px;border-radius:12px'},4100);
  });spin.className='wide';
  const result=el('div','','',wheelBox);result.style.textAlign='center';
  const word=field('Add a choice, like Pizza',wheelBox),choose=el('div','','',wheelBox);
  const now=()=>data.list[data.at],save=()=>store('wheels',data);
  const add=()=>{const text=word.value.trim();if(!text||busy)return;word.value='';const item={text,img:''};now().items.push(item);save();draw();
    chooser(choose,text,src=>{item.img=src;save();draw();choose.textContent=''});
    images(text).then(l=>{if(!item.img&&l[0]){item.img=l[0];save();draw()}})};
  btn('Add choice',wheelBox,add);word.onkeydown=e=>{if(e.key==='Enter')add()};wheelBox.append(choose);
  const list=el('div','','',wheelBox);
  function draw(){
    pick.textContent='';data.list.forEach((w,i)=>el('option','',w.name||'Untitled wheel',pick).value=i);pick.value=data.at;name.value=now().name;
    const x=c.getContext('2d'),items=now().items,n=items.length||1;x.clearRect(0,0,640,640);
    for(let i=0;i<n;i++){const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n;x.beginPath();x.moveTo(320,320);x.arc(320,320,310,a,b);x.fillStyle=items.length?`hsl(${i*360/n} 70% 45%)`:'#333';x.fill();x.strokeStyle='#fff';x.lineWidth=3;x.stroke();
      if(items[i]){x.save();x.translate(320,320);x.rotate((a+b)/2);x.fillStyle='#fff';x.font='bold '+Math.max(16,Math.min(34,300/n+12))+'px sans-serif';x.textAlign='right';x.textBaseline='middle';x.fillText(items[i].text.slice(0,16),290,0);x.restore()}}
    list.textContent='';items.forEach((it,i)=>{const row=el('div','','',list);row.style.cssText='display:flex;align-items:center;gap:10px';
      if(it.img)picture(it.img,'',row).style.cssText='width:44px;height:44px;object-fit:cover;border-radius:8px';el('span','',it.text,row).style.flex='1';
      btn('Picture',row,()=>chooser(choose,it.text,src=>{it.img=src;save();draw();choose.textContent=''}));btn('✕',row,()=>{if(busy)return;items.splice(i,1);save();draw()}).setAttribute('aria-label','Remove '+it.text)});
    if(items.length<2)el('p','','Add at least 2 choices to spin.',list);
  }
  pick.onchange=()=>{data.at=+pick.value;result.textContent=choose.textContent='';save();draw()};
  name.onchange=()=>{now().name=name.value.trim();save();draw()};
  btn('New wheel',tools,()=>{data.at=data.list.push(blank())-1;result.textContent=choose.textContent='';save();draw()});
  sure('Delete wheel',tools,()=>{data.list.splice(data.at,1);if(!data.list.length)data.list=[blank()];data.at=0;result.textContent=choose.textContent='';save();draw()});
  draw();
})();

// ---------- tier list ----------
(()=>{
  el('h2','','🏆 Tier list',tierBox);
  el('p','','Search a picture and tap it to add. Then tap a picture and tap a rank to move it. Rank names and colours can be changed.',tierBox);
  const fresh=()=>({rows:[['S','#ff7f7f'],['A','#ffbf7f'],['B','#ffdf7f'],['C','#ffff7f'],['D','#7fff7f']].map(([name,color])=>({name,color,items:[]})),pool:[]});
  let data=load('tiers',fresh()),held=null;
  const save=()=>store('tiers',data),board=el('div','','',tierBox),tools=el('div','','',tierBox),word=field('Search a picture',tierBox),choose=el('div','','',tierBox);
  const search=()=>{const q=word.value.trim();if(q)chooser(choose,q,src=>{data.pool.push({img:src,text:q});save();draw()})};
  btn('Search',tierBox,search);word.onkeydown=e=>{if(e.key==='Enter')search()};tierBox.append(choose);
  const all=()=>[...data.rows.map(r=>r.items),data.pool];
  const move=to=>{if(!held)return;for(const l of all()){const i=l.indexOf(held);if(i>=0)l.splice(i,1)}to.push(held);held=null;save();draw()};
  function tiles(items,to){to.className='thumbs';to.style.cssText='flex:1;min-height:72px;margin:0;padding:4px;align-content:flex-start';
    to.onclick=()=>move(items);
    for(const it of items){const b=btn('',to,e=>{e.stopPropagation();held=held===it?null:it;draw()});picture(it.img,it.text,b);if(held===it)b.style.outline='4px solid #2bb8f5'}}
  function draw(){
    board.textContent='';
    for(const row of data.rows){const r=el('div','','',board);r.style.cssText='display:flex;border:1px solid #555;margin-bottom:4px';
      const side=el('div','','',r);side.style.cssText='width:72px;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:'+row.color;
      const label=el('input','',null,side);label.value=row.name;label.setAttribute('aria-label','Rank name');label.style.cssText='width:64px;margin:0;padding:4px;text-align:center;background:transparent;color:#000;border:0;font-weight:bold;font-size:20px';label.onchange=()=>{row.name=label.value;save()};
      const colour=el('input','','',side);colour.type='color';colour.value=row.color;colour.setAttribute('aria-label','Rank colour');colour.style.cssText='width:36px;height:22px;border:0;padding:0;background:none';colour.onchange=()=>{row.color=colour.value;save();draw()};
      tiles(row.items,el('div','','',r));}
    el('p','',data.pool.length?'Not ranked yet:':'Pictures you add appear here.',board);
    const pool=el('div','','',board);tiles(data.pool,pool);pool.style.border='1px dashed #fff';pool.style.marginBottom='12px';
    if(held)btn('Remove this picture',board,()=>{for(const l of all()){const i=l.indexOf(held);if(i>=0)l.splice(i,1)}held=null;save();draw()});
  }
  btn('Add rank',tools,()=>{data.rows.push({name:'New',color:'#7fbfff',items:[]});save();draw()});
  btn('Remove last rank',tools,()=>{if(data.rows.length<2)return;data.pool.push(...data.rows.pop().items);save();draw()});
  sure('Clear tier list',tools,()=>{data=fresh();held=null;save();draw()});
  draw();
})();
})();
