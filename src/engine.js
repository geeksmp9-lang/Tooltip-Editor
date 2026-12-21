import { ZipWriter, BlobWriter, BlobReader, TextReader, configure } from '@zip.js/zip.js';
configure({useWebWorkers:false});
export const EFFECTS=['None','Scroll up','Scroll down','Scroll left','Scroll right','Scroll up-right','Scroll up-left','Scroll down-right','Scroll down-left','Pulse','Embers','Glitch','Color cycle','Traveling light','Shimmer','Scanline','Heartbeat','Aurora','Ripple','Sparks','Rain','Stars','Fire','Frost','Orbit','Static','Chromatic','Glyph scroll','Dust drift','Emergency sweep','Contact fault','Custom strip'];
// Keep the full legacy catalog for importing and rendering saved designs.
// The editor offers a smaller catalog tailored to the geometry of each sprite.
export const BACKGROUND_EFFECTS=EFFECTS.filter(effect=>!['Traveling light','Orbit','Aurora','Emergency sweep','Contact fault'].includes(effect));
export const BORDER_EFFECTS=EFFECTS.filter(effect=>!effect.startsWith('Scroll ')&&!['Rain','Ripple','Scanline','Glitch','Glyph scroll','Static','Dust drift'].includes(effect));
export function effectsForLayer(layer,overlay=false,primary='None'){
 const catalog=layer==='frame'?BORDER_EFFECTS:BACKGROUND_EFFECTS;
 return overlay?catalog.filter(effect=>effect!=='Custom strip'&&(effect==='None'||effect!==primary)):catalog;
}
export const FONTS=['Pixel','Arcade','Condensed','Heavy','Obsidian','Tech','Serif','Vanilla','Custom bitmap','Custom TTF','Maintenance Stencil','Panel Display'];
export const PATTERNS=['Compass','Runes','Grid','Solid','Diagonal','Checker','Circuit','Hex','Stars','Weave','Crosshatch'];
export const BORDERS=['Crystal','Double','Plain','Beveled','Ornate','Runic','Notched','Circuit','Gold inlay','Thorn','Minimal','Dotted'];
const patternFamilies = ['Grid','Diagonal','Checker','Circuit','Hex','Stars','Fire','Waves','Crosshatch','Bricks'];
const patternSpacing = [6,8,10,12,14,16,18,20,22,24];
const patternPresets = new Map(patternFamilies.flatMap(family => patternSpacing.map(step =>
 [family+' / '+step+' px', {family,step}])));

const frameEdges = ['Single','Double rail','Triple rail','Dashed','Dotted','Stitched','Beveled','Inset','Spiked','Channel'];
const frameCorners = ['Square','Brackets','Diamond','Cross','Bolt','Arrow','Steps','Ring','Chevron','Gem'];
const framePresets = new Map(frameEdges.flatMap(edge => frameCorners.map(corner =>
 [edge+' / '+corner, {edge,corner}])));

PATTERNS.push(...patternPresets.keys(),'Poured Concrete','Service Grating','Utility Panels');
BORDERS.push(...framePresets.keys(),'Anchor Plates','Reinforced Hatch','Warning Rail');

export const EASINGS=['Linear','Smooth','Ease in','Ease out','Ease in-out','Sine','Step'];
export const TITLE_EFFECTS=['None','Wave','Jiggle','Float','Sway','Orbit','Bounce','Ripple','Tremor','Pendulum','Cascade','Grip Slip','Power Sag'];
const row=(text,color='#d4c8bc',italic=false)=>({text,color,italic,bold:false});
export const DEFAULT={title:'TERMINUS',style:'smpcore:terminus_design',item:'minecraft:paper',model:'smpcore:terminus',font:'Pixel',title_color:'#ffe7aa',title_bottom:'#a9793a',outline:'#5d3d80',background:'#130d1c',background_gradient:false,background_end:'#38243d',background_angle:90,motif:'#30253c',frame:'#b8914d',corners:'#8465a5',opacity:248,pattern:'Compass',border_type:'Crystal',background_slice:9,background_stretch:false,frame_slice:16,frame_stretch:true,background_glyph_text:'0123456789',frame_glyph_text:'0123456789',background_glyph_color:'#ff3030',frame_glyph_color:'#ff3030',background_glyph_scale:1,frame_glyph_scale:1,background_glyph_opacity:35,frame_glyph_opacity:35,background_glyph_direction:'Up',frame_glyph_direction:'Up',lore_variants:[],active_lore_variant:'',custom_background:'',custom_frame:'',background_effect:'Scroll up-right',frame_effect:'None',background_secondary:'None',frame_secondary:'None',background_intensity:100,frame_intensity:100,background_secondary_intensity:55,frame_secondary_intensity:55,background_cycles:1,frame_cycles:1,background_secondary_cycles:1,frame_secondary_cycles:1,animation_interpolate:false,animation_frames:24,frame_ticks:2,animation_easing:'Smooth',animation_keys:[],background_keys:[],frame_keys:[],background_strip:'',frame_strip:'',title_effect:'None',text_amplitude:1.5,text_cycles:2,custom_font_png:'',custom_font_ttf:'',custom_font_chars:'',title_size:0,lore_size:8,custom_font_height:14,custom_font_ascent:11,lore:[row('An impossibly old artifact.','#d4c8bc',true),row('Worn by centuries beneath the water.','#d4c8bc',true),row(''),row('ASCENSION','#f6c96e'),row('A path to the Eternal Garden.','#c7b1e8')]};
export const PRESETS={
 Terminus:DEFAULT,
 'Eradicator Mk II':{...DEFAULT,title:'ERADICATOR MK. II',style:'smpcore:eradicator_mk_ii_tooltip',item:'minecraft:netherite_sword',model:'smpcore:crucible',title_color:'#ff4949',title_bottom:'#9c101b',outline:'#8a151c',background:'#10080c',motif:'#2b1017',frame:'#a9272a',corners:'#530b17',pattern:'Runes',border_type:'Plain',background_effect:'None',frame_effect:'Traveling light',lore:[row('Forged from an Argent Core.','#a29a9a',true),row(''),row('Repair with Argent Cores.','#b8b0b0')]},
 'Service Shaft':{...DEFAULT,title:'SERVICE SHAFT',style:'smpcore:service_shaft',font:'Maintenance Stencil',title_color:'#e9dfbf',title_bottom:'#b19a6e',outline:'#302a21',background:'#242321',motif:'#42403a',frame:'#766b53',corners:'#bc995d',pattern:'Poured Concrete',border_type:'Anchor Plates',background_effect:'Dust drift',frame_effect:'None',lore:[row('The next grip is farther than it looks.','#c9c1af',true)]},
 'Emergency Access':{...DEFAULT,title:'EMERGENCY ACCESS',style:'smpcore:emergency_access',font:'Panel Display',title_color:'#ffcf92',title_bottom:'#c28149',outline:'#3d2b23',background:'#181e1b',motif:'#323e34',frame:'#7e6848',corners:'#c88b43',pattern:'Utility Panels',border_type:'Warning Rail',background_effect:'None',frame_effect:'Emergency sweep',lore:[row('Keep clear of the closing hatch.','#d6c9a5')]},
 Juniper:{...DEFAULT,title:'Juniper',style:'smpcore:juniper',item:'minecraft:bread',model:'',title_color:'#fff1b8',title_bottom:'#c88b43',outline:'#436347',background:'#0e1e17',motif:'#26402d',frame:'#9c773d',corners:'#516940',pattern:'Runes',border_type:'Double',background_effect:'Scroll up-right',frame_effect:'None',lore:[row("It's bread. Really good bread.",'#c9d1b0',true)]}
};
const rows='A:01110/10001/10001/11111/10001/10001/10001 B:11110/10001/10001/11110/10001/10001/11110 C:01111/10000/10000/10000/10000/10000/01111 D:11110/10001/10001/10001/10001/10001/11110 E:11111/10000/10000/11110/10000/10000/11111 F:11111/10000/10000/11110/10000/10000/10000 G:01111/10000/10000/10111/10001/10001/01111 H:10001/10001/10001/11111/10001/10001/10001 I:111/010/010/010/010/010/111 J:00111/00010/00010/00010/00010/10010/01100 K:10001/10010/10100/11000/10100/10010/10001 L:10000/10000/10000/10000/10000/10000/11111 M:10001/11011/10101/10101/10001/10001/10001 N:10001/11001/10101/10011/10001/10001/10001 O:01110/10001/10001/10001/10001/10001/01110 P:11110/10001/10001/11110/10000/10000/10000 Q:01110/10001/10001/10001/10101/10010/01101 R:11110/10001/10001/11110/10100/10010/10001 S:01111/10000/10000/01110/00001/00001/11110 T:11111/00100/00100/00100/00100/00100/00100 U:10001/10001/10001/10001/10001/10001/01110 V:10001/10001/10001/10001/10001/01010/00100 W:10001/10001/10001/10101/10101/11011/10001 X:10001/10001/01010/00100/01010/10001/10001 Y:10001/10001/01010/00100/00100/00100/00100 Z:11111/00001/00010/00100/01000/10000/11111 0:01110/10001/10011/10101/11001/10001/01110 1:010/110/010/010/010/010/111 2:01110/10001/00001/00010/00100/01000/11111 3:11110/00001/00001/01110/00001/00001/11110 4:00010/00110/01010/10010/11111/00010/00010 5:11111/10000/10000/11110/00001/00001/11110 6:01110/10000/10000/11110/10001/10001/01110 7:11111/00001/00010/00100/01000/01000/01000 8:01110/10001/10001/01110/10001/10001/01110 9:01110/10001/10001/01111/00001/00001/01110 .:0/0/0/0/0/0/1';
const glyphs=Object.fromEntries(rows.split(' ').map(s=>{const [k,v]=s.split(':');return[k,v.split('/')]}));
Object.assign(glyphs,Object.fromEntries(Object.entries({
 '!':'1/1/1/1/1/0/1','?':'01110/10001/00001/00010/00100/00000/00100','-':'000/000/000/111/000/000/000',
 '+':'00000/00100/00100/11111/00100/00100/00000',':':'0/1/1/0/1/1/0','/':'00001/00001/00010/00100/01000/10000/10000',
 "'":'1/1/0/0/0/0/0','_':'00000/00000/00000/00000/00000/00000/11111',
 '&':'01100/10010/10100/01000/10101/10010/01101','(':'001/010/100/100/100/010/001',')':'100/010/001/001/001/010/100'
}).map(([k,v])=>[k,v.split('/')])));
export function clone(d){return JSON.parse(JSON.stringify(d))}
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)), mod=(x,n)=>((x%n)+n)%n;
export const scalingFor=(d,layer)=>({border:clamp(Math.floor(+(d[layer+'_slice']??(layer==='background'?9:16)))||1,1,49),stretch:d[layer+'_stretch']??layer==='frame'});
export const loreFor=d=>(d.lore_variants??[]).find(v=>v.id===d.active_lore_variant)?.lore??d.lore;
const loreSizeValid=size=>Number.isInteger(size)&&size>=5&&size<=9;
function validateLore(lines){if(!Array.isArray(lines)||lines.length>64)throw Error('Use no more than 64 lore lines');for(const r of lines)if(!r||(r.size!=null&&!loreSizeValid(r.size))||typeof r.text!=='string'||r.text.length>180||/[\r\n]/.test(r.text)||!/^#[0-9a-f]{6}$/i.test(r.color))throw Error('Invalid lore line')}
export function validate(d) {
 const id=/^[a-z0-9_.-]+:[a-z0-9_./-]+$/;
 for(const k of ['style','item','model']) if((k!=='model'||d[k])&&(!id.test(d[k])||d[k].split(':')[1].split('/').some(x=>!x||x==='.'||x==='..')))throw Error('Invalid '+k+' identifier');
 if(typeof d.title!=='string'||!d.title.trim()||d.title.length>80||/[\r\n]/.test(d.title))throw Error('Title must be 1-80 characters');
 for(const k of ['title_color','title_bottom','outline','background','motif','frame','corners'])if(!/^#[0-9a-f]{6}$/i.test(d[k]))throw Error('Invalid '+k+' color');
 if(!loreSizeValid(d.lore_size??8)||!(Number.isInteger(d.title_size??0)&&(d.title_size??0)>=0&&(d.title_size??0)<=20))throw Error('Invalid text size');
 validateLore(d.lore);
 const variants=d.lore_variants??[];if(!Array.isArray(variants)||variants.length>24)throw Error('Use no more than 24 lore variants');
 const ids=new Set();for(const v of variants){if(!v||typeof v.id!=='string'||!v.id||ids.has(v.id)||typeof v.name!=='string'||!v.name.trim()||v.name.length>50)throw Error('Invalid lore variant');ids.add(v.id);validateLore(v.lore)}
 if(d.active_lore_variant&&!ids.has(d.active_lore_variant))throw Error('Unknown lore variant');
 for(const layer of ['background','frame']){if(!EFFECTS.includes(d[layer+'_effect']))throw Error('Unknown layer effect');if(d[layer+'_effect']==='Custom strip'&&!d[layer+'_strip'])throw Error('Import the '+layer+' strip first')}
 if(!FONTS.includes(d.font)||!PATTERNS.includes(d.pattern)||!BORDERS.includes(d.border_type))throw Error('Unknown font or style');
 for(const layer of ['background','frame']){
  const border=d[layer+'_slice']??(layer==='background'?9:16);if(!Number.isInteger(+border)||border<1||border>49||typeof(d[layer+'_stretch']??true)!=='boolean')throw Error('Nine-slice border must be 1-49 pixels');
  const secondary=d[layer+'_secondary']??'None';if(!EFFECTS.includes(secondary)||secondary==='Custom strip')throw Error('Unknown secondary effect');
  if(d[layer+'_effect']==='Glyph scroll'||secondary==='Glyph scroll'){
   const text=d[layer+'_glyph_text']??'0123456789',color=d[layer+'_glyph_color']??'#ff3030',scale=d[layer+'_glyph_scale']??1,opacity=d[layer+'_glyph_opacity']??35,direction=d[layer+'_glyph_direction']??'Up';
   if(typeof text!=='string'||text.length>64||!Array.from(text.toUpperCase()).some(c=>glyphs[c])||!/^#[0-9a-f]{6}$/i.test(color)||!Number.isInteger(+scale)||scale<1||scale>3||!Number.isFinite(+opacity)||opacity<0||opacity>100||!['Up','Down'].includes(direction))throw Error('Invalid '+layer+' glyph effect settings');
  }
  for(const prefix of [layer,layer+'_secondary']){const v=d[prefix+'_intensity']??100,cycles=d[prefix+'_cycles']??1;if(!Number.isFinite(+v)||v<0||v>100||!Number.isInteger(+cycles)||cycles<1||cycles>8)throw Error('Invalid layer intensity or cycles')}
 }
 if(!EASINGS.includes(d.animation_easing))throw Error('Unknown keyframe easing');
 if(!Number.isInteger(+d.animation_frames)||d.animation_frames<2||d.animation_frames>64||!Number.isInteger(+d.frame_ticks)||d.frame_ticks<1||d.frame_ticks>20)throw Error('Invalid animation duration');
 if(typeof (d.background_gradient??false)!=='boolean'||!/^#[0-9a-f]{6}$/i.test(d.background_end??DEFAULT.background_end)||!Number.isInteger(d.background_angle??90)||(d.background_angle??90)<0||(d.background_angle??90)>360)throw Error('Invalid background gradient');
 for(const keys of [d.animation_keys,d.background_keys??[],d.frame_keys??[]])if(!Array.isArray(keys)||keys.length>100||keys.some(k=>!Array.isArray(k)||(k.length!==2&&k.length!==3)||(k[2]!=null&&!EASINGS.includes(k[2]))||!Number.isInteger(+k[0])||!Number.isInteger(+k[1])||k[0]<0||k[0]>99||k[1]<0||k[1]>100))throw Error('Invalid animation keys');
 if(!TITLE_EFFECTS.includes(d.title_effect)||d.text_amplitude<0||d.text_amplitude>4||!Number.isInteger(+d.text_cycles)||d.text_cycles<1||d.text_cycles>12)throw Error('Invalid title motion');
 if(d.font==='Custom bitmap'&&(!d.custom_font_png||!d.custom_font_chars||new Set(Array.from(d.custom_font_chars)).size!==Array.from(d.custom_font_chars).length||d.custom_font_height<1||d.custom_font_ascent<0||d.custom_font_ascent>d.custom_font_height))throw Error('Import a bitmap font and its unique glyph characters');
 if(d.font==='Custom TTF'&&(typeof d.custom_font_ttf!=='string'||!d.custom_font_ttf||d.custom_font_ttf.length>2796204))throw Error('Import a TTF font up to 2 MiB');
 return d
}
export function normalize(raw){if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Not a tooltip design');return validate({...clone(DEFAULT),...raw})}
export function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
const rgb=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
const css=(v,a=1)=>'rgba('+v.join(',')+','+a+')';
const pixel=(g,x,y,c)=>{g.fillStyle=c;g.fillRect(x,y,1,1)};
const imageCache=new Map();
export function imageData(base64){if(!base64)return Promise.resolve(null);if(imageCache.has(base64))return imageCache.get(base64);const p=new Promise((resolve,reject)=>{let im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(Error('Invalid PNG image'));im.src='data:image/png;base64,'+base64});if(imageCache.size>16)imageCache.clear();imageCache.set(base64,p);return p}
export async function loadDesignAssets(d){
 const result={};for(const k of ['custom_background','custom_frame','background_strip','frame_strip','custom_font_png'])if(d[k]){
  const im=await imageData(d[k]);if(k==='custom_font_png'){if(im.width%Array.from(d.custom_font_chars).length!==0||im.height>512||im.width>8192)throw Error('Font strip width must divide by glyph count')}else if(im.width!==100|| (k.endsWith('_strip')?(im.height%100||im.height<200||im.height>6400):im.height!==100))throw Error(k+' must be a 100px sprite or 2-64 frame strip');result[k]=im;
 }
 if(d.font==='Custom TTF'&&d.custom_font_ttf)result.titleTypeface=await loadTitleTypeface(d.custom_font_ttf);
 return result
}
const baseCache=new WeakMap();
function motifAt(pattern,x,y,preset){
 if(preset){
  const {family,step}=preset,a=x%step,b=y%step,half=step/2;
  switch(family){
   case 'Grid': return a===0||b===0;
   case 'Diagonal': return (x+y)%step===0;
   case 'Checker': return (Math.floor(x/half)+Math.floor(y/half))%2===0;
   case 'Circuit': return (a===1&&b<=half)||(b===half&&a>=1)||(a===half&&b>=half)||a===half+1&&b===1;
   case 'Hex': return (b===0||b===step-1)&&Math.abs(a-half)<=step/3||Math.abs(a-half)===Math.floor(step/3)+Math.min(b,step-1-b,2);
   case 'Stars': return Math.abs(a-half)+Math.abs(b-half)<=1||a===1&&b===1;
   case 'Fire': return b>half&&Math.abs(a-half)<=Math.floor((b-half)/2)||a===half-2&&b===half-1;
   case 'Waves': return b===Math.round(half+Math.sin(a*Math.PI/half)*step/4);
   case 'Crosshatch': return (x+y)%step===0||(x-y)%step===0;
   case 'Bricks': return b===0||(x+(Math.floor(y/step)%2)*half)%step===0;
  }
 }

 const dx=mod(x-9,20)-10,dy=mod(y-9,20)-10,dist=Math.abs(dx)+Math.abs(dy);
 switch(pattern){
 case 'Poured Concrete':return x%25===0||y%20===0||hash(x,y,19)>.94||(x%25===3&&y%20===3);
 case 'Service Grating':return x%6===0||y%12===0||x%6===1&&y%12>2;
 case 'Utility Panels':return x%20===0||y%16===0||((x%20===3||x%20===17)&&(y%16===3||y%16===13));
 case 'Compass':return dist===6||dx===0&&Math.abs(dy)>=4&&Math.abs(dy)<=8||dy===0&&Math.abs(dx)>=4&&Math.abs(dx)<=8;
 case 'Runes':return Math.abs(dx)===4&&Math.abs(dy)<7||Math.abs(dy)===6&&Math.abs(dx)<4||dx===dy&&Math.abs(dx)<4;
 case 'Grid':return dx===-10||dy===-10;
 case 'Diagonal':return mod(x+y,10)===0;
 case 'Checker':return mod(Math.floor(x/5)+Math.floor(y/5),2)===0;
 case 'Circuit':return (Math.abs(dx)===5&&Math.abs(dy)<7)||(Math.abs(dy)===6&&dx>=-5&&dx<=5)||(dx===0&&Math.abs(dy)>6)||dist===2;
 case 'Hex':return Math.abs(dx)===7&&Math.abs(dy)<=3||Math.abs(dx)+2*Math.abs(dy)===13;
 case 'Stars':return dist===1||(Math.abs(dx)===4&&Math.abs(dy)===4);
 case 'Weave':return mod(x,10)<2&&mod(y,20)<10||mod(y,10)<2&&mod(x,20)>=10;
 case 'Crosshatch':return mod(x+y,10)===0||mod(x-y,10)===0;
 default:return false;
 }
}
const cornerShapes={
 Square:['111','101','111'], Brackets:['1111','1000','1000','1000'],
 Diamond:['00100','01010','10001','01010','00100'],
 Cross:['00100','00100','11111','00100','00100'],
 Bolt:['0011','0110','1111','0010','0100'],
 Arrow:['10000','11000','11100','11000','10000'],
 Steps:['11000','01100','00110','00011'],
 Ring:['01110','10001','10001','10001','01110'],
 Chevron:['10001','01010','00100'],
 Gem:['01110','11111','11111','01110','00100'],
};
function drawFramePreset(g,d,{edge,corner}){
 const rails={
  Single:[[9,1]],'Double rail':[[8,1],[11,1]],'Triple rail':[[7,1],[9,1],[11,1]],
  Dashed:[[9,1,5,3]],Dotted:[[9,1,1,3]],Stitched:[[8,1,2,5],[10,1,2,5,3]],
  Beveled:[[8,2],[10,1]],Inset:[[11,2]],Spiked:[[9,1],[8,1,1,5],[10,1,1,5,2]],
  Channel:[[7,1],[9,2],[12,1]],
 };
 rails[edge].forEach(([inset,thickness,on=1,off=0,phase=0],i)=>{
  for(let n=13;n<=86;n++)if((n-13+phase)%(on+off)<on)
   for(let t=0;t<thickness;t++){
    const p=inset+t,color=i%2?d.corners:d.frame;
    for(const [x,y] of [[n,p],[n,99-p],[p,n],[99-p,n]])pixel(g,x,y,color);
   }
 });
 for(const x of [7,92])for(const y of [7,92])
  cornerShapes[corner].forEach((row,dy)=>Array.from(row).forEach((bit,dx)=>{
   if(bit==='1')pixel(g,x+(x===7?dx:-dx),y+(y===7?dy:-dy),d.corners);
  }));
}
export function baseSprites(d,assets={}){
 const cached=baseCache.get(d);if(cached?.assets===assets)return cached.sprites;
 const bg=canvas(100,100),frame=canvas(100,100),g=bg.getContext('2d'),f=frame.getContext('2d');
 const alpha=clamp(+d.opacity,0,255)/255;
 if(d.background_gradient){
  const angle=(d.background_angle??90)*Math.PI/180,dx=Math.cos(angle),dy=Math.sin(angle);
  const span=42*(Math.abs(dx)+Math.abs(dy));
  const gradient=g.createLinearGradient(50-dx*span,50-dy*span,50+dx*span,50+dy*span);
  gradient.addColorStop(0,css(rgb(d.background),alpha));
  gradient.addColorStop(1,css(rgb(d.background_end??DEFAULT.background_end),alpha));
  g.fillStyle=gradient;
 }else g.fillStyle=css(rgb(d.background),alpha);
 g.fillRect(8,8,84,84);
 const patternPreset=patternPresets.get(d.pattern);
 if(d.pattern!=='Solid')for(let y=8;y<92;y++)for(let x=8;x<92;x++)if(motifAt(d.pattern,x,y,patternPreset)){g.clearRect(x,y,1,1);pixel(g,x,y,css(rgb(d.motif),alpha))}
 const stroke=(inset,color)=>{f.strokeStyle=color;f.strokeRect(inset+.5,inset+.5,99-2*inset,99-2*inset)};
 const type=d.border_type;
 const framePreset=framePresets.get(type);
 if(type==='Anchor Plates'){
  stroke(9,d.frame);
  for(const x of [6,87])for(const y of [6,87]){
   f.fillStyle=d.corners;f.fillRect(x,y,7,7);
   pixel(f,x+1,y+1,d.outline);pixel(f,x+5,y+5,d.outline);
   f.clearRect(x+3,y+3,1,1);
  }
 }else if(type==='Reinforced Hatch'){
  stroke(8,d.frame);stroke(11,d.corners);
  for(const x of [16,76])for(const y of [6,89]){
   f.fillStyle=d.frame;f.fillRect(x,y,8,5);
   f.clearRect(x+2,y+2,4,1);
  }
 }else if(type==='Warning Rail'){
  stroke(8,d.frame);stroke(12,d.frame);
  for(let n=8;n<=91;n++)for(let t=0;t<3;t++){
   const color=(n+t)%8<4?d.corners:d.outline;
   for(const [x,y] of [[n,9+t],[n,90-t],[9+t,n],[90-t,n]])pixel(f,x,y,color);
  }
 }else if(framePreset)drawFramePreset(f,d,framePreset);
 else if(type==='Minimal'){for(let n=8;n<16;n++)for(const [x,y] of [[n,8],[8,n],[99-n,8],[91,n],[n,91],[8,99-n],[99-n,91],[91,99-n]])pixel(f,x,y,d.frame)}
 else if(type==='Dotted'){for(let n=9;n<=90;n+=3)for(const[x,y] of [[n,9],[n,90],[9,n],[90,n]])pixel(f,x,y,d.frame)}
 else{stroke(9,d.frame);if(['Double','Ornate','Gold inlay','Beveled','Circuit','Runic'].includes(type))stroke(7,d.corners);}
 if(type==='Beveled'||type==='Gold inlay'){stroke(8,type==='Gold inlay'?d.title_color:css(mix(rgb(d.frame),[255,255,255],.3)));stroke(10,css(mix(rgb(d.frame),[0,0,0],.5)))}
 if(['Crystal','Ornate','Runic','Notched','Circuit','Thorn'].includes(type))for(const cy of [9,90])for(const cx of [9,90]){
  const sx=cx===9?1:-1,sy=cy===9?1:-1;
  const dot=(x,y,color=d.title_color)=>pixel(f,cx+sx*x,cy+sy*y,color);
  if(type==='Crystal'){for(let n=1;n<=5;n++){dot(n,0);dot(0,n)}for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const dist=Math.abs(dx)+Math.abs(dy);if(dist<=3)pixel(f,cx+dx,cy+dy,dist===0?d.title_color:dist===1?d.frame:d.corners)}}
  if(type==='Ornate'||type==='Runic'){for(let n=0;n<7;n++){dot(n,2,d.corners);dot(2,n,d.corners)}for(let n=0;n<4;n++){dot(n,n);dot(n,3-n)}if(type==='Ornate'){dot(6,1);dot(1,6);dot(4,4,d.frame)}}
  if(type==='Notched'){for(let n=0;n<6;n++){dot(n,1);dot(1,n)}dot(4,4,d.corners);dot(5,4,d.corners);dot(4,5,d.corners)}
  if(type==='Circuit'){for(let n=0;n<7;n++){dot(n,3,d.corners);dot(3,n,d.corners)}dot(6,3);dot(3,6);dot(3,3)}
  if(type==='Thorn'){for(let n=0;n<7;n++){dot(n,Math.floor(n/2),d.corners);dot(Math.floor(n/2),n,d.corners)}dot(0,0);dot(5,2);dot(2,5)}
 }
 for(const [k,c] of [['custom_background',bg],['custom_frame',frame]])if(assets[k]){const x=c.getContext('2d');x.clearRect(0,0,100,100);x.drawImage(assets[k],0,0)}
 const sprites={background:bg,frame};baseCache.set(d,{assets,sprites});return sprites;
}
function easing(t,name){return name==='Smooth'?t*t*(3-2*t):name==='Ease in'?t*t:name==='Ease out'?1-(1-t)**2:name==='Ease in-out'?(t<.5?2*t*t:1-2*(1-t)**2):name==='Sine'?(1-Math.cos(t*Math.PI))/2:name==='Step'?0:t}
export function orderedKeys(keys){
 return [...new Map(keys.map(key=>[+key[0],key])).values()].sort((a,b)=>a[0]-b[0]);
}
export function keyStrength(keys,phase,fallback='Smooth'){
 if(!keys.length)return 1;
 if(keys.length===1)return keys[0][1]/100;
 const positions=[keys.at(-1),...keys,keys[0]],time=phase*100;
 for(let i=0;i<positions.length-1;i++){
  const [a,av,curve]=positions[i],[b,bv]=positions[i+1];
  const from=i===0?a-100:a,to=i===positions.length-2?b+100:b;
  if(from<=time&&time<to)return (av+(bv-av)*easing((time-from)/(to-from),curve??fallback))/100;
 }
 return keys[0][1]/100;
}
const animationCurves=new WeakMap();
function strength(d,phase,layer){
 let curves=animationCurves.get(d);
 if(!curves){
  curves={animation:orderedKeys(d.animation_keys??[]),background:orderedKeys(d.background_keys??[]),frame:orderedKeys(d.frame_keys??[])};
  animationCurves.set(d,curves);
 }
 const keys=curves[layer].length?curves[layer]:curves.animation;
 return keyStrength(keys,phase,d.animation_easing);
}
const dirs={'Scroll up':[0,-1],'Scroll down':[0,1],'Scroll left':[-1,0],'Scroll right':[1,0],'Scroll up-right':[1,-1],'Scroll up-left':[-1,-1],'Scroll down-right':[1,1],'Scroll down-left':[-1,1]};
function hsv(h){const f=n=>{const k=mod(n+h*6,6);return Math.round(255*(1-.75*Math.max(0,Math.min(k,4-k,1))))};return[f(5),f(3),f(1)]}
const TAU=Math.PI*2;
const circular=(a,b)=>Math.abs(mod(a-b+.5,1)-.5);
const wave=x=>(1-Math.cos(x*TAU))*.5;
const band=(x,width)=>Math.max(0,1-x/width)**2;
const hash=(x,y,z=0)=>{let h=Math.imul(x+1,374761393)^Math.imul(y+1,668265263)^Math.imul(z+1,1274126177);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967295};
export const layerActive=(d,layer)=>d[layer+'_effect']!=='None'||(d[layer+'_secondary']??'None')!=='None';
function animatePass(base,d,layer,index,assets,effect,intensity,cycles,overlay=false){
 if(effect==='None'||intensity<=0)return base;
 const out=canvas(100,100),g=out.getContext('2d',{willReadFrequently:true});g.drawImage(base,0,0);
 const master=mod(index,+d.animation_frames)/d.animation_frames,phase=mod(master*cycles,1),s=strength(d,master,layer)*intensity;
 if(effect==='Custom strip'){const strip=assets[layer+'_strip'];if(!strip)return out;if(s>=1)g.clearRect(0,0,100,100);g.globalAlpha=s;g.drawImage(strip,0,Math.floor(phase*strip.height/100)*100,100,100,0,0,100,100);g.globalAlpha=1;return out}
 if(effect==='Glyph scroll'){
  const raw=String(d[layer+'_glyph_text']??'0123456789').toUpperCase(),chars=Array.from(raw).filter(c=>glyphs[c]||c===' ');if(!chars.length)return out;
  const scale=clamp(Math.floor(+(d[layer+'_glyph_scale']??1)),1,3),cell=8*scale,period=cell*chars.length;
  const shift=Math.floor(phase*period)*(d[layer+'_glyph_direction']==='Down'?-1:1),color=d[layer+'_glyph_color']??'#ff3030',alpha=s*clamp(+(d[layer+'_glyph_opacity']??35)/100,0,1);
  const left=layer==='frame'?1:10,right=layer==='frame'?98:89,top=layer==='frame'?12:8,bottom=layer==='frame'?87:91,width=5*scale;
  const cols=layer==='frame'?[{x:left,mirror:false},{x:right,mirror:true}]:Array.from({length:Math.floor(80/(width+5))},(_,i)=>({x:left+i*(width+5),mirror:false}));
  g.fillStyle=css(rgb(color),alpha);
  for(let n=0;n<cols.length;n++){const {x,mirror}=cols[n];for(let y=top;y<=bottom;y++){
   const t=mod(y-top+shift+(layer==='frame'?0:n*cell),period),r=glyphs[chars[Math.floor(t/cell)]]?.[Math.floor((t%cell)/scale)];if(!r)continue;
   for(let i=0;i<r.length;i++)if(r[i]==='1')for(let px=0;px<scale;px++){
    const xx=mirror?x-i*scale-px:x+i*scale+px;if(xx<0||xx>=100)continue;
    g.fillRect(xx,y,1,1);
   }
  }}
  return out;
 }
 const dst=g.getImageData(0,0,100,100),b=dst.data,a=new Uint8ClampedArray(b);
 const tint=(i,tar,t)=>{t=clamp(t,0,1);for(let k=0;k<3;k++)b[i+k]=Math.round(b[i+k]+(tar[k]-b[i+k])*t)};
 const target=rgb(d.title_color),cool=rgb(d.corners),dark=rgb(d.background),motif=rgb(d.motif),white=[255,255,255],pulse=wave(phase),hue=hsv(phase),heartbeat=Math.max(band(circular(phase,.16),.09),.65*band(circular(phase,.32),.1));
 if(dirs[effect]&&layer==='background'){
  const margin=8,w=84,period=d.custom_background||overlay?w:20,shift=Math.floor(phase*period),[dx,dy]=dirs[effect];
  for(let y=margin;y<100-margin;y++)for(let x=margin;x<100-margin;x++){
   let i=(y*100+x)*4;
   if(!d.custom_background&&!overlay){const c=motifAt(d.pattern,x-dx*shift,y-dy*shift)?motif:dark;tint(i,c,s)}
   else {const from=((margin+mod(y-margin-dy*shift,w))*100+margin+mod(x-margin-dx*shift,w))*4;for(let k=0;k<4;k++)b[i+k]=Math.round(a[i+k]+(a[from+k]-a[i+k])*s)}
  }
 }else if(effect==='Glitch'){
  const tick=Math.floor(phase*24);
  if([3,4,13,19].includes(tick))for(let n=0;n<4;n++){let y0=10+Math.floor(hash(n,tick)*74),shift=Math.round((hash(n,2,tick)-.5)*16*s);for(let y=y0;y<y0+2+n%3;y++)for(let x=8;x<92;x++){let i=(y*100+x)*4;if(!a[i+3])continue;let from=(y*100+8+mod(x-8-shift,84))*4;if(a[from+3])for(let k=0;k<3;k++)b[i+k]=a[from+k];tint(i,n%2?cool:target,.25*s)}}
 }else if(['Embers','Sparks','Rain','Stars'].includes(effect)&&layer==='frame'){
  for(let y=0;y<100;y++)for(let x=0;x<100;x++){const i=(y*100+x)*4;if(!a[i+3])continue;
   const edges=[y,99-x,99-y,x],side=edges.indexOf(Math.min(...edges)),p=[x,99+y,297-x,396-y][side]/396;
   for(let n=0;n<12;n++){const seed=hash(n,3),t=mod(phase+seed,1),pos=effect==='Stars'?hash(n,8):mod(hash(n,8)+t*(effect==='Rain'?.8:effect==='Sparks'?.3:.55),1);
    const strength=band(circular(p,pos),effect==='Rain'?.022:.014)*Math.sin(t*Math.PI)*s;tint(i,n%3===0?white:target,strength)
   }
  }
 }else if(['Embers','Sparks','Rain','Stars'].includes(effect)){
  for(let n=0;n<(effect==='Rain'?38:24);n++){
   const t=mod(phase+hash(n,3),1),x0=9+Math.floor(hash(n,1)*82),y0=9+Math.floor(hash(n,2)*82);
   let x=x0,y=y0,fade=Math.sin(t*Math.PI);
   if(effect==='Embers'){x+=Math.round(3*Math.sin(t*TAU+n));y=90-Math.round(t*80)}
   if(effect==='Sparks'){x=50+Math.round(Math.cos(n*2.4)*t*44);y=50+Math.round(Math.sin(n*2.4)*t*44)}
   if(effect==='Rain'){x+=Math.round(t*4);y=9+Math.round(t*81)}
   for(let j=0;j<(effect==='Rain'?4:2);j++){const yy=y-j,xx=x;if(xx<0||xx>=100||yy<0||yy>=100)continue;const i=(yy*100+xx)*4;if(!a[i+3])continue;tint(i,j===0?target:cool,s*fade*(1-j/5))}
  }
 }else for(let y=0;y<100;y++)for(let x=0;x<100;x++){
  const i=(y*100+x)*4;if(!a[i+3])continue;
  const fx=x/99,fy=y/99;
  if(dirs[effect]){const[dx,dy]=dirs[effect];tint(i,target,s*.8*band(circular((fx*dx+fy*dy)*.5,phase),.23))}
  else if(effect==='Dust drift'){
   const drift=mod(y+Math.floor(phase*100),100),side=mod(x+Math.floor(phase*4),100);
   if(hash(side,drift,7)>.975)tint(i,[207,193,161],s*.32*wave(phase+hash(side,drift)));
  }
  else if(effect==='Emergency sweep'||effect==='Contact fault'){
   const edges=[y,99-x,99-y,x],side=edges.indexOf(Math.min(...edges));
   const perimeter=[x,99+y,297-x,396-y][side]/396;
   if(effect==='Emergency sweep')tint(i,[255,179,70],s*.85*band(circular(perimeter,phase),.11));
   else if((side===0||side===2)&&(x<18||x>81)&&mod(phase+side*.09,1)<.2){
    const flash=wave(phase*18+side);tint(i,[255,98,55],s*.82*flash);
   }
  }
  else if(effect==='Pulse')tint(i,target,s*.6*pulse);
  else if(effect==='Heartbeat')tint(i,target,s*.9*heartbeat);
  else if(effect==='Color cycle')tint(i,hue,s*.65);
  else if(effect==='Traveling light'){const edges=[y,99-x,99-y,x],side=edges.indexOf(Math.min(...edges)),p=[x,99+y,297-x,396-y][side]/396;tint(i,target,band(circular(p,phase),.17)*s);tint(i,white,band(circular(p,phase),.035)*s*.6)}
  else if(effect==='Shimmer')tint(i,white,s*.7*band(circular((fx+fy)*.5,phase),.12));
  else if(effect==='Scanline')tint(i,target,s*.8*band(circular(fy,phase),.07));
  else if(effect==='Aurora'){tint(i,cool,s*.55*wave(phase+fx*.7+fy*.3));tint(i,target,s*.40*wave(phase-fy*.9+fx*.2))}
  else if(effect==='Ripple')tint(i,target,s*.65*band(circular(Math.hypot(fx-.5,fy-.5)*1.8,phase),.23));
  else if(effect==='Fire'){const heat=wave(phase+fy*2+Math.sin(fx*TAU*3)*.17);tint(i,target,s*heat*(.2+.65*fy));tint(i,[255,190,70],s*.2*heat*fy)}
  else if(effect==='Frost'){tint(i,cool,s*.65*wave(phase+(fx-fy)*.7));tint(i,white,s*.38*band(circular((fx+fy)*.5,phase),.12))}
  else if(effect==='Orbit')tint(i,target,s*.9*band(circular(mod(Math.atan2(fy-.5,fx-.5)/TAU,1),phase),.18));
  else if(effect==='Static')tint(i,hash(x,y,Math.floor(phase*24))>.8?target:dark,s*.24*hash(x,y,Math.floor(phase*24)));
  else if(effect==='Chromatic'){tint(i,hsv(phase+fx*.35),s*.55*wave(phase+fy*.45))}
 }
 g.putImageData(dst,0,0);return out
}
export function animated(base,d,layer,index,assets={}){
 let out=base;
 for(const [effectKey,prefix] of [[layer+'_effect',layer],[layer+'_secondary',layer+'_secondary']]){
  const effect=d[effectKey]??'None';out=animatePass(out,d,layer,index,assets,effect,clamp(+(d[prefix+'_intensity']??(prefix===layer?100:55))/100,0,1),clamp(+(d[prefix+'_cycles']??1),1,8),prefix!==layer)
 }
 return out;
}
let lastTypeface;
let typefaceId=0;
function loadTitleTypeface(source){
 if(lastTypeface?.source===source)return lastTypeface.ready;
 const face=new FontFace('TooltipTitle'+(++typefaceId),'url(data:font/ttf;base64,'+source+')');
 const ready=face.load().then(()=>face,()=>{throw Error('Could not load the TTF font')});
 lastTypeface={source,ready};
 return ready;
}
const builtinFont=font=>font!=='Vanilla'&&font!=='Custom bitmap'&&font!=='Custom TTF';

function styledGlyphStrip(d,source,columns){
 const width=source.width/columns,height=source.height;
 const output=canvas((width+2)*columns,height+2),g=output.getContext('2d');
 for(let i=0;i<columns;i++){
  const glyph=canvas(width+2,height+2),ink=glyph.getContext('2d');
  ink.drawImage(source,i*width,0,width,height,1,1,width,height);
  const pixels=ink.getImageData(0,0,glyph.width,glyph.height).data;
  let top=height,bottom=1;
  for(let y=1;y<=height;y++){
   for(let x=1;x<=width;x++)if(pixels[(y*glyph.width+x)*4+3]){
    top=Math.min(top,y);
    bottom=Math.max(bottom,y);
   }
  }
  if(bottom<top)continue;
  const gradient=ink.createLinearGradient(0,top+.5,0,Math.max(top+1,bottom)+.5);
  gradient.addColorStop(0,d.title_color);
  gradient.addColorStop(1,d.title_bottom);
  ink.globalCompositeOperation='source-in';
  ink.fillStyle=gradient;
  ink.fillRect(0,0,glyph.width,glyph.height);
  const outline=canvas(glyph.width,glyph.height),edge=outline.getContext('2d');
  for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++)edge.drawImage(glyph,x,y);
  edge.globalCompositeOperation='source-in';
  edge.fillStyle=d.outline;
  edge.fillRect(0,0,outline.width,outline.height);
  const offset=i*glyph.width;
  g.drawImage(outline,offset,0);
  g.drawImage(glyph,offset,0);
 }
 return output;
}

function ttfAtlas(d,face){
 if(!face)return null;
 const chars=[...new Set(Array.from(d.title).filter(ch=>!(/\s/u).test(ch)))];
 if(!chars.length)return null;
 document.fonts.add(face);
 try{
  const font='14px '+face.family,measure=canvas(1,1).getContext('2d');
  measure.font=font;
  const metrics=chars.map(ch=>measure.measureText(ch));
  const ascent=Math.max(1,...metrics.map(metric=>Math.ceil(metric.actualBoundingBoxAscent)));
  const descent=Math.max(0,...metrics.map(metric=>Math.ceil(metric.actualBoundingBoxDescent)));
  const width=Math.max(1,...metrics.map(metric=>Math.ceil(Math.max(0,metric.actualBoundingBoxLeft))+Math.ceil(Math.max(0,metric.actualBoundingBoxRight))));
  const source=canvas(width*chars.length,ascent+descent),g=source.getContext('2d');
  g.font=font;
  g.textBaseline='alphabetic';
  chars.forEach((ch,i)=>g.fillText(ch,i*width+Math.ceil(Math.max(0,metrics[i].actualBoundingBoxLeft)),ascent));
  const atlas=styledGlyphStrip(d,source,chars.length);
  return {canvas:atlas,chars,height:atlas.height,ascent:ascent+1};
 } finally {
  document.fonts.delete(face);
 }
}
function originalFontAtlas(d,assets={}){
 if(d.font==='Vanilla')return null;
 if(d.font==='Custom TTF')return ttfAtlas(d,assets.titleTypeface);
 if(d.font==='Custom bitmap'){
  const im=assets.custom_font_png,chars=Array.from(d.custom_font_chars);
  if(!im||!chars.length||im.width%chars.length)return null;
  const c=canvas(im.width,im.height);
  c.getContext('2d').drawImage(im,0,0);
  return {canvas:styledGlyphStrip(d,c,chars.length),chars,height:+d.custom_font_height,ascent:+d.custom_font_ascent};
 }
 const chars=Array.from(new Set(Array.from(d.title.toUpperCase()).filter(c=>glyphs[c])));if(!chars.length)return null;
 const kind=d.font,cell=kind==='Pixel'?14:24,cellH=kind==='Pixel'?18:20;
 const c=canvas(cell*chars.length,cellH),g=c.getContext('2d'),top=rgb(d.title_color),bottom=rgb(d.title_bottom);
 chars.forEach((ch,i)=>{
  const points=new Set(),bitmap=glyphs[ch],add=(x,y)=>{if(x>=1&&x<cell-1&&y>=1&&y<cellH-1)points.add(x+','+y)};
  bitmap.forEach((r,y)=>Array.from(r).forEach((v,x)=>{
   if(v!=='1')return;
   let sx=kind==='Condensed'?1:kind==='Arcade'?3:2,sy=2,bx=2+x*sx,by=2+y*sy;
   if(kind==='Obsidian')bx+=Math.floor((6-y)/2);
   if(kind==='Tech')bx+=y===0||y===6?1:0;
   for(let dy=0;dy<sy;dy++)for(let dx=0;dx<sx;dx++){
    if(kind==='Maintenance Stencil'&&y===3&&dx===0&&dy===0)continue;
    if(kind==='Panel Display'&&dy===1&&y%2===0&&dx===1)continue;
    if(kind==='Tech'&&dx===0&&dy===0&&((x+y)%4===0))continue;
    if(kind==='Arcade'&&dy===1&&y%2===0&&dx===2)continue;
    add(bx+dx,by+dy);
    if(kind==='Heavy')add(bx+dx+1,by+dy);
    if(kind==='Serif'&&(y===0||y===6)){add(bx+dx-1,by+dy);add(bx+dx+1,by+dy)}
   }
   if(kind==='Obsidian'&&(y===0||y===6))add(bx+1,by+(y===0?-1:2));
  }));
  const list=[...points].map(p=>p.split(',').map(Number));
  for(const [x,y]of list)for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)pixel(g,i*cell+x+dx,y+dy,d.outline);
  for(const [x,y]of list)pixel(g,i*cell+x,y,css(mix(top,bottom,clamp((y-2)/13,0,1))));
 });
 return{canvas:c,chars,height:14,ascent:11}
}
export function fontAtlas(d,assets={}){
 const atlas=originalFontAtlas(d,assets);
 if(!d.title_size)return atlas;
 if(!atlas&&d.font==='Vanilla'){
  const page=textGlyphPages([d.title])[0];
  if(!page)return null;
  const strip=canvas(page.chars.length*14,9),g=strip.getContext('2d');
  page.chars.forEach((_,i)=>g.drawImage(page.canvas,(i%16)*14,Math.floor(i/16)*9,14,9,i*14,0,14,9));
  return {canvas:strip,chars:page.chars,height:d.title_size,ascent:Math.round(d.title_size*7/8)};
 }
 return atlas?{...atlas,height:d.title_size,ascent:Math.round(atlas.ascent*d.title_size/atlas.height)}:null;
}
const loreSize=(d,r)=>r.size??d.lore_size??8;
const loreFont=(d,size)=>d.style+'_lore_'+size;
function textGlyphPages(lines){
 const chars=[...new Set(Array.from(lines.join('')).filter(ch=>!(/\s/u).test(ch)&&ch!=='\0'))];
 const pages=[];
 for(let start=0;start<chars.length;start+=192){
  const letters=chars.slice(start,start+192),c=canvas(14*16,9*Math.ceil(letters.length/16));
  const g=c.getContext('2d');
  g.font='8px monospace';
  g.textBaseline='alphabetic';
  g.fillStyle='#ffffff';
  letters.forEach((ch,i)=>g.fillText(ch,(i%16)*14,Math.floor(i/16)*9+7,13));
  const rows=[];
  for(let i=0;i<letters.length;i+=16)rows.push(letters.slice(i,i+16).join('')+'\0'.repeat(Math.max(0,16-(letters.length-i))));
  pages.push({canvas:c,chars:letters,rows});
 }
 return pages;
}
export function textName(d,atlas){const name={text:builtinFont(d.font)?d.title.toUpperCase():d.title,color:atlas?'#ffffff':d.title_color,italic:false};if(atlas){name.font=d.style;name.shadow_color=0}return name}
async function marker(style){const b=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(style)));return[160+b[0]%96,160+b[1]%96]}
const motion=d=>d.title_effect!=='None'&&+d.text_amplitude>0;
export async function command(d,assets={}){
 validate(d);const atlas=fontAtlas(d,assets),name=textName(d,atlas);
 if(motion(d)){const[r,g]=await marker(d.style),hex=n=>n.toString(16).padStart(2,'0');name.extra=Array.from(name.text).map((ch,i)=>({text:ch,color:'#'+hex(r)+hex(g)+hex(100+i)}));name.text='';name.shadow_color=0}
 const comps=['minecraft:tooltip_style='+JSON.stringify(d.style),'minecraft:custom_name='+JSON.stringify(name),'minecraft:lore='+JSON.stringify(loreFor(d).map(r=>({text:r.text,color:r.color,bold:!!r.bold,italic:!!r.italic,...(loreSize(d,r)===8?{}:{font:loreFont(d,loreSize(d,r))})})))];
 if(d.model)comps.push('minecraft:item_model='+JSON.stringify(d.model));return '/give @s '+d.item+'['+comps.join(',')+']'
}
export function offset(d,phase,i){const t=TAU*phase*d.text_cycles,p=i*.73,a=+d.text_amplitude;switch(d.title_effect){
 case 'Wave':return[0,a*Math.sin(t-p)];case 'Jiggle':return[a*.55*Math.sin(3*t+2*p),a*.7*Math.cos(4*t-3*p)];case 'Float':return[0,a*Math.sin(t)];case 'Sway':return[a*.45*Math.cos(t+p),a*.8*Math.sin(t+p)];
 case 'Orbit':return[a*Math.cos(t+p),a*Math.sin(t+p)];case 'Bounce':return[0,-a*Math.abs(Math.sin(t-p))];case 'Ripple':return[a*.25*Math.sin(2*t-p),a*Math.sin(t-p)*Math.cos(t+p)];case 'Tremor':return[a*.45*Math.sin(9*t+2*p),a*.35*Math.sin(7*t-3*p)];case 'Pendulum':return[a*Math.sin(t),a*.35*(1-Math.cos(t))];case 'Grip Slip':return[0,a*Math.max(0,Math.sin(t-p))**8];case 'Power Sag':return[a*.35*Math.sin(t),a*.75*Math.max(0,Math.cos(2*t-p))**6];case 'Cascade':return[0,-a*Math.max(0,Math.sin(t-p))**3];default:return[0,0]}}
export function textImage(text,color,italic=false,bold=false,ascii=null){
 const c=canvas(Math.max(1,text.length*12+6),11),g=c.getContext('2d');let pos=0;
 if(!ascii){g.font=(italic?'italic ':'')+(bold?'bold ':'')+'9px monospace';g.textBaseline='top';g.fillStyle='#1a1318';g.fillText(text,1,2);g.fillStyle=color;g.fillText(text,0,1);return crop(c,Math.max(1,Math.ceil(g.measureText(text).width)+2))}
 for(const ch of text){
  if(ch===' '){pos+=4;continue}const n=ch.charCodeAt(0)<256?ch.charCodeAt(0):63,w=ascii.width/16,h=ascii.height/16,t=canvas(8,8),tg=t.getContext('2d');tg.imageSmoothingEnabled=false;tg.drawImage(ascii,(n%16)*w,Math.floor(n/16)*h,w,h,0,0,8,8);let right=inkWidth(t);if(!right){pos+=4;continue}
  const shaded=canvas(8,8),sg=shaded.getContext('2d');sg.drawImage(t,0,0);sg.globalCompositeOperation='source-in';sg.fillStyle=css(rgb(color).map(v=>Math.floor(v/4)));sg.fillRect(0,0,8,8);
  tg.globalCompositeOperation='source-in';tg.fillStyle=color;tg.fillRect(0,0,8,8);for(let y=0;y<8;y++){const dx=italic?Math.floor((7-y)/3):0;g.drawImage(shaded,0,y,right,1,pos+dx+1,y+1,right,1);g.drawImage(t,0,y,right,1,pos+dx,y,right,1);if(bold)g.drawImage(t,0,y,right,1,pos+dx+1,y,right,1)}pos+=right+1+(bold?1:0)
 }return crop(c,Math.max(1,pos+3))
}
function inkWidth(c){const p=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let right=0;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(p[(y*c.width+x)*4+3])right=Math.max(right,x+1);return right}
function crop(c,w){const out=canvas(w,c.height);out.getContext('2d').drawImage(c,0,0);return out}
function titleParts(d,atlas,ascii){
 const chars=Array.from(builtinFont(d.font)?d.title.toUpperCase():d.title),parts=[];
 for(const ch of chars){if(ch===' '){parts.push(canvas(4,14));continue}const at=atlas?.chars.indexOf(ch)??-1;if(at<0){parts.push(textImage(ch,d.title_color,false,false,ascii));continue}const w=atlas.canvas.width/atlas.chars.length,h=atlas.canvas.height,glyph=canvas(w,h);glyph.getContext('2d').drawImage(atlas.canvas,at*w,0,w,h,0,0,w,h);const width=Math.max(1,inkWidth(glyph));const c=canvas(Math.max(1,Math.round(width*atlas.height/h)),atlas.height),g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(glyph,0,0,width,h,0,0,c.width,c.height);parts.push(c)}
 return parts;
}
function titleImage(d,parts,index){
 const pad=motion(d)?5:0,out=canvas(Math.max(1,parts.reduce((a,b)=>a+b.width+1,0)+pad*2),Math.max(12,...parts.map(x=>x.height))+pad*2),g=out.getContext('2d');let x=pad;parts.forEach((p,i)=>{const[dx,dy]=offset(d,index/d.animation_frames,i);g.drawImage(p,x+Math.round(dx),pad+Math.round(dy));x+=p.width+1});return out
}
function drawNineSlice(g,src,w,h,b,stretch){
 g.imageSmoothingEnabled=false;const s=[0,b,100-b,100],dx=[0,b,w-b,w],dy=[0,b,h-b,h];
 for(let y=0;y<3;y++)for(let x=0;x<3;x++){
  const sx=s[x],sy=s[y],sw=s[x+1]-sx,sh=s[y+1]-sy,tw=dx[x+1]-dx[x],th=dy[y+1]-dy[y];if(tw<=0||th<=0)continue;
  if(stretch)g.drawImage(src,sx,sy,sw,sh,dx[x],dy[y],tw,th);
  else for(let yy=0;yy<th;yy+=sh)for(let xx=0;xx<tw;xx+=sw){const a=Math.min(sw,tw-xx),b=Math.min(sh,th-yy);g.drawImage(src,sx,sy,a,b,dx[x]+xx,dy[y]+yy,a,b)}
 }
}
export function nineSlice(src,w,h,b,stretch){const c=canvas(w,h);drawNineSlice(c.getContext('2d'),src,w,h,b,stretch);return c}
export const previewAnimated=d=>layerActive(d,'background')||layerActive(d,'frame')||motion(d);
// Each immutable editor design gets its own lazily populated preview cache.
// Sprite caches are bounded by 64 frames; complete frame caching is capped at 12 MiB.
export function createPreviewRenderer(d,assets={},ascii=null){
 const atlas=fontAtlas(d,assets),parts=titleParts(d,atlas,ascii),staticTitle=titleImage(d,parts,0);
 const lore=loreFor(d).map(r=>{
  const size=loreSize(d,r),text=textImage(r.text,r.color,r.italic,r.bold,size===8?ascii:null);
  if(size===8)return text;
  const scaled=canvas(Math.max(1,Math.round(text.width*size/8)),11),g=scaled.getContext('2d');
  g.imageSmoothingEnabled=false;
  g.drawImage(text,0,0,scaled.width,Math.round(text.height*size/8));
  return scaled;
 });
 const rows=[staticTitle,...lore],bgScale=scalingFor(d,'background'),frameScale=scalingFor(d,'frame'),minSize=2*Math.max(bgScale.border,frameScale.border)+1;
 const w=Math.max(42,minSize,...rows.map(r=>r.width+24)),h=Math.max(36,minSize,rows.reduce((a,r)=>a+r.height+1,26));
 const bases=baseSprites(d,assets),count=clamp(Math.floor(+d.animation_frames)||2,2,64),frames=new Map(),spriteFrames={background:new Map(),frame:new Map()};
 const active=previewAnimated(d),cacheFull=w*h*4*(active?count:1)<=12*1024*1024;
 // Static text is rasterized once. The title can still move independently.
 const loreCanvas=canvas(w,h),lg=loreCanvas.getContext('2d');let y=12+staticTitle.height+2;
 for(const r of lore){lg.drawImage(r,12,y);y+=r.height+1}
 function sprite(layer,i){if(!layerActive(d,layer))return bases[layer];const cache=spriteFrames[layer];if(!cache.has(i))cache.set(i,animated(bases[layer],d,layer,i,assets));return cache.get(i)}
 // Very large designs reuse one working canvas rather than keeping all full-size frames.
 const work=cacheFull?null:canvas(w,h);
 function render(index){
  const i=active?mod(Math.floor(index)||0,count):0;
  if(cacheFull&&frames.has(i))return frames.get(i);
  const out=work??canvas(w,h),g=out.getContext('2d');g.clearRect(0,0,w,h);
  drawNineSlice(g,sprite('background',i),w,h,bgScale.border,bgScale.stretch);
  drawNineSlice(g,sprite('frame',i),w,h,frameScale.border,frameScale.stretch);
  g.drawImage(loreCanvas,0,0);g.drawImage(motion(d)&&i!==0?titleImage(d,parts,i):staticTitle,12,12);
  if(cacheFull)frames.set(i,out);
  return out;
 }
 return {render,width:w,height:h,animated:active};
}
const previewCache=new WeakMap();
export function preview(d,index,assets={},ascii=null){
 let cached=previewCache.get(d);
 if(!cached||cached.assets!==assets||cached.ascii!==ascii){cached={assets,ascii,renderer:createPreviewRenderer(d,assets,ascii)};previewCache.set(d,cached)}
 return cached.renderer.render(index);
}
const png=c=>new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(Error('PNG encoding failed')),'image/png'));
const metadata=(b,stretch)=>({gui:{scaling:{type:'nine_slice',width:100,height:100,border:b,stretch_inner:stretch}}});
async function shader(d,source,atlas){
 if(!source)throw Error('Animated title export needs your original Minecraft 26.3 text.vsh. Upload it or set title motion to None.');
 const include='#include <minecraft:projection.glsl>',position='gl_Position = ProjMat * ModelViewMat * vec4(Position, 1.0);',color='vertexColor = Color;';
 if([include,position,color].some(s=>source.split(s).length!==2))throw Error('Unsupported text.vsh layout. Export with title motion set to None.');
 const[r,g]=await marker(d.style),name=textName(d,atlas),tint=rgb(name.color).map(n=>n+'.0/255.0').join(', '),duration=(d.animation_frames*d.frame_ticks/20).toFixed(8);
 const expr={Wave:'vec2(0.0, sin(t-p))',Jiggle:'vec2(0.55*sin(3.0*t+2.0*p), 0.7*cos(4.0*t-3.0*p))',Float:'vec2(0.0, sin(t))',Sway:'vec2(0.45*cos(t+p), 0.8*sin(t+p))',Orbit:'vec2(cos(t+p), sin(t+p))',Bounce:'vec2(0.0, -abs(sin(t-p)))',Ripple:'vec2(0.25*sin(2.0*t-p), sin(t-p)*cos(t+p))',Tremor:'vec2(0.45*sin(9.0*t+2.0*p), 0.35*sin(7.0*t-3.0*p))',Pendulum:'vec2(sin(t), 0.35*(1.0-cos(t)))','Grip Slip':'vec2(0.0, pow(max(0.0,sin(t-p)),8.0))','Power Sag':'vec2(0.35*sin(t), 0.75*pow(max(0.0,cos(2.0*t-p)),6.0))',Cascade:'vec2(0.0, -pow(max(0.0,sin(t-p)),3.0))'}[d.title_effect];
 return source.replace(include,include+'\n#if defined(IS_GUI)\n#include <minecraft:globals.glsl>\n#endif').replace(position,
 'vec3 tooltipPos = Position;\n    vec4 tooltipTint = Color;\n#if defined(IS_GUI)\n    ivec3 tag = ivec3(round(Color.rgb * 255.0));\n    int glyph = tag.b - 100;\n    if (tag.r == '+r+' && tag.g == '+g+' && glyph >= 0 && glyph < '+Array.from(name.text).length+') {\n        float t = 6.28318530718 * fract(GameTime * 1200.0 / '+duration+') * '+d.text_cycles+'.0;\n        float p = float(glyph) * 0.73;\n        tooltipPos.xy += '+(+d.text_amplitude).toFixed(8)+' * '+expr+';\n        tooltipTint.rgb = vec3('+tint+');\n    }\n#endif\n    gl_Position = ProjMat * ModelViewMat * vec4(tooltipPos, 1.0);').replace(color,'vertexColor = tooltipTint;')
}
export async function pack(d,assets={},shaderSource=''){
 validate(d);const [ns,path]=d.style.split(':'),base='assets/'+ns+'/textures/gui/sprites/tooltip/'+path,atlas=fontAtlas(d,assets);
 const zip=new ZipWriter(new BlobWriter('application/zip'));const add=(n,v)=>zip.add(n,typeof v==='string'?new TextReader(v):new BlobReader(v),{level:0});
 await add('pack.mcmeta',JSON.stringify({pack:{description:'GeekSMP Tooltip Studio � '+d.title,min_format:[97,1],max_format:[97,1]}}));
 const sprites=baseSprites(d,assets);
 for(const layer of ['background','frame']){const {border:b,stretch}=scalingFor(d,layer);
  const active=layerActive(d,layer),count=active?+d.animation_frames:1,sheet=canvas(100,count*100),g=sheet.getContext('2d');for(let i=0;i<count;i++)g.drawImage(animated(sprites[layer],d,layer,i,assets),0,i*100);
  const meta=metadata(b,stretch);if(active)meta.animation={width:100,height:100,frametime:+d.frame_ticks,interpolate:!!d.animation_interpolate};
  await add(base+'_'+layer+'.png',await png(sheet));await add(base+'_'+layer+'.png.mcmeta',JSON.stringify(meta))
 }
 if(atlas){await add('assets/'+ns+'/textures/font/'+path+'.png',await png(atlas.canvas));await add('assets/'+ns+'/font/'+path+'.json',JSON.stringify({providers:[{type:'bitmap',file:ns+':font/'+path+'.png',height:atlas.height,ascent:atlas.ascent,chars:[atlas.chars.join('')]},{type:'reference',id:'minecraft:default'}]}))}
 const lines=[...d.lore,...(d.lore_variants??[]).flatMap(v=>v.lore)];
 const customLines=lines.filter(r=>loreSize(d,r)!==8);
 const sizes=new Set(customLines.map(r=>loreSize(d,r)));
 if(sizes.size){
  const pages=textGlyphPages(customLines.map(r=>r.text));
  for(const [i,page] of pages.entries())await add('assets/'+ns+'/textures/font/'+path+'_lore_'+i+'.png',await png(page.canvas));
  for(const size of sizes){
   const providers=pages.map((page,i)=>({type:'bitmap',file:ns+':font/'+path+'_lore_'+i+'.png',height:size,ascent:Math.round(size*7/9),chars:page.rows}));
   providers.push({type:'reference',id:'minecraft:default'});
   await add('assets/'+ns+'/font/'+path+'_lore_'+size+'.json',JSON.stringify({providers}));
  }
 }
 if(motion(d))await add('assets/minecraft/shaders/core/text.vsh',await shader(d,shaderSource,atlas));
 return zip.close()
}
