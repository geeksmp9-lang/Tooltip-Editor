import React,{useState,useEffect,useMemo,useRef,useDeferredValue} from 'react';
import {createRoot} from 'react-dom/client';
import {DEFAULT,PRESETS,effectsForLayer,orderedKeys,keyStrength,TITLE_EFFECTS,FONTS,PATTERNS,BORDERS,EASINGS,loreFor,scalingFor,clone,normalize,validate,loadDesignAssets,createPreviewRenderer,previewAnimated,command,pack,imageData} from './engine.js';
import './style.css';
import {readLibrary,saveLibrary} from './storage.js';

const download=(blob,name)=>{const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
const readAsset=(file,label,limit)=>new Promise((res,rej)=>{if(file.size>limit*1024*1024){rej(Error(label+' exceeds '+limit+' MiB'));return}const reader=new FileReader();reader.onload=()=>res(String(reader.result).split(',')[1]);reader.onerror=()=>rej(Error('Could not read '+label));reader.readAsDataURL(file)});
const labelize=s=>s.replaceAll('_',' ');
const safeName=d=>d.style.split(':').at(-1).replaceAll('/','-');
function Icon({name,size=18}){const paths={plus:'M12 5v14M5 12h14',up:'m6 14 6-6 6 6',down:'m6 10 6 6 6-6',x:'m6 6 12 12M18 6 6 18',play:'m8 5 12 7-12 7z',pause:'M9 5v14M15 5v14',copy:'M8 8h12v12H8zM16 8V4H4v12h4',download:'M12 3v12m-5-5 5 5 5-5M5 17v4h14v-4',upload:'M12 16V4m-5 5 5-5 5 5M5 17v4h14v-4',reset:'M4 10a8 8 0 1 1 2 8M4 4v6h6',layers:'m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5',check:'m5 12 4 4L19 6',menu:'M4 6h16M4 12h16M4 18h16'};return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={paths[name]||paths.plus}/></svg>}
function Field({label,value,onChange,type='text',...rest}){return <label className="field"><span>{label}</span><input {...rest} type={type} value={value} onChange={e=>onChange(type==='number'||type==='range'?Number(e.target.value):e.target.value)}/></label>}
function Select({label,value,onChange,options,legacyValue}){return <label className="field"><span>{label}</span><select value={value} onChange={e=>onChange(e.target.value)}>{options.map(o=><option key={o} value={o}>{o===legacyValue?o+' (legacy)':o}</option>)}</select></label>}
function PresetSelect({label,value,onChange,options}){
 const [query,setQuery]=useState('');
 const matches=options.filter(option=>option.toLowerCase().includes(query.trim().toLowerCase()));
 const visible=matches.includes(value)?matches:[value,...matches];
 return <><Field label={'Search '+label.toLowerCase()} value={query} onChange={setQuery}/><Select label={label} value={value} onChange={onChange} options={visible}/></>;
}

function LayerEffectSelect({layer,overlay=false,primary='None',value,onChange}){
 const options=effectsForLayer(layer,overlay,primary),legacy=!!value&&!options.includes(value);
 return <Select label={overlay?'Overlay effect':layer==='frame'?'Border effect':'Background effect'} value={value} onChange={onChange} options={legacy?[...options,value]:options} legacyValue={legacy?value:undefined}/>;
}
function Color({label,value,onChange}){return <label className="colorfield"><span>{label}</span><div><input aria-label={label} type="color" value={value} onChange={e=>onChange(e.target.value)}/><code>{value.toUpperCase()}</code></div></label>}
function Upload({label,onFile,accept='.png',clear,onClear}){return <div className="upload"><label className="subbutton"><Icon name="upload" size={14}/>{label}<input type="file" accept={accept} onChange={e=>{const file=e.target.files?.[0];if(file)onFile(file);e.target.value=''}}/></label>{clear&&<button title="Remove imported asset" className="icon-button" onClick={onClear}><Icon name="x" size={15}/></button>}</div>}
const makeRecord=(design,extra={})=>({id:crypto.randomUUID(),design:clone(design),asciiData:'',shader:'',...extra});
function initialLibrary(){
 let design=clone(DEFAULT);
 try{const old=JSON.parse(localStorage.getItem('geeksmp-tooltip-studio-v1')||'null');if(old&&typeof old==='object'&&!Array.isArray(old))design={...design,...old}}catch{}
 const record=makeRecord(design);return {selected:record.id,designs:[record]};
}
function StrengthTimeline({design,frame,frameCount,seek,onChange}){
 const [lane,setLane]=useState('Shared'),[selected,setSelected]=useState(null);
 const field={Shared:'animation_keys',Background:'background_keys',Border:'frame_keys'}[lane];
 const keys=orderedKeys(design[field]??[]);
 const current=keys.find(key=>+key[0]===selected);
 const playhead=Math.floor(Math.min(frame,frameCount-1)*100/frameCount);
 const visibleKeys=keys.length||lane==='Shared'?keys:orderedKeys(design.animation_keys??[]);
 const save=next=>onChange({[field]:orderedKeys(next)});
 function select(position){
  setSelected(position);
  seek(Math.min(frameCount-1,Math.round(position*frameCount/100)));
 }
 function add(){
  seek(frame);
  if(keys.some(key=>+key[0]===playhead)){setSelected(playhead);return}
  const strength=Math.round(keyStrength(visibleKeys,playhead/100,design.animation_easing)*100);
  save([...keys,[playhead,strength]]);
  setSelected(playhead);
 }
 function revise(position,value,curve){
  const time=Math.max(0,Math.min(99,Math.round(position)));
  if(time!==selected&&keys.some(key=>+key[0]===time))return;
  const level=Math.max(0,Math.min(100,Math.round(value)));
  save(keys.map(key=>+key[0]===selected?(curve?[time,level,curve]:[time,level]):key));
  if(time!==selected)select(time);
 }
 return <div className="strength-timeline">
  <div className="section-heading"><h3>Strength keyframes</h3><button className="subbutton" onClick={add}>Add at playhead</button></div>
  <div className="pair"><Select label="Track" value={lane} options={['Shared','Background','Border']} onChange={v=>{setLane(v);setSelected(null)}}/>
   <Select label="Default easing" value={design.animation_easing} options={EASINGS} onChange={v=>onChange({animation_easing:v})}/></div>
  <div className="key-track" aria-label={lane+' keyframes'}>
   <span className="key-playhead" style={{left:playhead+'%'}}/>
   {keys.map(([position,value])=><button key={position} className="key-marker" type="button" aria-pressed={selected===+position} aria-label={position+' percent, strength '+value+' percent'} style={{left:position+'%'}} onClick={()=>select(+position)}/>)}
  </div>
  <small>{keys.length?playhead+'% through loop':lane==='Shared'?'No keys. Uses full strength.':'Uses Shared until this track has a key.'}</small>
  {current&&<><div className="pair">
   <Field label="Position (%)" type="number" min={0} max={99} value={current[0]} onChange={v=>revise(v,current[1],current[2])}/>
   <Field label="Strength (%)" type="number" min={0} max={100} value={current[1]} onChange={v=>revise(current[0],v,current[2])}/>
  </div><div className="section-heading">
   <Select label="Easing to next key" value={current[2]??'Default'} options={['Default',...EASINGS]} onChange={v=>revise(current[0],current[1],v==='Default'?null:v)}/>
   <button className="subbutton" onClick={()=>{save(keys.filter(key=>+key[0]!==selected));setSelected(null)}}>Delete key</button>
  </div></>}
 </div>;
}
function PreviewPane({design,assets,ascii,onAscii,clearAscii,assetError,onChange}){
 const d=useDeferredValue(design),[frame,setFrame]=useState(0),[playing,setPlaying]=useState(true),[zoom,setZoom]=useState(3),[eco,setEco]=useState(()=>{try{return localStorage.getItem('tooltip-preview-eco')==='true'}catch{return false}}),[renderError,setRenderError]=useState(''),[visible,setVisible]=useState(!document.hidden),[inView,setInView]=useState(true);
 const target=useRef(null),stageRef=useRef(null),frameCount=Math.max(2,Math.min(64,Math.floor(+d.animation_frames)||2)),frameMs=Math.max(50,(+d.frame_ticks||1)*50);
 const active=previewAnimated(d);
 const prepared=useMemo(()=>{try{return {renderer:createPreviewRenderer(d,assets,ascii),error:''}}catch(e){return {renderer:null,error:e.message}}},[d,assets,ascii]);
 useEffect(()=>{try{localStorage.setItem('tooltip-preview-eco',String(eco))}catch{}},[eco]);
 useEffect(()=>{const change=()=>setVisible(!document.hidden);document.addEventListener('visibilitychange',change);return()=>document.removeEventListener('visibilitychange',change)},[]);
 useEffect(()=>{if(typeof IntersectionObserver==='undefined'||!stageRef.current)return;const observer=new IntersectionObserver(entries=>setInView(entries[0].isIntersecting));observer.observe(stageRef.current);return()=>observer.disconnect()},[]);
 useEffect(()=>{if(!playing||!active||!visible||!inView)return;
  // Advance according to elapsed time: eco mode samples fewer frames without slowing the loop.
  let then=performance.now(),remainder=0;
  const timer=setInterval(()=>{const now=performance.now();remainder+=now-then;then=now;const steps=Math.floor(remainder/frameMs);if(steps){remainder-=steps*frameMs;setFrame(f=>(f+steps)%frameCount)}},eco?Math.max(125,frameMs):frameMs);
  return()=>clearInterval(timer)
 },[playing,active,visible,inView,frameCount,frameMs,eco]);
 useEffect(()=>{if(!visible||!inView)return;const c=target.current;if(!c)return;if(prepared.error){setRenderError(prepared.error);return}
  const raf=requestAnimationFrame(()=>{try{const p=prepared.renderer.render(Math.min(frame,frameCount-1));if(c.width!==p.width)c.width=p.width;if(c.height!==p.height)c.height=p.height;const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.drawImage(p,0,0);c.style.width=(p.width*zoom)+'px';c.style.height=(p.height*zoom)+'px';setRenderError('')}catch(e){setRenderError(e.message)}});
  return()=>cancelAnimationFrame(raf)
 },[prepared,frame,frameCount,zoom,visible,inView]);
 return <><div className="preview-toolbar"><div><div className="kicker">LIVE PREVIEW</div><h2>{d.title||'Untitled'}</h2></div><div className="preview-controls"><label className="eco-mode"><input type="checkbox" checked={eco} onChange={e=>setEco(e.target.checked)}/> Eco preview</label><div className="zoom"><button onClick={()=>setZoom(z=>Math.max(1,z-1))}>-</button><span>{zoom*100}%</span><button onClick={()=>setZoom(z=>Math.min(5,z+1))}>+</button></div></div></div>
 <div className="stage" ref={stageRef}><div className="stage-grid"></div><div className="canvas-wrap"><canvas ref={target} /></div>{(renderError||assetError)&&<div className="preview-error">{renderError||assetError}</div>}<div className="stage-caption"><span className="dot"/> {ascii?'Minecraft bitmap font':'Approximate preview font'}<Upload label="Load ascii.png" onFile={onAscii} clear={!!ascii} onClear={clearAscii}/></div></div>
 <div className="timeline"><div className="timeline-head"><button className="play" title={playing?'Pause':'Play'} onClick={()=>setPlaying(v=>!v)}><Icon name={playing?'pause':'play'} size={19}/></button><div><strong>Animation</strong><small>{Math.min(Math.max(0,frame),frameCount-1)+1} / {d.animation_frames} frames � {(d.animation_frames*d.frame_ticks/20).toFixed(1)}s loop</small></div><button className="icon-button" title="Restart animation" onClick={()=>setFrame(0)}><Icon name="reset"/></button></div><input className="scrub" aria-label="Timeline frame" type="range" min={0} max={Math.max(1,d.animation_frames-1)} value={Math.min(frame,frameCount-1)} onChange={e=>{setPlaying(false);setFrame(+e.target.value)}}/><div className="track"><span>BACKGROUND</span><div className="track-bar">{d.background_effect}{d.background_secondary&&d.background_secondary!=='None'?' + '+d.background_secondary:''}</div></div><div className="track"><span>BORDER</span><div className="track-bar border-track">{d.frame_effect}{d.frame_secondary&&d.frame_secondary!=='None'?' + '+d.frame_secondary:''}</div></div><div className="track"><span>TITLE</span><div className="track-bar title-track">{d.title_effect}</div></div><StrengthTimeline design={design} frame={frame} frameCount={frameCount} seek={i=>{setPlaying(false);setFrame(i)}} onChange={onChange}/></div>
</>
}
function App(){
 const [library,setLibrary]=useState(initialLibrary),[ready,setReady]=useState(false),[saveState,setSaveState]=useState('Loading library.'),[storageOK,setStorageOK]=useState(false);
 const record=library.designs.find(x=>x.id===library.selected)||library.designs[0],d=record.design,shader=record.shader;
 const patchRecord=patch=>setLibrary(prev=>({...prev,designs:prev.designs.map(r=>r.id===prev.selected?{...r,...patch}:r)}));
 const setD=next=>setLibrary(prev=>({...prev,designs:prev.designs.map(r=>r.id===prev.selected?{...r,design:typeof next==='function'?next(r.design):next}:r)}));
 const setShader=shader=>patchRecord({shader});
 const [tab,setTab]=useState('Content'),[assets,setAssets]=useState({}),[ascii,setAscii]=useState(null),[status,setStatus]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false),[cmd,setCmd]=useState(''),[previewError,setPreviewError]=useState('');
 const jsonInput=useRef(null),backupInput=useRef(null),saveRevision=useRef(0);
 useEffect(()=>{let live=true;readLibrary().then(saved=>{if(!live)return;if(saved?.designs?.length&&saved.designs.some(x=>x.id===saved.selected))setLibrary(saved);setStorageOK(true);setReady(true)}).catch(e=>{if(live){setSaveState('Storage unavailable: '+e.message);setReady(true)}});return()=>{live=false}},[]);
 useEffect(()=>{if(!ready||!storageOK)return;const revision=++saveRevision.current;setSaveState('Saving.');saveLibrary(library).then(()=>{if(revision===saveRevision.current)setSaveState('Saved on this device')}).catch(e=>{if(revision===saveRevision.current)setSaveState('Not saved: '+e.message)})},[library,ready,storageOK]);
 useEffect(()=>{let live=true;setAscii(null);if(record.asciiData)imageData(record.asciiData).then(im=>{if(live)setAscii(im)}).catch(()=>{});return()=>{live=false}},[record.asciiData]);
 function addDesign(design,extra={}){const r=makeRecord(design,extra);setLibrary(prev=>({...prev,selected:r.id,designs:[...prev.designs,r]}));setError('')}
 function openDesign(id){setLibrary(prev=>({...prev,selected:id}));setError('');setStatus('')}
 function removeDesign(){if(!confirm('Delete this saved design? Export a file first if you want a backup.'))return;setLibrary(prev=>{let designs=prev.designs.filter(r=>r.id!==prev.selected);if(!designs.length)designs=[makeRecord(DEFAULT)];return {selected:designs[0].id,designs}});}
 function backupLibrary(){download(new Blob([JSON.stringify({format:'geeksmp-tooltip-library-v1',...library},null,2)],{type:'application/json'}),'geeksmp-tooltip-library.json');setStatus('Library backup downloaded')}
 async function restoreLibrary(file){try{const raw=JSON.parse(await file.text());if(raw.format!=='geeksmp-tooltip-library-v1'||!Array.isArray(raw.designs)||!raw.designs.length||raw.designs.length>500)throw Error('Invalid library backup');const restored=raw.designs.map(r=>{if(!r.design||typeof r.design!=='object'||Array.isArray(r.design))throw Error('Invalid design in backup');return makeRecord({...clone(DEFAULT),...r.design},{asciiData:typeof r.asciiData==='string'?r.asciiData:'',shader:typeof r.shader==='string'?r.shader:''})});setLibrary(prev=>({...prev,selected:restored[0].id,designs:[...prev.designs,...restored]}));setStatus('Library backup imported (existing designs kept)')}catch(e){setError(e.message)}}

 const update=(patch)=>{setD(prev=>{if(Object.hasOwn(patch,'lore')&&prev.active_lore_variant){const {lore,...rest}=patch;return {...prev,...rest,lore_variants:(prev.lore_variants??[]).map(v=>v.id===prev.active_lore_variant?{...v,lore}:v)}}return {...prev,...patch}});setError('');setStatus('')};
 const change=k=>v=>update({[k]:v});
 const designKey=JSON.stringify([d.custom_background,d.custom_frame,d.background_strip,d.frame_strip,d.custom_font_png,d.custom_font_chars,d.font,d.custom_font_ttf]);
 useEffect(()=>{let live=true;loadDesignAssets(d).then(a=>{if(live){setAssets(a);setPreviewError('')}}).catch(e=>{if(live)setPreviewError(e.message)});return()=>{live=false}},[designKey]);
 useEffect(()=>{let cancel=false;command(d,assets).then(s=>{if(!cancel)setCmd(s)}).catch(()=>{if(!cancel)setCmd('')});return()=>{cancel=true}},[d,assets]);
 async function importJson(file){try{if(file.size>20*1024*1024)throw Error('Design file is too large');const v=normalize(JSON.parse(await file.text()));await loadDesignAssets(v);addDesign(v);setStatus('Design imported');setError('')}catch(e){setError(e.message)}}
 async function importTTF(file){
  try{
   const custom_font_ttf=await readAsset(file,'TTF',2);
   await loadDesignAssets({font:'Custom TTF',custom_font_ttf});
   update({custom_font_ttf});
   setError('');
   setStatus('TTF font loaded');
  }catch(e){setError(e.message)}
 }
 async function importPNG(k,file){try{const b64=await readAsset(file,'PNG',8),im=await imageData(b64);if(k==='ascii'){if(im.width%16||im.height%16||im.width>1024||im.height>1024)throw Error('Expected a 16x16-grid ascii.png');patchRecord({asciiData:b64});setStatus('Minecraft preview font loaded');return}if(k!=='custom_font_png'&&(im.width!==100||(k.endsWith('_strip')?(im.height%100||im.height<200||im.height>6400):im.height!==100)))throw Error('Expected a 100x100 sprite or 100px-wide animation strip');update({[k]:b64});setStatus('Image loaded')}catch(e){setError(e.message)}}
 function loadPreset(name){if(!PRESETS[name])return;addDesign(PRESETS[name]);setStatus('New design from preset')}
 function setLore(i,patch){update({lore:loreFor(d).map((r,n)=>n===i?{...r,...patch}:r)})}
 function moveLore(i,delta){const j=i+delta;if(j<0||j>=loreFor(d).length)return;const next=clone(loreFor(d));[next[i],next[j]]=[next[j],next[i]];update({lore:next})}
 function addLoreVariant(){const variants=d.lore_variants??[];if(variants.length>=24)return;const id=crypto.randomUUID();update({lore_variants:[...variants,{id,name:'State '+(variants.length+1),lore:clone(loreFor(d))}],active_lore_variant:id})}
 function removeLoreVariant(){if(!d.active_lore_variant)return;if(!confirm('Delete this lore variant?'))return;update({lore_variants:(d.lore_variants??[]).filter(v=>v.id!==d.active_lore_variant),active_lore_variant:''})}
 async function exportLoreVariants(){try{validate(d);const a=await loadDesignAssets(d);const variants=[{id:'',name:'Default',lore:d.lore},...(d.lore_variants??[])];const states=await Promise.all(variants.map(async v=>({name:v.name,lore:v.lore,command:await command({...d,active_lore_variant:v.id},a)})));download(new Blob([JSON.stringify({style:d.style,states},null,2)],{type:'application/json'}),safeName(d)+'-lore-states.json');setStatus('Lore states exported')}catch(e){setError(e.message)}}
 function saveDesign(){try{validate(d);download(new Blob([JSON.stringify(d,null,2)],{type:'application/json'}),safeName(d)+'.tooltip.json');setStatus('Design saved')}catch(e){setError(e.message)}}
 async function exportPack(){setError('');setBusy(true);try{validate(d);const a=await loadDesignAssets(d),blob=await pack(d,a,shader);download(blob,safeName(d)+'-resource-pack.zip');setStatus('Resource pack exported')}catch(e){setError(e.message)}finally{setBusy(false)}}
 async function copyCommand(){try{if(!cmd)throw Error('Check your design fields first');if(d.title_effect!=='None'&&d.text_amplitude>0&&!shader)throw Error('Import text.vsh before copying an animated title command');await navigator.clipboard.writeText(cmd);setStatus('Command copied')}catch(e){setError(e.message)}}
 const scalingControls=layer=>{const scale=scalingFor(d,layer);return <div className="scaling-controls"><h3>Nine-slice scaling</h3><Field label="Border width (px)" type="number" min={1} max={49} value={d[layer+'_slice']??scale.border} onChange={change(layer+'_slice')}/><Select label="Interior scaling" value={scale.stretch?'Stretch':'Tile'} onChange={v=>update({[layer+'_stretch']:v==='Stretch'})} options={['Tile','Stretch']}/></div>};
 const glyphControls=layer=><div className="scaling-controls"><h3>Glyph scroll</h3><Field label="Glyph sequence" value={d[layer+'_glyph_text']??'0123456789'} maxLength={64} onChange={change(layer+'_glyph_text')}/><div className="pair"><Color label="Glyph color" value={d[layer+'_glyph_color']??'#ff3030'} onChange={change(layer+'_glyph_color')}/><Select label="Direction" value={d[layer+'_glyph_direction']??'Up'} onChange={change(layer+'_glyph_direction')} options={['Up','Down']}/></div><div className="pair"><Field label="Glyph size" type="number" min={1} max={3} value={d[layer+'_glyph_scale']??1} onChange={change(layer+'_glyph_scale')}/><Field label={'Glyph opacity '+(d[layer+'_glyph_opacity']??35)+'%'} type="range" min={0} max={100} value={d[layer+'_glyph_opacity']??35} onChange={change(layer+'_glyph_opacity')}/></div></div>;
 const colors=keys=><div className="colors">{keys.map(([key,label])=><Color key={key} label={label} value={d[key]} onChange={change(key)}/>)}</div>;
 const typePanels=tab==='Content'?<>
  <section><h3>Item identity</h3><Field label="Title" value={d.title} onChange={change('title')} maxLength={80}/><Field label="Tooltip style ID" value={d.style} onChange={change('style')}/><div className="pair"><Field label="Base item" value={d.item} onChange={change('item')}/><Field label="Item model (optional)" value={d.model} onChange={change('model')}/></div></section>
  <section><div className="section-heading"><h3>Lore</h3><button className="subbutton" disabled={loreFor(d).length>=64} onClick={()=>update({lore:[...loreFor(d),{text:'',color:'#d4c8bc',italic:false,bold:false}]})}><Icon name="plus" size={14}/>Add line</button></div>
   <div className="lore-variants"><label className="field"><span>Lore state</span><select value={d.active_lore_variant??''} onChange={e=>update({active_lore_variant:e.target.value})}><option value="">Default</option>{(d.lore_variants??[]).map(v=><option key={v.id} value={v.id}>{v.name}</option>)}</select></label><div className="library-actions"><button className="subbutton" onClick={addLoreVariant} disabled={(d.lore_variants??[]).length>=24}><Icon name="plus" size={14}/>Add state</button>{!!d.active_lore_variant&&<button className="subbutton danger" onClick={removeLoreVariant}>Delete state</button>}<button className="subbutton" onClick={exportLoreVariants}><Icon name="download" size={14}/>Export states</button></div>{!!d.active_lore_variant&&<Field label="State name" value={(d.lore_variants??[]).find(v=>v.id===d.active_lore_variant)?.name??''} maxLength={50} onChange={name=>update({lore_variants:(d.lore_variants??[]).map(v=>v.id===d.active_lore_variant?{...v,name}:v)})}/>}<p className="note">Preview and copy commands for each state. Automatic switching requires server-side item logic.</p></div>
   <div className="lore-list">{loreFor(d).map((r,i)=><div className="lore-row" key={i}><span className="line-no">{String(i+1).padStart(2,'0')}</span><div className="lore-edit"><input aria-label={'Lore line '+(i+1)} placeholder="Blank line" value={r.text} maxLength={180} onChange={e=>setLore(i,{text:e.target.value})}/><div className="lore-actions"><select aria-label={'Size of lore line '+(i+1)} value={r.size??''} onChange={event=>setLore(i,{size:event.target.value?Number(event.target.value):null})}><option value="">Default size</option>{[5,6,7,8,9].map(size=><option key={size} value={size}>{size} px</option>)}</select><input aria-label="Lore color" type="color" value={r.color} onChange={e=>setLore(i,{color:e.target.value})}/><button title="Bold" className={'format '+(r.bold?'on':'')} onClick={()=>setLore(i,{bold:!r.bold})}><b>B</b></button><button title="Italic" className={'format '+(r.italic?'on':'')} onClick={()=>setLore(i,{italic:!r.italic})}><i>I</i></button><span className="fill"/><button title="Move up" className="icon-button" disabled={i===0} onClick={()=>moveLore(i,-1)}><Icon name="up" size={14}/></button><button title="Move down" className="icon-button" disabled={i===loreFor(d).length-1} onClick={()=>moveLore(i,1)}><Icon name="down" size={14}/></button><button title="Remove line" className="icon-button danger" onClick={()=>update({lore:loreFor(d).filter((_,j)=>i!==j)})}><Icon name="x" size={14}/></button></div></div></div>)}</div>
  </section></>:tab==='Appearance'?<>
  <section><h3>Typography</h3><Field label="Title size (0 uses the font default)" type="number" min={0} max={20} step={2} value={d.title_size??0} onChange={change('title_size')}/><Field label="Default lore size" type="number" min={5} max={9} value={d.lore_size??8} onChange={change('lore_size')}/><Select label="Title font" value={d.font} onChange={change('font')} options={FONTS}/>{colors([['title_color','Highlight'],['title_bottom','Gradient'],['outline','Outline']])}{d.font==='Custom TTF'&&<Upload label="Import TTF font" accept=".ttf" onFile={importTTF} clear={!!d.custom_font_ttf} onClear={()=>update({custom_font_ttf:''})}/>}{d.font==='Custom bitmap'&&<><Upload label="Import bitmap font strip" onFile={f=>importPNG('custom_font_png',f)} clear={!!d.custom_font_png} onClear={()=>update({custom_font_png:''})}/><Field label="Glyph characters (strip order)" value={d.custom_font_chars} onChange={change('custom_font_chars')}/><div className="pair"><Field label="Font height" type="number" min={1} max={64} value={d.custom_font_height} onChange={change('custom_font_height')}/><Field label="Ascent" type="number" min={0} max={64} value={d.custom_font_ascent} onChange={change('custom_font_ascent')}/></div></>}</section>
  <section><h3>Background</h3><PresetSelect label="Pattern" value={d.pattern} onChange={change('pattern')} options={PATTERNS}/>{colors([['background',d.background_gradient?'Gradient start':'Base'],['motif','Pattern']])}<label className="check-field"><input type="checkbox" checked={!!d.background_gradient} onChange={event=>update({background_gradient:event.target.checked})}/> Background gradient</label>{d.background_gradient&&<>{colors([['background_end','Gradient end']])}<Field label={'Gradient angle '+(d.background_angle??90)+'°'} type="range" min={0} max={360} value={d.background_angle??90} onChange={change('background_angle')}/></>}<Field label={'Opacity '+Math.round(d.opacity/255*100)+'%'} type="range" min={0} max={255} value={d.opacity} onChange={change('opacity')}/><Upload label="Import 100x100 background" onFile={f=>importPNG('custom_background',f)} clear={!!d.custom_background} onClear={()=>update({custom_background:''})}/>{scalingControls('background')}</section>
  <section><h3>Border</h3><PresetSelect label="Frame style" value={d.border_type} onChange={change('border_type')} options={BORDERS}/>{colors([['frame','Border'],['corners','Corners']])}<Upload label="Import 100x100 border" onFile={f=>importPNG('custom_frame',f)} clear={!!d.custom_frame} onClear={()=>update({custom_frame:''})}/>{scalingControls('frame')}</section>
  </>:<>
  <section><h3>Layer animation</h3>{['background','frame'].map(layer=><div className="layer" key={layer}><LayerEffectSelect layer={layer} value={d[layer+'_effect']} onChange={change(layer+'_effect')}/>{d[layer+'_effect']==='Custom strip'&&<Upload label="Import animation strip" onFile={f=>importPNG(layer+'_strip',f)} clear={!!d[layer+'_strip']} onClear={()=>update({[layer+'_strip']:''})}/>}<div className="pair"><Field label={'Intensity '+(d[layer+'_intensity']??100)+'%'} type="range" min={0} max={100} value={d[layer+'_intensity']??100} onChange={change(layer+'_intensity')}/><Field label="Loop cycles" type="number" min={1} max={8} value={d[layer+'_cycles']??1} onChange={change(layer+'_cycles')}/></div><LayerEffectSelect layer={layer} overlay primary={d[layer+'_effect']} value={d[layer+'_secondary']??'None'} onChange={change(layer+'_secondary')}/>{(d[layer+'_secondary']??'None')!=='None'&&<div className="pair"><Field label={'Overlay '+(d[layer+'_secondary_intensity']??55)+'%'} type="range" min={0} max={100} value={d[layer+'_secondary_intensity']??55} onChange={change(layer+'_secondary_intensity')}/><Field label="Overlay cycles" type="number" min={1} max={8} value={d[layer+'_secondary_cycles']??1} onChange={change(layer+'_secondary_cycles')}/></div>}{(d[layer+'_effect']==='Glyph scroll'||d[layer+'_secondary']==='Glyph scroll')&&glyphControls(layer)}</div>)}<div className="pair"><Field label="Frames" value={d.animation_frames} type="number" min={2} max={64} onChange={change('animation_frames')}/><Field label="Ticks / frame" value={d.frame_ticks} type="number" min={1} max={20} onChange={change('frame_ticks')}/></div><label className="check-field"><input type="checkbox" checked={!!d.animation_interpolate} onChange={e=>update({animation_interpolate:e.target.checked})}/> Interpolate resource-pack frames</label><p className="note">Interpolation smooths exported sprite frames in game; the preview uses authored frames.</p></section>
  <section><h3>Title animation</h3><Select label="Motion" value={d.title_effect} onChange={change('title_effect')} options={TITLE_EFFECTS}/><Field label={'Amplitude '+d.text_amplitude+' px'} type="range" min={0} max={4} step={.25} value={d.text_amplitude} onChange={change('text_amplitude')}/><Field label="Cycles" type="number" min={1} max={12} value={d.text_cycles} onChange={change('text_cycles')}/>{d.title_effect!=='None'&&<><p className="note">Title motion uses a Java text shader. Import your own compatible 26.3 text.vsh for export. Test with existing shaders.</p><Upload label={shader?'text.vsh loaded':'Import vanilla text.vsh'} accept=".vsh" onFile={async f=>{if(f.size>1024*1024){setError('Shader too large');return}setShader(await f.text());setStatus('Shader imported')}} clear={!!shader} onClear={()=>setShader('')}/></>}</section>
  </>;
 if(!ready)return <div className="loading-library">Loading your saved designs.</div>;
 return <div className="app"><header><div className="brand"><div className="brand-icon"><Icon name="layers" size={24}/></div><div><h1>Tooltip Studio</h1><small>GeekSMP � Java Edition 26.3</small></div></div><div className="toolbar"><button className="button secondary" onClick={()=>jsonInput.current.click()}><Icon name="upload"/>Import design</button><input hidden ref={jsonInput} type="file" accept=".json" onChange={e=>{if(e.target.files[0])importJson(e.target.files[0]);e.target.value=''}}/><button className="button secondary" onClick={saveDesign}><Icon name="download"/>Download design</button><button className="button primary" disabled={busy} onClick={exportPack}><Icon name="download"/>{busy?'Exporting.':'Export pack ZIP'}</button></div></header>
 <div className="workspace"><aside><div className="preset"><div className="section-heading"><label>DESIGN LIBRARY</label><span className="library-count">{library.designs.length}</span></div><select aria-label="Saved designs" value={record.id} onChange={e=>openDesign(e.target.value)}>{library.designs.map(r=><option key={r.id} value={r.id}>{r.design.title||'Untitled'} - {r.design.style}</option>)}</select><div className="library-actions"><button className="subbutton" onClick={()=>addDesign({...clone(DEFAULT),title:'Untitled',style:'smpcore:untitled',lore:[]})}><Icon name="plus" size={14}/>New</button><button className="subbutton" onClick={()=>addDesign({...d,title:d.title.slice(0,73)+' (copy)'},{asciiData:record.asciiData,shader})}><Icon name="copy" size={14}/>Duplicate</button><button className="subbutton danger" onClick={removeDesign}><Icon name="x" size={14}/>Delete</button></div><select aria-label="Create from preset" value="" onChange={e=>loadPreset(e.target.value)}><option value="">Create from preset.</option>{Object.keys(PRESETS).map(s=><option key={s}>{s}</option>)}</select><small className={'save-state '+(saveState.startsWith('Not saved')||saveState.startsWith('Storage unavailable')?'save-error':'')} role="status">{saveState}</small><div className="library-actions"><button className="subbutton" onClick={backupLibrary}><Icon name="download" size={14}/>Backup library</button><button className="subbutton" onClick={()=>backupInput.current.click()}><Icon name="upload" size={14}/>Restore backup</button><input type="file" hidden ref={backupInput} accept=".json" onChange={e=>{if(e.target.files[0])restoreLibrary(e.target.files[0]);e.target.value=''}}/></div></div><nav>{['Content','Appearance','Animation'].map(t=><button className={tab===t?'selected':''} key={t} onClick={()=>setTab(t)}>{t}</button>)}</nav><div className="inspector">{typePanels}</div></aside>
 <main><PreviewPane key={record.id} design={d} assets={assets} ascii={ascii} onAscii={f=>importPNG('ascii',f)} clearAscii={()=>patchRecord({asciiData:''})} assetError={previewError} onChange={update}/>
 <div className="command"><div className="section-heading"><h3>Item command</h3><button className="subbutton" disabled={!cmd} onClick={copyCommand}><Icon name="copy" size={15}/>Copy /give</button></div><pre>{cmd||'Complete the design fields to generate a command.'}</pre></div>
 {(status||error)&&<div role="status" className={'toast '+(error?'error':'')}>{error||status}<button title="Dismiss message" onClick={()=>{setError('');setStatus('')}}><Icon name="x" size={15}/></button></div>}
 </main></div><footer>Copyright c 2026 GeekSMP � All rights reserved <span>Local files only � No uploads</span></footer></div>
}
createRoot(document.getElementById('root')).render(<App/>);
