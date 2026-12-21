
import assert from 'node:assert/strict';
import {ZipReader,BlobReader,TextWriter} from '@zip.js/zip.js';
class Canvas{
 constructor(){this.w=1;this.h=1;this.data=new Uint8ClampedArray(4);this.ctx=new Context(this)}
 get width(){return this.w}set width(v){this.w=Math.floor(v);this.data=new Uint8ClampedArray(this.w*this.h*4)}
 get height(){return this.h}set height(v){this.h=Math.floor(v);this.data=new Uint8ClampedArray(this.w*this.h*4)}
 getContext(){return this.ctx}toBlob(cb){cb(new Blob(['mock pixel canvas'],{type:'image/png'}))}
}
function color(s){if(!s)return [0,0,0,255];if(s.startsWith('#'))return [parseInt(s.slice(1,3),16),parseInt(s.slice(3,5),16),parseInt(s.slice(5,7),16),255];const vals=s.match(/[\d.]+/g).map(Number);return [vals[0],vals[1],vals[2],Math.round((vals[3]??1)*255)]}
class Context{
 constructor(c){this.c=c;this.fillStyle='#000000';this.strokeStyle='#000000';this.globalAlpha=1}
 rect(x,y,w,h,v){for(let j=Math.max(0,Math.floor(y));j<Math.min(this.c.h,y+h);j++)for(let i=Math.max(0,Math.floor(x));i<Math.min(this.c.w,x+w);i++)this.c.data.set(v,(j*this.c.w+i)*4)}
 fillRect(x,y,w,h){this.rect(x,y,w,h,color(this.fillStyle))}
 clearRect(x,y,w,h){this.rect(x,y,w,h,[0,0,0,0])}
 strokeRect(x,y,w,h){const v=color(this.strokeStyle);x=Math.floor(x);y=Math.floor(y);this.rect(x,y,w+1,1,v);this.rect(x,y+h, w+1,1,v);this.rect(x,y,1,h+1,v);this.rect(x+w,y,1,h+1,v)}
 getImageData(){return {data:new Uint8ClampedArray(this.c.data)}}
 putImageData(v){this.c.data.set(v.data)}
 drawImage(src,...args){let [sx,sy,sw,sh,dx,dy,dw,dh]=args;if(args.length===2){dx=sx;dy=sy;sx=sy=0;sw=dw=src.width;sh=dh=src.height}else if(args.length===4){dx=sx;dy=sy;dw=sw;dh=sh;sx=sy=0;sw=src.width;sh=src.height}for(let y=0;y<dh;y++)for(let x=0;x<dw;x++){const xx=Math.floor(dx+x),yy=Math.floor(dy+y),ix=Math.floor(sx+x*sw/dw),iy=Math.floor(sy+y*sh/dh);if(xx<0||yy<0||xx>=this.c.w||yy>=this.c.h||ix<0||iy<0||ix>=src.width||iy>=src.height)continue;this.c.data.set(src.data.slice((iy*src.width+ix)*4,(iy*src.width+ix)*4+4),(yy*this.c.w+xx)*4)}}
 measureText(s){return{width:s.length*5}}fillText(){}
}
globalThis.document={createElement:()=>new Canvas()};
const m=await import('./src/engine.js');
const {DEFAULT,EFFECTS,TITLE_EFFECTS,FONTS,BORDERS,PATTERNS,normalize,validate,baseSprites,animated,offset,fontAtlas,pack}=m;
const assets={};let checks=0;
for(const pattern of PATTERNS)for(const border_type of BORDERS){const d={...DEFAULT,pattern,border_type};validate(d);const b=baseSprites(d,assets);assert(b.background.data.some(Boolean));assert(b.frame.data.some(Boolean));checks++}
for(const effect of EFFECTS.filter(e=>e!=='Custom strip'))for(const layer of ['background','frame']){
 const d={...DEFAULT,[layer+'_effect']:effect,[layer+'_secondary']:'Shimmer',border_type:'Ornate'};
 const base=baseSprites(d,assets)[layer];const first=animated(base,d,layer,0,assets),last=animated(base,d,layer,d.animation_frames,assets),later=animated(base,d,layer,7,assets);assert.deepEqual(first.data,last.data, effect+' loop');assert(later.data.some(Boolean));checks++
}
for(const font of FONTS.filter(f=>!['Vanilla','Custom bitmap'].includes(f))){const d={...DEFAULT,font,title:'ERADICATOR MK. II!'};const atlas=fontAtlas(d);assert(atlas.chars.includes('!'));assert(atlas.canvas.data.some(Boolean));checks++}
for(const title_effect of TITLE_EFFECTS){const d={...DEFAULT,title_effect};for(let i=0;i<10;i++){const a=offset(d,0,i),b=offset(d,1,i);assert(a.every(Number.isFinite));assert(a.every((v,n)=>Math.abs(v-b[n])<1e-9))}checks++}
const d=normalize({...DEFAULT,background_effect:'None',background_secondary:'Aurora',frame_effect:'Pulse',font:'Tech',animation_frames:4,animation_interpolate:true,title_effect:'Cascade'});
const shader='#include <minecraft:projection.glsl>\nvoid main(){\ngl_Position = ProjMat * ModelViewMat * vec4(Position, 1.0);\nvertexColor = Color;\n}';
const zip=await pack(d,assets,shader),reader=new ZipReader(new BlobReader(zip)),entries=await reader.getEntries();
const meta=entries.find(e=>e.filename.endsWith('_background.png.mcmeta'));assert(meta);const data=JSON.parse(await meta.getData(new TextWriter()));assert.equal(data.animation.interpolate,true);const se=entries.find(e=>e.filename.endsWith('text.vsh'));const output=await se.getData(new TextWriter());assert(output.includes('pow(max'));assert(!output.includes('undefined'));await reader.close();
console.log({checks,effects:EFFECTS.length,motions:TITLE_EFFECTS.length,fonts:FONTS.length,borders:BORDERS.length,patterns:PATTERNS.length,zip:entries.length});

const old={...DEFAULT};delete old.background_slice;delete old.frame_slice;delete old.background_stretch;delete old.frame_stretch;delete old.lore_variants;delete old.active_lore_variant;
assert.deepEqual(m.scalingFor(old,'background'),{border:9,stretch:false});assert.deepEqual(m.scalingFor(old,'frame'),{border:16,stretch:true});
const advanced=normalize({...old,background_slice:12,background_stretch:false,frame_slice:12,frame_stretch:false,frame_effect:'Glyph scroll',frame_glyph_text:'MKI123',frame_glyph_color:'#ff3030',frame_glyph_scale:1,frame_glyph_opacity:35,frame_glyph_direction:'Down',animation_frames:4,active_lore_variant:'hot',lore_variants:[{id:'hot',name:'Overheated',lore:[{text:'Overheated!',color:'#ff0000',bold:true,italic:false}]}]});
assert.equal(m.loreFor(advanced)[0].text,'Overheated!');assert((await m.command(advanced)).includes('Overheated!'));assert(!(await m.command({...advanced,active_lore_variant:''})).includes('Overheated!'));assert.throws(()=>validate({...advanced,frame_slice:50}));assert.throws(()=>validate({...advanced,active_lore_variant:'absent'}));
const advancedZip=await pack(advanced),advancedReader=new ZipReader(new BlobReader(advancedZip));for(const e of (await advancedReader.getEntries()).filter(e=>e.filename.endsWith('.png.mcmeta'))){const j=JSON.parse(await e.getData(new TextWriter()));assert.equal(j.gui.scaling.border,12);assert.equal(j.gui.scaling.stretch_inner,false)}await advancedReader.close();
const border=baseSprites(advanced,assets).frame;assert.notDeepEqual(animated(border,advanced,'frame',0,assets).data,border.data);assert.deepEqual(animated(border,advanced,'frame',0,assets).data,animated(border,advanced,'frame',4,assets).data);
console.log('Advanced regression passed: legacy defaults, metadata, variant commands, validation and glyph loop.');

const cacheDesign=normalize({...DEFAULT,title:'Cache test',font:'Heavy',background_effect:'Scroll up-right',background_secondary:'Stars',frame_effect:'Sparks',frame_secondary:'Frost',title_effect:'Sway'}),cacheAssets={};
const renderer=m.createPreviewRenderer(cacheDesign,cacheAssets);const p0=renderer.render(0),p1=renderer.render(1);assert.equal(renderer.render(0),p0);assert.equal(renderer.render(1),p1);assert.notEqual(p0,p1);
const still=m.createPreviewRenderer({...cacheDesign,background_effect:'None',background_secondary:'None',frame_effect:'None',frame_secondary:'None',title_effect:'None'},cacheAssets);assert(!still.animated);assert.equal(still.render(5),still.render(0));
console.log('Preview cache: repeated frame reuse and static playback detection passed.');
