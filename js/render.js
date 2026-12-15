/* ===== DRAW ===== */
function circ(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function bird(x,y,col,a,s){c.save();c.translate(x,y);c.rotate(a||0);c.scale(s||1,s||1);if(s==.65){c.fillStyle='#fffbe6';c.beginPath();c.ellipse(0,0,14,18,0,0,7);c.fill();c.strokeStyle='#caa';c.lineWidth=2;c.stroke();c.restore();return}const im=IMG['b'+BT[col]];if(ok(im)){const k=42/Math.max(im.naturalWidth,im.naturalHeight);c.scale(k,k);c.drawImage(im,-im.naturalWidth/2,-im.naturalHeight/2);c.restore();return}circ(0,0,14,col);circ(0,6,8,'rgba(255,255,255,.35)');circ(5,-4,4.5,'#fff');circ(10,-4,4.5,'#fff');circ(6,-4,2,'#111');circ(11,-4,2,'#111');c.fillStyle='#ff9800';c.beginPath();c.moveTo(12,1);c.lineTo(22,5);c.lineTo(12,9);c.fill();c.strokeStyle='#111';c.lineWidth=2;c.beginPath();c.moveTo(2,-10);c.lineTo(12,-7);c.stroke();c.restore()}
function pg(b){c.save();c.translate(b.position.x,b.position.y);c.rotate(b.angle);const r=b.r;const im=IMG['p'+pigKey(b)];if(ok(im)){c.save();const k=r*2.75/Math.max(im.naturalWidth,im.naturalHeight);c.scale(k,k);c.drawImage(im,-im.naturalWidth/2,-im.naturalHeight/2);c.restore();if(b.hp<b.mhp*.5){c.font='14px system-ui';c.textAlign='center';c.fillText('✦ ✦',0,-r*1.1)}c.restore();return}circ(0,0,r,b.hp<b.mhp*.5?'#c9a8f0':'#9a5ae0');c.strokeStyle='#2a1c46';c.lineWidth=2;c.beginPath();c.arc(0,0,r,0,7);c.stroke();circ(-r*.35,-r*.25,r*.22,'#fff');circ(r*.35,-r*.25,r*.22,'#fff');if((tt+(b.id||0)*37)%200<6){c.fillStyle='#2a1c46';c.fillRect(-r*.55,-r*.27,r*.4,r*.06);c.fillRect(r*.15,-r*.27,r*.4,r*.06)}else{circ(-r*.3,-r*.25,r*.1,'#111');circ(r*.4,-r*.25,r*.1,'#111')}c.fillStyle='#b88af0';c.beginPath();c.ellipse(0,r*.25,r*.4,r*.28,0,0,7);c.fill();circ(-r*.13,r*.25,r*.06,'#2a1c46');circ(r*.13,r*.25,r*.06,'#2a1c46');if(b.hp<b.mhp*.5)circ(0,r*.62,r*.13,'#3d1a1a');
if(r>20){c.fillStyle='#ffd23f';c.beginPath();c.moveTo(-r*.5,-r*.8);c.lineTo(-r*.5,-r*1.3);c.lineTo(-r*.2,-r*.95);c.lineTo(0,-r*1.35);c.lineTo(r*.2,-r*.95);c.lineTo(r*.5,-r*1.3);c.lineTo(r*.5,-r*.8);c.fill()}c.restore()}
function drawScene(){tt++;const w=mode=='game'?((lv-1)/10|0)%10:0,D=WD[w];let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,D[1][0]);g.addColorStop(1,D[1][1]);c.fillStyle=g;c.fillRect(0,0,W,H);fx.sky(w);
c.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<5;i++){const x=((i*230+tt*.25*(1+i%3*.4))%1200)-120,y=50+i*37%150;c.beginPath();c.ellipse(x,y,50,16,0,0,7);c.fill();c.beginPath();c.ellipse(x+28,y-10,32,14,0,0,7);c.fill()}
for(let L=0;L<2;L++){c.fillStyle=`rgba(0,0,0,${.1+L*.1})`;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=20)c.lineTo(x,GY-50-L*35+Math.sin(x/(90+L*60)+L*2)*(25+L*8));c.lineTo(W,H);c.fill()}
c.fillStyle=D[2];c.fillRect(0,GY,W,H-GY);c.fillStyle='rgba(0,0,0,.2)';c.fillRect(0,GY,W,6);c.fillStyle='rgba(255,255,255,.22)';for(let x=0;x<W;x+=14){const h=6+(x*7%5)+Math.sin(tt/30+x)*1.5;c.beginPath();c.moveTo(x,GY);c.lineTo(x+4,GY-h);c.lineTo(x+8,GY);c.fill()}
if(mode!='game'){for(let i=0;i<5;i++)bird(((tt*(2+i)+i*300)%1100)-60,110+i*60+Math.sin(tt/20+i)*18,BC['rbkyo'[i]],Math.sin(tt/20+i)*.2);pg({position:{x:880,y:GY+6+Math.sin(tt/25)*8},angle:Math.sin(tt/40)*.15,r:42,hp:9,mhp:9,id:3});return}
c.strokeStyle='#6b3f1d';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(SX,GY);c.lineTo(SX,SY+25);c.lineTo(SX-18,SY+2);c.moveTo(SX,SY+25);c.lineTo(SX+18,SY+2);c.stroke();
if(drag&&cur){c.strokeStyle='#3a1c0a';c.lineWidth=5;c.beginPath();c.moveTo(SX-18,SY+4);c.lineTo(mx,my);c.lineTo(SX+18,SY+4);c.stroke();
let x=mx,y=my,vx=(SX-mx)*.2,vy=(SY-my)*.2;const N=aimOn?70:24;for(let i=0;i<N;i++){x+=vx;y+=vy;vy+=.278;vx*=.99;vy*=.99;if(i%3==0&&y<GY){c.fillStyle='rgba(255,255,255,'+(.9-i/N*.7)+')';c.beginPath();c.arc(x,y,4-i/N*2,0,7);c.fill()}}const pw=Math.round(Math.hypot(SX-mx,SY-my)/85*100);c.fillStyle='#fff';c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=3;c.font='bold 14px system-ui';c.textAlign='center';c.strokeText(pw+'%',mx,my-24);c.fillText(pw+'%',mx,my-24);c.textAlign='left'}
for(const b of Composite.allBodies(E.world)){if(b.label=='ground'||b.dead)continue;if(b.frz>0){c.strokeStyle='#9fe3ff';c.lineWidth=4;c.beginPath();c.arc(b.position.x,b.position.y,(b.r||Math.max(b.w||20,b.h||20)/2)+4,0,7);c.stroke();b.frz--}
if(b.label=='bird'){bird(b.position.x,b.position.y+(b.isStatic&&!drag?Math.sin(tt/12)*2:0),BC[b.t],b.angle,b.sc)}
else if(b.label=='pig')pg(b)
else drawBlock(b)}
for(const p of parts){c.fillStyle=p.c;c.globalAlpha=p.l/35;c.fillRect(p.x,p.y,p.s,p.s)}c.globalAlpha=1;
if(EDU)ansTags();
for(let i=0;i<q.length;i++)bird(28+i*34,H-24-Math.abs(Math.sin(tt/18+i))*5,BC[q[i]],0);
hudDraw(w);c.fillStyle='#fff';c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=4;c.font='bold 18px system-ui';
if(lv==1&&st=='aim'&&!drag){const k=(tt%90)/90;c.fillStyle='rgba(255,255,255,'+(1-k)+')';c.beginPath();c.arc(SX-k*70,SY+k*30,10,0,7);c.fill();c.font='bold 18px system-ui';c.fillStyle='#fff'}if(lv<=2&&st=='aim'&&!drag&&!fx.nt){const hy=EDU?122:90;c.textAlign='center';c.strokeText('Tarik burung ke belakang lalu lepas!',W/2,hy);c.fillText('Tarik burung ke belakang lalu lepas!',W/2,hy)}
if(lv<=2&&st=='fly'&&lv==2&&!EDU&&fl.some(b=>b.t!='r')){c.textAlign='center';c.strokeText('Ketuk layar untuk skill burung!',W/2,90);c.fillText('Ketuk layar untuk skill burung!',W/2,90)}
c.textAlign='left'}

function draw(){c.setTransform(CK,0,0,CK,0,0);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.save();fx.applyShake();drawScene();fx.draw();c.restore()}

function rr(x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function pill(x,y,w,t,col){c.fillStyle='rgba(10,20,40,.55)';rr(x,y,w,30,15);c.fill();c.strokeStyle=col||'rgba(255,255,255,.35)';c.lineWidth=2;c.stroke();c.fillStyle='#fff';c.font='bold 15px system-ui';c.textAlign='center';c.fillText(t,x+w/2,y+20)}
function hudDraw(w){if(EDU&&eq)eduHud();if(cur&&st=='aim')pill(W/2-170,H-40,340,BS[cur.t].n+' — '+(EDU||cur.t=='r'?'Burung biasa, tanpa kekuatan':BS[cur.t].d),BC[cur.t]);pill(150,8,230,'Level '+lv+' · '+WD[w][0]);if(lv%10==0)pill(390,8,200,'BOSS: '+BOSS[w],'#ff5252');pill(W-250,8,110,String(score),null,'star');pill(W-130,8,120,pigs+' glub',null,'pig');
let bo=null;for(const b of Composite.allBodies(E.world))if(b.label=='pig'&&b.r>20&&!b.dead)bo=b;
if(bo){const f=Math.max(0,bo.hp/bo.mhp);c.fillStyle='rgba(0,0,0,.55)';rr(W/2-100,46+(EDU?112:0),200,12,6);c.fill();if(f>.02){c.fillStyle=f>.5?'#6bdc4a':f>.25?'#ffb300':'#ff4040';rr(W/2-98,48+(EDU?112:0),196*f,8,4);c.fill()}}
c.textAlign='left'}

function drawBlock(b){const M=MT[b.m],w=b.w,h=b.h;c.save();c.translate(b.position.x,b.position.y);c.rotate(b.angle);if(b.m=='g'||b.m=='i')c.globalAlpha=.85;
c.fillStyle=M.c;c.fillRect(-w/2,-h/2,w,h);const g=c.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.25)');c.fillStyle=g;c.fillRect(-w/2,-h/2,w,h);
c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=2;c.strokeRect(-w/2,-h/2,w,h);c.lineWidth=1;c.strokeStyle='rgba(0,0,0,.18)';
if(b.m=='w'){const L=Math.max(w,h);for(let i=-L/2+8;i<L/2-4;i+=9){c.beginPath();if(w>=h){c.moveTo(i,-h/2+3);c.lineTo(i+3,h/2-3)}else{c.moveTo(-w/2+3,i);c.lineTo(w/2-3,i+3)}c.stroke()}}
if(b.m=='s'){c.fillStyle='rgba(0,0,0,.15)';for(let i=0;i<5;i++)c.fillRect(-w/2+((i*37)%Math.max(1,w-6))+2,-h/2+((i*23)%Math.max(1,h-6))+2,3,3)}
if(b.m=='m'){c.fillStyle='rgba(255,255,255,.5)';for(const[x,y]of[[-w/2+4,-h/2+4],[w/2-4,-h/2+4],[-w/2+4,h/2-4],[w/2-4,h/2-4]]){c.beginPath();c.arc(x,y,1.6,0,7);c.fill()}}
if(b.m=='g'||b.m=='i'){c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.beginPath();c.moveTo(-w/2+3,h/2-3);c.lineTo(-w/2+Math.min(w,h)*.6,-h/2+3);c.stroke()}
if(b.m=='t'){c.fillStyle='#fff';c.font='bold 9px system-ui';c.textAlign='center';c.fillText('TNT',0,3)}
c.globalAlpha=1;if(b.hp<b.mhp*.5){c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=1.5;c.beginPath();c.moveTo(-w*.3,-h*.3);c.lineTo(0,h*.1);c.lineTo(w*.2,-h*.2);c.moveTo(0,h*.1);c.lineTo(-w*.1,h*.4);c.stroke()}c.restore()}
