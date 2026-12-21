import { ZipWriter, BlobWriter, BlobReader, TextReader, configure } from '@zip.js/zip.js';
configure({useWebWorkers:false});
export const EFFECTS=['None','Scroll up','Scroll down','Scroll left','Scroll right','Scroll up-right','Scroll up-left','Scroll down-right','Scroll down-left','Pulse','Embers','Glitch','Color cycle','Traveling light','Custom strip'];
export const TITLE_EFFECTS=['None','Wave','Jiggle','Float','Sway'];
const row=(text,color='#d4c8bc',italic=false)=>({text,color,italic,bold:false});
export const DEFAULT={title:'TERMINUS',style:'smpcore:terminus_design',item:'minecraft:paper',model:'smpcore:terminus',font:'Pixel',title_color:'#ffe7aa',title_bottom:'#a9793a',outline:'#5d3d80',background:'#130d1c',motif:'#30253c',frame:'#b8914d',corners:'#8465a5',opacity:248,pattern:'Compass',border_type:'Crystal',custom_background:'',custom_frame:'',background_effect:'Scroll up-right',frame_effect:'None',animation_frames:24,frame_ticks:2,animation_easing:'Smooth',animation_keys:[],background_strip:'',frame_strip:'',title_effect:'None',text_amplitude:1.5,text_cycles:2,custom_font_png:'',custom_font_chars:'',custom_font_height:14,custom_font_ascent:11,lore:[row('An impossibly old artifact.','#d4c8bc',true),row('Worn by centuries beneath the water.','#d4c8bc',true),row(''),row('ASCENSION','#f6c96e'),row('A path to the Eternal Garden.','#c7b1e8')]};
export const PRESETS={
 Terminus:DEFAULT,
 'Eradicator Mk II':{...DEFAULT,title:'ERADICATOR MK. II',style:'smpcore:eradicator_mk_ii_tooltip',item:'minecraft:netherite_sword',model:'smpcore:crucible',title_color:'#ff4949',title_bottom:'#9c101b',outline:'#8a151c',background:'#10080c',motif:'#2b1017',frame:'#a9272a',corners:'#530b17',pattern:'Runes',border_type:'Plain',background_effect:'None',frame_effect:'Traveling light',lore:[row('Forged from an Argent Core.','#a29a9a',true),row(''),row('Repair with Argent Cores.','#b8b0b0')]},
 Juniper:{...DEFAULT,title:'Juniper',style:'smpcore:juniper',item:'minecraft:bread',model:'',title_color:'#fff1b8',title_bottom:'#c88b43',outline:'#436347',background:'#0e1e17',motif:'#26402d',frame:'#9c773d',corners:'#516940',pattern:'Runes',border_type:'Double',background_effect:'Scroll up-right',frame_effect:'None',lore:[row("It's bread. Really good bread.",'#c9d1b0',true)]}
};
const rows='A:01110/10001/10001/11111/10001/10001/10001 B:11110/10001/10001/11110/10001/10001/11110 C:01111/10000/10000/10000/10000/10000/01111 D:11110/10001/10001/10001/10001/10001/11110 E:11111/10000/10000/11110/10000/10000/11111 F:11111/10000/10000/11110/10000/10000/10000 G:01111/10000/10000/10111/10001/10001/01111 H:10001/10001/10001/11111/10001/10001/10001 I:111/010/010/010/010/010/111 J:00111/00010/00010/00010/00010/10010/01100 K:10001/10010/10100/11000/10100/10010/10001 L:10000/10000/10000/10000/10000/10000/11111 M:10001/11011/10101/10101/10001/10001/10001 N:10001/11001/10101/10011/10001/10001/10001 O:01110/10001/10001/10001/10001/10001/01110 P:11110/10001/10001/11110/10000/10000/10000 Q:01110/10001/10001/10001/10101/10010/01101 R:11110/10001/10001/11110/10100/10010/10001 S:01111/10000/10000/01110/00001/00001/11110 T:11111/00100/00100/00100/00100/00100/00100 U:10001/10001/10001/10001/10001/10001/01110 V:10001/10001/10001/10001/10001/01010/00100 W:10001/10001/10001/10101/10101/11011/10001 X:10001/10001/01010/00100/01010/10001/10001 Y:10001/10001/01010/00100/00100/00100/00100 Z:11111/00001/00010/00100/01000/10000/11111 0:01110/10001/10011/10101/11001/10001/01110 1:010/110/010/010/010/010/111 2:01110/10001/00001/00010/00100/01000/11111 3:11110/00001/00001/01110/00001/00001/11110 4:00010/00110/01010/10010/11111/00010/00010 5:11111/10000/10000/11110/00001/00001/11110 6:01110/10000/10000/11110/10001/10001/01110 7:11111/00001/00010/00100/01000/01000/01000 8:01110/10001/10001/01110/10001/10001/01110 9:01110/10001/10001/01111/00001/00001/01110 .:0/0/0/0/0/0/1';
const glyphs=Object.fromEntries(rows.split(' ').map(s=>{const [k,v]=s.split(':');return[k,v.split('/')]}));
export function clone(d){return JSON.parse(JSON.stringify(d))}
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)), mod=(x,n)=>((x%n)+n)%n;
export function validate(d) {
 const id=/^[a-z0-9_.-]+:[a-z0-9_./-]+$/;
 for(const k of ['style','item','model']) if((k!=='model'||d[k])&&(!id.test(d[k])||d[k].split(':')[1].split('/').some(x=>!x||x==='.'||x==='..')))throw Error('Invalid '+k+' identifier');
 if(typeof d.title!=='string'||!d.title.trim()||d.title.length>80||/[\r\n]/.test(d.title))throw Error('Title must be 1–80 characters');
 for(const k of ['title_color','title_bottom','outline','background','motif','frame','corners'])if(!/^#[0-9a-f]{6}$/i.test(d[k]))throw Error('Invalid '+k+' color');
 if(!Array.isArray(d.lore)||d.lore.length>64)throw Error('Use no more than 64 lore lines');
 for(const r of d.lore)if(typeof r.text!=='string'||r.text.length>180||/[\r\n]/.test(r.text)||!/^#[0-9a-f]{6}$/i.test(r.color))throw Error('Invalid lore line');
 for(const layer of ['background','frame']){if(!EFFECTS.includes(d[layer+'_effect']))throw Error('Unknown layer effect');if(d[layer+'_effect']==='Custom strip'&&!d[layer+'_strip'])throw Error('Import the '+layer+' strip first')}
 if(!['Pixel','Vanilla','Custom bitmap'].includes(d.font)||!['Compass','Runes','Grid','Solid'].includes(d.pattern)||!['Crystal','Double','Plain'].includes(d.border_type))throw Error('Unknown font or style');
 if(!Number.isInteger(+d.animation_frames)||d.animation_frames<2||d.animation_frames>64||!Number.isInteger(+d.frame_ticks)||d.frame_ticks<1||d.frame_ticks>20)throw Error('Invalid animation duration');
 if(!Array.isArray(d.animation_keys)||d.animation_keys.length>100||d.animation_keys.some(k=>!Array.isArray(k)||k.length!==2||!Number.isInteger(+k[0])||!Number.isInteger(+k[1])||k[0]<0||k[0]>99||k[1]<0||k[1]>100))throw Error('Invalid animation keys');
 if(!TITLE_EFFECTS.includes(d.title_effect)||d.text_amplitude<0||d.text_amplitude>4||!Number.isInteger(+d.text_cycles)||d.text_cycles<1||d.text_cycles>12)throw Error('Invalid title motion');
 if(d.font==='Custom bitmap'&&(!d.custom_font_png||!d.custom_font_chars||new Set(Array.from(d.custom_font_chars)).size!==Array.from(d.custom_font_chars).length||d.custom_font_height<1||d.custom_font_ascent<0||d.custom_font_ascent>d.custom_font_height))throw Error('Import a bitmap font and its unique glyph characters');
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
  const im=await imageData(d[k]);if(k==='custom_font_png'){if(im.width%Array.from(d.custom_font_chars).length!==0||im.height>512||im.width>8192)throw Error('Font strip width must divide by glyph count')}else if(im.width!==100|| (k.endsWith('_strip')?(im.height%100||im.height<200||im.height>6400):im.height!==100))throw Error(k+' must be a 100px sprite or 2–64 frame strip');result[k]=im;
 } return result
}
export function baseSprites(d,assets={}){
 const bg=canvas(100,100),frame=canvas(100,100),g=bg.getContext('2d'),f=frame.getContext('2d');
 const alpha=clamp(+d.opacity,0,255)/255;
 for(let y=8;y<92;y++)for(let x=8;x<92;x++){
  const dx=mod(x-9,20)-10,dy=mod(y-9,20)-10,dist=Math.abs(dx)+Math.abs(dy);
  const s=d.pattern==='Compass'?(dist===6||dx===0&&Math.abs(dy)>=4&&Math.abs(dy)<=8||dy===0&&Math.abs(dx)>=4&&Math.abs(dx)<=8):d.pattern==='Runes'?(Math.abs(dx)===4&&Math.abs(dy)<7||Math.abs(dy)===6&&Math.abs(dx)<4||dx===dy&&Math.abs(dx)<4):d.pattern==='Grid'?dx===-10||dy===-10:false;
  pixel(g,x,y,css(rgb(s?d.motif:d.background),alpha))
 }
 f.strokeStyle=d.frame;f.strokeRect(9.5,9.5,81,81);
 if(d.border_type==='Double'){f.strokeStyle=d.corners;f.strokeRect(7.5,7.5,85,85)}
 if(d.border_type==='Crystal')for(const cy of [9,90])for(const cx of [9,90]){
  const sx=cx===9?1:-1,sy=cy===9?1:-1;
  for(let n=1;n<=5;n++){pixel(f,cx+sx*n,cy,d.title_color);pixel(f,cx,cy+sy*n,d.title_color)}
  for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const dist=Math.abs(dx)+Math.abs(dy);if(dist<=3)pixel(f,cx+dx,cy+dy,dist===0?d.title_color:dist===1?d.frame:d.corners)}
 }
 for(const [k,c] of [['custom_background',bg],['custom_frame',frame]])if(assets[k]){const x=c.getContext('2d');x.clearRect(0,0,100,100);x.drawImage(assets[k],0,0)}
 return {background:bg,frame}
}
function easing(t,name){return name==='Smooth'?t*t*(3-2*t):name==='Ease in'?t*t:name==='Ease out'?1-(1-t)**2:t}
function strength(d,phase){
 const keys=Array.from(new Map(d.animation_keys.map(k=>[+k[0],+k[1]]))).sort((a,b)=>a[0]-b[0]);
 if(!keys.length)return 1;if(keys.length===1)return keys[0][1]/100;
 const ext=[[keys.at(-1)[0]-100,keys.at(-1)[1]],...keys,[keys[0][0]+100,keys[0][1]]];
 for(let i=0;i<ext.length-1;i++){const [a,av]=ext[i],[b,bv]=ext[i+1];if(a<=phase*100&&phase*100<=b)return (av+(bv-av)*easing((phase*100-a)/(b-a),d.animation_easing))/100}return 1
}
const dirs={'Scroll up':[0,-1],'Scroll down':[0,1],'Scroll left':[-1,0],'Scroll right':[1,0],'Scroll up-right':[1,-1],'Scroll up-left':[-1,-1],'Scroll down-right':[1,1],'Scroll down-left':[-1,1]};
function hsv(h){const f=n=>{const k=mod(n+h*6,6);return Math.round(255*(1-.75*Math.max(0,Math.min(k,4-k,1))))};return[f(5),f(3),f(1)]}
export function animated(base,d,layer,index,assets={}){
 const effect=d[layer+'_effect'];if(effect==='None')return base;
 const out=canvas(100,100),g=out.getContext('2d');g.drawImage(base,0,0);
 const phase=mod(index,+d.animation_frames)/d.animation_frames,s=strength(d,phase);
 if(effect==='Custom strip'){const strip=assets[layer+'_strip'];if(!strip)return out;g.clearRect(0,0,100,100);g.drawImage(strip,0,Math.floor(phase*strip.height/100)*100,100,100,0,0,100,100);return out}
 const src=base.getContext('2d').getImageData(0,0,100,100),dst=g.getImageData(0,0,100,100),a=src.data,b=dst.data;
 const apply=(i,tar,t)=>{for(let k=0;k<3;k++)b[i+k]=Math.round(a[i+k]+(tar[k]-a[i+k])*clamp(t,0,1))};
 const target=rgb(d.title_color);
 if(dirs[effect]){
  const margin=layer==='background'?8:0,w=100-2*margin,period=layer==='background'&&!d.custom_background?20:w,shift=Math.floor(phase*period),[dx,dy]=dirs[effect];
  for(let y=margin;y<100-margin;y++)for(let x=margin;x<100-margin;x++){let from=((margin+mod(y-margin-dy*shift,period))*100+margin+mod(x-margin-dx*shift,period))*4,i=(y*100+x)*4;for(let k=0;k<4;k++)b[i+k]=Math.round(a[i+k]+(a[from+k]-a[i+k])*s)}
 }else if(effect==='Glitch'){
  if([2,7,8].includes(Math.floor(phase*12)))for(let n=0;n<3;n++){let y0=10+(index*17+n*23)%75,shift=Math.round(s*(4+n*2));for(let y=y0;y<y0+3;y++)for(let x=0;x<100;x++){let i=(y*100+x)*4,from=(y*100+mod(x-shift,100))*4;for(let k=0;k<4;k++)b[i+k]=a[from+k]}}
 }else if(effect==='Embers'){
  for(let n=0;n<17;n++){const t=mod(phase+(n*37%101)/101,1),x=12+n*23%76+Math.round(2*Math.sin((t+n)*Math.PI*2)),y=91-Math.round(t*83);apply((y*100+x)*4,target,s*Math.sin(t*Math.PI)*.82)}
 }else for(let y=0;y<100;y++)for(let x=0;x<100;x++){
  const i=(y*100+x)*4;if(!a[i+3])continue;
  if(effect==='Pulse')apply(i,target,s*.25*(1-Math.cos(phase*Math.PI*2)));
  else if(effect==='Color cycle')apply(i,hsv(phase),s*.45);
  else {const edges=[y,99-x,99-y,x],side=edges.indexOf(Math.min(...edges)),p=[x,99+y,297-x,396-y][side]/396;apply(i,target,Math.max(0,1-Math.abs(mod(p-phase+.5,1)-.5)/.12)*s)}
 }
 g.putImageData(dst,0,0);return out
}
export function fontAtlas(d,assets={}){
 if(d.font==='Vanilla')return null;
 if(d.font==='Custom bitmap'){
  const im=assets.custom_font_png;if(!im)return null;const c=canvas(im.width,im.height);c.getContext('2d').drawImage(im,0,0);return{canvas:c,chars:Array.from(d.custom_font_chars),height:+d.custom_font_height,ascent:+d.custom_font_ascent}
 }
 const chars=Array.from(new Set(Array.from(d.title.toUpperCase()).filter(c=>glyphs[c])));if(!chars.length)return null;
 const c=canvas(14*chars.length,18),g=c.getContext('2d'),top=rgb(d.title_color),bottom=rgb(d.title_bottom);
 chars.forEach((ch,i)=>{const points=[];glyphs[ch].forEach((r,y)=>Array.from(r).forEach((v,x)=>{if(v==='1')for(let dy=0;dy<2;dy++)for(let dx=0;dx<2;dx++)points.push([i*14+2+x*2+dx,2+y*2+dy])}));for(const [x,y]of points)for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)pixel(g,x+dx,y+dy,d.outline);for(const[x,y]of points)pixel(g,x,y,css(mix(top,bottom,(y-2)/13)))});
 return{canvas:c,chars,height:14,ascent:11}
}
export function textName(d,atlas){const name={text:d.font==='Pixel'?d.title.toUpperCase():d.title,color:atlas?'#ffffff':d.title_color,italic:false};if(atlas){name.font=d.style;name.shadow_color=0}return name}
async function marker(style){const b=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(style)));return[160+b[0]%96,160+b[1]%96]}
const motion=d=>d.title_effect!=='None'&&+d.text_amplitude>0;
export async function command(d,assets={}){
 validate(d);const atlas=fontAtlas(d,assets),name=textName(d,atlas);
 if(motion(d)){const[r,g]=await marker(d.style),hex=n=>n.toString(16).padStart(2,'0');name.extra=Array.from(name.text).map((ch,i)=>({text:ch,color:'#'+hex(r)+hex(g)+hex(100+i)}));name.text='';name.shadow_color=0}
 const comps=['minecraft:tooltip_style='+JSON.stringify(d.style),'minecraft:custom_name='+JSON.stringify(name),'minecraft:lore='+JSON.stringify(d.lore.map(r=>({text:r.text,color:r.color,bold:!!r.bold,italic:!!r.italic})))];
 if(d.model)comps.push('minecraft:item_model='+JSON.stringify(d.model));return '/give @s '+d.item+'['+comps.join(',')+']'
}
export function offset(d,phase,i){const t=Math.PI*2*phase*d.text_cycles,p=i*.73,a=+d.text_amplitude;switch(d.title_effect){case'Wave':return[0,a*Math.sin(t-p)];case'Jiggle':return[a*.55*Math.sin(3*t+2*p),a*.7*Math.cos(4*t-3*p)];case'Float':return[0,a*Math.sin(t)];case'Sway':return[a*.45*Math.cos(t+p),a*.8*Math.sin(t+p)];default:return[0,0]}}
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
function titleImage(d,atlas,index,ascii){
 const chars=Array.from(d.font==='Pixel'?d.title.toUpperCase():d.title),parts=[];
 for(const ch of chars){if(ch===' '){parts.push(canvas(4,14));continue}const at=atlas?.chars.indexOf(ch)??-1;if(at<0){parts.push(textImage(ch,d.title_color,false,false,ascii));continue}const w=atlas.canvas.width/atlas.chars.length,h=atlas.canvas.height,glyph=canvas(w,h);glyph.getContext('2d').drawImage(atlas.canvas,at*w,0,w,h,0,0,w,h);const width=Math.max(1,inkWidth(glyph));const c=canvas(Math.max(1,Math.round(width*atlas.height/h)),atlas.height),g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(glyph,0,0,width,h,0,0,c.width,c.height);parts.push(c)}
 const pad=motion(d)?5:0,out=canvas(Math.max(1,parts.reduce((a,b)=>a+b.width+1,0)+pad*2),Math.max(12,...parts.map(x=>x.height))+pad*2),g=out.getContext('2d');let x=pad;parts.forEach((p,i)=>{const[dx,dy]=offset(d,index/d.animation_frames,i);g.drawImage(p,x+Math.round(dx),pad+Math.round(dy));x+=p.width+1});return out
}
export function nineSlice(src,w,h,b,stretch){const c=canvas(w,h),g=c.getContext('2d');g.imageSmoothingEnabled=false;const s=[0,b,100-b,100],dx=[0,b,w-b,w],dy=[0,b,h-b,h];for(let y=0;y<3;y++)for(let x=0;x<3;x++){let sx=s[x],sy=s[y],sw=s[x+1]-sx,sh=s[y+1]-sy,tw=dx[x+1]-dx[x],th=dy[y+1]-dy[y];if(tw<=0||th<=0)continue;if(stretch)g.drawImage(src,sx,sy,sw,sh,dx[x],dy[y],tw,th);else for(let yy=0;yy<th;yy+=sh)for(let xx=0;xx<tw;xx+=sw){const a=Math.min(sw,tw-xx),b=Math.min(sh,th-yy);g.drawImage(src,sx,sy,a,b,dx[x]+xx,dy[y]+yy,a,b)}}return c}
export function preview(d,index,assets={},ascii=null){
 const atlas=fontAtlas(d,assets),rows=[titleImage(d,atlas,index,ascii),...d.lore.map(r=>textImage(r.text,r.color,r.italic,r.bold,ascii))],w=Math.max(42,...rows.map(r=>r.width+24)),h=Math.max(36,rows.reduce((a,r)=>a+r.height+1,26));
 const bases=baseSprites(d,assets),bg=animated(bases.background,d,'background',index,assets),frame=animated(bases.frame,d,'frame',index,assets),c=nineSlice(bg,w,h,9,false),g=c.getContext('2d');g.drawImage(nineSlice(frame,w,h,16,true),0,0);let y=12;rows.forEach((r,i)=>{g.drawImage(r,12,y);y+=r.height+(i===0?2:1)});return c
}
const png=c=>new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(Error('PNG encoding failed')),'image/png'));
const metadata=(b,stretch)=>({gui:{scaling:{type:'nine_slice',width:100,height:100,border:b,stretch_inner:stretch}}});
async function shader(d,source,atlas){
 if(!source)throw Error('Animated title export needs your original Minecraft 26.3 text.vsh. Upload it or set title motion to None.');
 const include='#include <minecraft:projection.glsl>',position='gl_Position = ProjMat * ModelViewMat * vec4(Position, 1.0);',color='vertexColor = Color;';
 if([include,position,color].some(s=>source.split(s).length!==2))throw Error('Unsupported text.vsh layout. Export with title motion set to None.');
 const[r,g]=await marker(d.style),name=textName(d,atlas),tint=rgb(name.color).map(n=>n+'.0/255.0').join(', '),duration=(d.animation_frames*d.frame_ticks/20).toFixed(8);
 const expr={Wave:'vec2(0.0, sin(t-p))',Jiggle:'vec2(0.55*sin(3.0*t+2.0*p), 0.7*cos(4.0*t-3.0*p))',Float:'vec2(0.0, sin(t))',Sway:'vec2(0.45*cos(t+p), 0.8*sin(t+p))'}[d.title_effect];
 return source.replace(include,include+'\n#if defined(IS_GUI)\n#include <minecraft:globals.glsl>\n#endif').replace(position,
 'vec3 tooltipPos = Position;\n    vec4 tooltipTint = Color;\n#if defined(IS_GUI)\n    ivec3 tag = ivec3(round(Color.rgb * 255.0));\n    int glyph = tag.b - 100;\n    if (tag.r == '+r+' && tag.g == '+g+' && glyph >= 0 && glyph < '+Array.from(name.text).length+') {\n        float t = 6.28318530718 * fract(GameTime * 1200.0 / '+duration+') * '+d.text_cycles+'.0;\n        float p = float(glyph) * 0.73;\n        tooltipPos.xy += '+(+d.text_amplitude).toFixed(8)+' * '+expr+';\n        tooltipTint.rgb = vec3('+tint+');\n    }\n#endif\n    gl_Position = ProjMat * ModelViewMat * vec4(tooltipPos, 1.0);').replace(color,'vertexColor = tooltipTint;')
}
export async function pack(d,assets={},shaderSource=''){
 validate(d);const [ns,path]=d.style.split(':'),base='assets/'+ns+'/textures/gui/sprites/tooltip/'+path,atlas=fontAtlas(d,assets);
 const zip=new ZipWriter(new BlobWriter('application/zip'));const add=(n,v)=>zip.add(n,typeof v==='string'?new TextReader(v):new BlobReader(v),{level:0});
 await add('pack.mcmeta',JSON.stringify({pack:{description:'GeekSMP Tooltip Studio · '+d.title,min_format:[97,1],max_format:[97,1]}}));
 const sprites=baseSprites(d,assets);
 for(const [layer,b,stretch] of [['background',9,false],['frame',16,true]]){
  const active=d[layer+'_effect']!=='None',count=active?+d.animation_frames:1,sheet=canvas(100,count*100),g=sheet.getContext('2d');for(let i=0;i<count;i++)g.drawImage(animated(sprites[layer],d,layer,i,assets),0,i*100);
  const meta=metadata(b,stretch);if(active)meta.animation={width:100,height:100,frametime:+d.frame_ticks,interpolate:false};
  await add(base+'_'+layer+'.png',await png(sheet));await add(base+'_'+layer+'.png.mcmeta',JSON.stringify(meta))
 }
 if(atlas){await add('assets/'+ns+'/textures/font/'+path+'.png',await png(atlas.canvas));await add('assets/'+ns+'/font/'+path+'.json',JSON.stringify({providers:[{type:'bitmap',file:ns+':font/'+path+'.png',height:atlas.height,ascent:atlas.ascent,chars:[atlas.chars.join('')]},{type:'reference',id:'minecraft:default'}]}))}
 if(motion(d))await add('assets/minecraft/shaders/core/text.vsh',await shader(d,shaderSource,atlas));
 return zip.close()
}
