// My notes: text and photos kept on this phone only, and saved as PDF without leaving the site
(()=>{
const el=(tag,cls,text,to)=>{const e=document.createElement(tag);e.className=cls||'';e.textContent=text||'';if(to)to.append(e);return e};
const page=document.getElementById('time');if(!page)return;
const d=el('details','box note','');el('summary','','📝 My notes',d).style.cursor='pointer';
const before=[...page.querySelectorAll('details')].find(x=>x.textContent.includes('Photo info cleaner'));
before?before.before(d):page.append(d);
const box=el('div','','',d);

let db,notes=[],note,timer;
const open=()=>new Promise((ok,no)=>{const r=indexedDB.open('arrow-notes',1);r.onupgradeneeded=()=>r.result.createObjectStore('notes',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=(mode,fn)=>new Promise((ok,no)=>{const t=db.transaction('notes',mode),r=fn(t.objectStore('notes'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)});

el('p','note','Only you, on this phone, can see these. Clearing browser data deletes them, so save a PDF or photo of anything important.',box);
const pick=el('select','chip w','',box),bar=el('div','','',box),title=el('input','chip w','',box),blocks=el('div','','',box),adds=el('div','','',box),status=el('p','note','Loading…',box);
pick.setAttribute('aria-label','Choose a note');pick.style.marginBottom='16px';bar.style.marginBottom='12px';title.style.marginBottom='8px';adds.style.marginTop='16px';title.placeholder='Title';title.setAttribute('aria-label','Title');
const btn=(text,to,fn)=>{const b=el('button','chip',text,to);b.type='button';b.style.margin='0 12px 14px 0';b.onclick=fn;return b};
// tap twice to delete
const danger=(text,to,fn)=>{const b=btn(text,to,()=>{if(b.dataset.sure)return fn();b.dataset.sure=1;b.textContent='Tap again to delete';setTimeout(()=>{delete b.dataset.sure;b.textContent=text},3000)});return b};

async function save(){clearTimeout(timer);if(!db||!note)return;try{await tx('readwrite',s=>s.put(note));status.textContent='Saved on this phone'}catch(e){status.textContent='Couldn’t save. Your phone storage may be full.'}}
const later=()=>{status.textContent='Saving…';clearTimeout(timer);timer=setTimeout(save,500)};
addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});

function names(){pick.textContent='';for(const n of notes){const o=el('option','',n.title||'Untitled note',pick);o.value=n.id}pick.value=note.id}
const grow=t=>{t.style.height='auto';if(t.scrollHeight)t.style.height=t.scrollHeight+4+'px'};
function draw(){
  names();title.value=note.title;blocks.textContent='';
  note.blocks.forEach((b,i)=>{
    const w=el('div','','',blocks);w.style.margin='12px 0';
    if(b.img){const p=el('img','','',w);p.src=b.img;p.alt='Photo in your note';p.style.cssText='width:100%;height:auto;border-radius:8px'}
    const t=el('textarea','',b.v,w);t.value=b.v;t.rows=b.img?2:5;t.placeholder=b.img?'Write under this photo…':'Write here…';
    t.style.cssText='width:100%;box-sizing:border-box;padding:12px;font:inherit;background:transparent;color:inherit;border:1px solid;border-radius:12px;margin:6px 0 14px';
    t.oninput=()=>{b.v=t.value;grow(t);later()};requestAnimationFrame(()=>grow(t));
    danger(b.img?'Remove photo':'Remove text',w,()=>{note.blocks.splice(i,1);draw();later()});
  });
}
d.addEventListener('toggle',()=>{if(d.open)blocks.querySelectorAll('textarea').forEach(grow)});
const fresh=()=>{note={id:Date.now(),title:'',blocks:[{v:''}]};notes.push(note);draw();save()};
title.oninput=()=>{note.title=title.value;pick.selectedOptions[0].textContent=title.value||'Untitled note';later()};
pick.onchange=()=>{save();note=notes.find(n=>n.id===+pick.value);draw()};

const file=el('input','','',box);file.type='file';file.accept='image/*';file.multiple=true;file.hidden=true;
file.onchange=async()=>{
  const target=note,files=[...file.files];file.value='';
  for(const f of files){
    const url=URL.createObjectURL(f),img=new Image();img.src=url;
    try{await img.decode();const k=Math.min(1,1600/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*k;c.height=img.height*k;
      const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);
      target.blocks.push({img:c.toDataURL('image/jpeg',.85),v:''});
    }catch(e){status.textContent='Couldn’t open one photo.'}finally{URL.revokeObjectURL(url)}
  }
  if(target===note)draw();await tx('readwrite',s=>s.put(target)).catch(()=>status.textContent='Couldn’t save. Your phone storage may be full.');
};

// A4 pages are drawn as pictures, so every language and emoji shows
async function pictures(n,crop){
  const W=1240,H=1754,M=90,pages=[],c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');let y,used;
  const blank=()=>{x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#111';y=M;used=false};
  const flush=()=>{let out=c;if(crop&&y+M<H){out=document.createElement('canvas');out.width=W;out.height=y+M;out.getContext('2d').drawImage(c,0,0)}pages.push(out.toDataURL('image/jpeg',.9));blank()};
  const line=(s,size,bold)=>{if(y+size*1.45>H-M)flush();x.font=(bold?'bold ':'')+size+'px sans-serif';x.fillText(s,M,y+size);y+=size*1.45;used=true};
  const write=(text,size,bold)=>{
    x.font=(bold?'bold ':'')+size+'px sans-serif';
    for(const para of text.split('\n')){let row='';
      for(let word of para.split(/(?<= )/)){
        x.font=(bold?'bold ':'')+size+'px sans-serif';
        if(x.measureText(row+word).width<=W-2*M){row+=word;continue}
        if(row){line(row,size,bold);row=''}
        x.font=(bold?'bold ':'')+size+'px sans-serif';
        for(const ch of word){if(x.measureText(row+ch).width>W-2*M){line(row,size,bold);row=''}row+=ch}
      }
      line(row,size,bold);
    }
  };
  blank();write(n.title||'My note',44,true);y+=20;
  for(const b of n.blocks){
    if(b.img){const img=new Image();img.src=b.img;await img.decode();const k=Math.min((W-2*M)/img.width,1100/img.height),h=img.height*k;
      if(y+h>H-M&&used)flush();x.drawImage(img,M,y,img.width*k,h);y+=h+16;used=true}
    if(b.v){write(b.v,28);y+=20}
  }
  if(used||!pages.length)flush();
  return pages;
}
async function pdf(n){
  const W=1240,H=1754,pages=(await pictures(n)).map(u=>atob(u.split(',')[1]));
  const parts=['%PDF-1.4\n'],at=[];let size=parts[0].length;
  const push=s=>{parts.push(s);size+=s.length};
  const obj=(id,body)=>{at[id]=size;push(id+' 0 obj\n');push(body);push('\nendobj\n')};
  obj(1,'<</Type/Catalog/Pages 2 0 R>>');
  obj(2,`<</Type/Pages/Count ${pages.length}/Kids[${pages.map((p,i)=>3+i*3+' 0 R').join(' ')}]>>`);
  pages.forEach((jpg,i)=>{const id=3+i*3,cmd='q 595 0 0 842 0 0 cm /P Do Q';
    obj(id,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</P ${id+2} 0 R>>>>/Contents ${id+1} 0 R>>`);
    obj(id+1,`<</Length ${cmd.length}>>stream\n${cmd}\nendstream`);
    obj(id+2,`<</Type/XObject/Subtype/Image/Width ${W}/Height ${H}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>stream\n${jpg}\nendstream`)});
  const start=size,count=3+pages.length*3;
  push(`xref\n0 ${count}\n0000000000 65535 f \n`+at.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size ${count}/Root 1 0 R>>\nstartxref\n${start}\n%%EOF`);
  return new Blob(parts.map(s=>Uint8Array.from(s,ch=>ch.charCodeAt(0))),{type:'application/pdf'});
}

open().then(async r=>{
  db=r;notes=await tx('readonly',s=>s.getAll());navigator.storage?.persist?.();
  btn('➕ New note',bar,()=>{save();fresh()});
  danger('Delete note',bar,async()=>{clearTimeout(timer);await tx('readwrite',s=>s.delete(note.id));notes=notes.filter(n=>n!==note);if(notes.length){note=notes.at(-1);draw()}else fresh()});
  btn('Add text',adds,()=>{note.blocks.push({v:''});draw();later()});
  btn('🖼️ Add photo',adds,()=>file.click());
  const make=btn('📄 Save as PDF',adds,async()=>{
    make.disabled=true;status.textContent='Making your PDF…';
    try{const a=document.createElement('a');a.href=URL.createObjectURL(await pdf(note));a.download=(note.title.replace(/[\\/:*?"<>|]/g,'').trim()||'my-note')+'.pdf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);status.textContent='PDF saved. Check your Downloads.'}
    catch(e){status.textContent='Couldn’t make the PDF. Try fewer photos in one note.'}
    make.disabled=false;
  });
  const shots=el('div','','',box);
  const photo=btn('📸 Save as photo',adds,async()=>{
    photo.disabled=true;status.textContent='Making your photo…';shots.textContent='';
    try{const urls=await pictures(note,true),name=note.title.replace(/[\\/:*?"<>|]/g,'').trim()||'my-note';
      const links=urls.map((u,i)=>{const a=el('a','chip',urls.length>1?'⬇ Save photo '+(i+1):'⬇ Save photo',shots);a.href=u;a.download=name+(urls.length>1?'-'+(i+1):'')+'.jpg';a.style.cssText='display:inline-block;margin:0 10px 10px 0';return a});
      if(links.length===1){links[0].click();status.textContent='Photo saved. Check your Downloads.'}else status.textContent='Your note is long: tap each photo to save it.'}
    catch(e){status.textContent='Couldn’t make the photo.'}
    photo.disabled=false;
  });
  pick.addEventListener('change',()=>shots.textContent='');
  status.textContent='';
  if(notes.length){note=notes.at(-1);draw()}else fresh();
}).catch(()=>status.textContent='This browser can’t save notes. Open the site in Chrome, not in private mode.');
})();
