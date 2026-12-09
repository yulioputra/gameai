/* Efek visual v10: partikel bergambar PNG (assets/images/effects), latar dunia, sinar matahari, vignette, ledakan, jejak burung, kilat bos */
const FX2={im:{},tc:{},p:[],fl:0,bg:{},c:0,
ld(){const F={glow:'glow_soft_256',core:'glow_core_128',ring:'shockwave_ring_512',thick:'shockwave_thick_512',star:'spark_star_256',s1:'smoke_puff_1_256',s2:'smoke_puff_2_256',s3:'smoke_puff_3_256',rays:'god_rays_1024',vig:'vignette_960x540',d1:'debris_chip_1_128',d2:'debris_chip_2_128',d3:'debris_chip_3_128',d4:'debris_chip_4_128'};for(const n in F){const i=new Image();i.src='assets/images/effects/'+F[n]+'.png';this.im[n]=i}},
bgi(w){if(this.bg[w])return this.bg[w];const N=['green_hills','desert_kingdom','frozen_mountain','jungle_adventure','volcano_island','sky_kingdom','dark_forest','crystal_world','glub_fortress','final_kingdom'],i=new Image();i.src='assets/images/backgrounds/world'+String(w+1).padStart(2,'0')+'_'+N[w]+'.png';return this.bg[w]=i},
tint(n,col){const k=n+col;if(this.tc[k])return this.tc[k];const s=this.im[n];if(!ok(s))return null;const v=document.createElement('canvas');v.width=s.naturalWidth;v.height=s.naturalHeight;const g=v.getContext('2d');g.drawImage(s,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,v.width,v.height);return this.tc[k]=v},
add(o){if(S.rf)return;if(this.p.length>280)this.p.shift();this.p.push(Object.assign({vx:0,vy:0,g:0,l:30,s:30,sg:0,a:1,r:0,vr:0,n:'glow',col:'#fff',ad:1},o,{m:o.l||30}))},
rnd(a,b){return a+Math.random()*(b-a)},
boom(x,y,R){if(S.rf)return;this.fl=Math.max(this.fl,.5);
this.add({x,y,n:'thick',col:'#ffb04a',l:26,s:R*.6,sg:R*2.6,a:.9});this.add({x,y,n:'ring',col:'#ffffff',l:34,s:R*.4,sg:R*3.2,a:.8});this.add({x,y,n:'core',col:'#fff4c0',l:16,s:R*1.6,sg:R*.8});
for(let i=0;i<12;i++){const a=this.rnd(0,6.28),v=this.rnd(.5,3);this.add({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.6,n:'s'+(1+i%3),col:'#3a322c',ad:0,l:this.rnd(50,80),s:R*.45,sg:R*.9,a:.55,r:this.rnd(0,6),vr:this.rnd(-.04,.04)})}
for(let i=0;i<24;i++){const a=this.rnd(0,6.28),v=this.rnd(1,6);this.add({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,g:.13,n:'glow',col:i%2?'#ff7a1a':'#ffd23f',l:this.rnd(30,60),s:14,sg:-10})}
for(let i=0;i<6;i++)this.add({x,y,n:'star',col:'#fff2a0',l:24,s:20,sg:R*.8,r:this.rnd(0,3),vr:this.rnd(-.1,.1)})},
pig(x,y){if(S.rf)return;this.add({x,y,n:'core',col:'#ffe27a',l:18,s:30,sg:70});this.add({x,y,n:'ring',col:'#c58bff',l:24,s:20,sg:110,a:.8});
for(let i=0;i<9;i++){const a=this.rnd(0,6.28),v=this.rnd(1,4);this.add({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,g:.1,n:'star',col:i%2?'#ffd23f':'#fff',l:this.rnd(30,50),s:16,sg:6,r:this.rnd(0,3),vr:this.rnd(-.15,.15)})}
for(let i=0;i<5;i++)this.add({x,y,vx:this.rnd(-1.5,1.5),vy:this.rnd(-1,-.2),n:'s'+(1+i%3),col:'#ffffff',ad:0,l:40,s:20,sg:36,a:.5})},
chips(x,y,col){if(S.rf)return;for(let i=0;i<8;i++){const a=this.rnd(0,6.28),v=this.rnd(1,4);this.add({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,g:.16,n:'d'+(1+i%4),col:col||'#c68642',ad:0,l:this.rnd(28,46),s:this.rnd(9,16),sg:-4,r:this.rnd(0,6),vr:this.rnd(-.25,.25)})}},
phase(x,y){this.fl=1;for(let i=0;i<3;i++)this.add({x,y,n:'ring',col:['#ff4d6d','#ffb300','#ffffff'][i],l:40+i*8,s:30,sg:420+i*120,a:.9});for(let i=0;i<14;i++){const a=i/14*6.28;this.add({x,y,vx:Math.cos(a)*5,vy:Math.sin(a)*5,n:'star',col:'#ffd23f',l:36,s:26,sg:10,r:a})}},
upd(){this.c++;this.fl*=.88;if(!S.rf){const w=mode=='game'?((lv-1)/10|0)%10:0;if(this.c%14==0)this.add({x:this.rnd(0,W),y:H+10,vx:this.rnd(-.3,.3),vy:this.rnd(-.8,-.3),n:'glow',col:WD[w][1][1],l:240,s:this.rnd(18,50),a:.35});
if(mode=='game')for(const b of Composite.allBodies(E.world)){if(b.label!='bird'||b.isStatic||b.dead)continue;const sp=Math.hypot(b.velocity.x,b.velocity.y);if(sp>2.5){this.add({x:b.position.x,y:b.position.y,n:'glow',col:BC[b.t]||'#fff',l:22,s:34,sg:-18,a:.75});if(this.c%3==0)this.add({x:b.position.x,y:b.position.y,vx:this.rnd(-.6,.6),vy:this.rnd(-.6,.6),n:'star',col:'#fff',l:18,s:14,sg:-8,r:this.rnd(0,3)})}}}
for(const p of this.p){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.r+=p.vr;p.l--}this.p=this.p.filter(p=>p.l>0)},
draw(){if(!paused)this.upd();c.save();for(const p of this.p){const k=1-p.l/p.m,sz=Math.max(1,p.s+p.sg*k),im=this.tint(p.n,p.col);if(!im)continue;c.globalAlpha=Math.max(0,p.a*(1-k)**.8);c.globalCompositeOperation=p.ad?'lighter':'source-over';c.save();c.translate(p.x,p.y);c.rotate(p.r);c.drawImage(im,-sz/2,-sz/2,sz,sz);c.restore()}
if(mode=='game'&&!S.rf)for(const b of Composite.allBodies(E.world)){if(b.label!='pig'||b.dead)continue;const pu=.5+.5*Math.sin(this.c/8);c.globalCompositeOperation='lighter';if(b.v=='tnt'){const g=this.tint('glow','#ff3b2f');if(g){c.globalAlpha=.25+.3*pu;c.drawImage(g,b.position.x-b.r*2.2,b.position.y-b.r*2.2,b.r*4.4,b.r*4.4)}}if(b.sh>0){const g=this.tint('ring','#7fe8ff');if(g){c.globalAlpha=.6+.3*pu;const s=b.r*5.2+pu*8;c.drawImage(g,b.position.x-s/2,b.position.y-s/2,s,s)}}}
c.globalCompositeOperation='source-over';if(this.fl>.02&&!S.rf){c.globalAlpha=Math.min(.7,this.fl);c.fillStyle='#fff';c.fillRect(-30,-30,W+60,H+60)}
if(!S.rf&&ok(this.im.vig)){c.globalAlpha=.85;c.drawImage(this.im.vig,-8,-8,W+16,H+16)}c.restore();c.globalAlpha=1;c.globalCompositeOperation='source-over'}};
FX2.ld();
(function(){const _sky=fx.sky,_fd=fx.draw,_rg=fx.ring,_rs=fx.reset;
fx.sky=function(w){const i=FX2.bgi(w);if(ok(i))c.drawImage(i,0,0,W,H);_sky.call(this,w);const r=FX2.im.rays;if(!S.rf&&ok(r)&&w!=6&&w!=9){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.14;c.translate(W*.28,H*.18);c.rotate(tt/900);const s=W*1.6;c.drawImage(r,-s/2,-s/2,s,s);c.restore()}};
fx.draw=function(){_fd.call(this);FX2.draw()};
fx.ring=function(x,y,R,col){_rg.call(this,x,y,R,col);FX2.add({x,y,n:'thick',col:col||'#fff',l:22,s:R*.5,sg:R*1.8,a:.7})};
fx.reset=function(){_rs.call(this);FX2.p=[];FX2.fl=0}})();
