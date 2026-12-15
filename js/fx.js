/* Efek visual: langit, partikel dunia, guncangan, ring, asap, popup, confetti, slow-mo, vignette */
const AM=[['#ffd6e7',.6,.3,3],['#d9b36a',.05,2,2],['#fff',.8,.2,3],['#5ec26a',.7,.4,3],['#ff8a3d',-.8,.2,2.5],['#fff',.2,.5,2],['#d4ff6b',0,0,2.5],['#e9c8ff',-.2,0,3],['#bbb',.4,.1,2],['#ff3d6e',-.6,.2,2.5]];
const fx={nt:null,ban:null,zm:1,sh:0,pp:[],cf:[],tr:[],pf:[],rg:[],slow:0,fade:1,vg:null,
reset(){this.nt=null;this.ban=null;this.zm=1;this.sh=0;this.pp=[];this.cf=[];this.tr=[];this.pf=[];this.rg=[];this.slow=0;this.fade=1},
shake(n){if(S.rf)return;this.sh=Math.max(this.sh,n)},
banner(t,s,col){this.ban={t,s,col,l:140}},
note(t,col){this.nt={t,col,l:300}},
drawNote(){const n=this.nt;if(!n)return;c.save();c.globalAlpha=Math.min(1,n.l/20);c.font='bold 14px system-ui';const L=[];let cur='';for(const x of n.t.split(' ')){if(c.measureText(cur+' '+x).width>470&&cur){L.push(cur);cur=x}else cur=cur?cur+' '+x:x}L.push(cur);const h=14+L.length*18,y=H-46-h;c.fillStyle='rgba(10,20,40,.9)';rr(W/2-250,y,500,h,10);c.fill();c.strokeStyle=n.col;c.lineWidth=2;c.stroke();c.fillStyle='#fff';c.textAlign='center';L.forEach((s,i)=>c.fillText(s,W/2,y+20+i*18));c.restore()},
drawBan(){const b=this.ban;if(!b)return;const k=b.l>120?(140-b.l)/20:b.l<20?b.l/20:1,e=1-Math.pow(1-k,3),x=W/2-(1-e)*W;c.save();c.globalAlpha=Math.min(1,k*2);c.fillStyle='rgba(10,20,40,.7)';c.fillRect(0,170,W,90);c.fillStyle=b.col;c.fillRect(0,170,W,4);c.fillRect(0,256,W,4);c.textAlign='center';c.font='800 38px system-ui';c.strokeStyle='rgba(0,0,0,.7)';c.lineWidth=5;c.strokeText(b.t,x,222);c.fillStyle='#fff';c.fillText(b.t,x,222);c.font='bold 18px system-ui';c.fillStyle=b.col;c.fillText(b.s,x,248);c.restore()},
popup(x,y,t,big){this.pp.push({x,y,t,big,l:big?60:50})},
puff(x,y,col){if(S.rf||this.pf.length>120)return;for(let i=0;i<5;i++)this.pf.push({x,y,vx:(Math.random()-.5)*3,vy:-Math.random()*2,r:5+Math.random()*6,l:30,c:col})},
ring(x,y,R,col){this.rg.push({x,y,R,l:24,c:col})},
confetti(){if(S.rf)return;for(let i=0;i<140;i++)this.cf.push({x:Math.random()*W,y:-Math.random()*200,vx:(Math.random()-.5)*3,vy:2+Math.random()*3,c:'hsl('+(Math.random()*360|0)+',90%,60%)',s:3+Math.random()*4})},
sky(w){if(S.rf)return;const t=tt,night=w==6||w==9;
if(!night&&w!=4){const g=c.createRadialGradient(820,90,10,820,90,170);g.addColorStop(0,'rgba(255,250,200,.95)');g.addColorStop(1,'rgba(255,250,200,0)');c.fillStyle=g;c.fillRect(600,0,360,300);
c.save();c.translate(820,90);c.rotate(t/400);c.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<8;i++){c.beginPath();c.moveTo(0,0);c.arc(0,0,460,i*.785,i*.785+.22);c.fill()}c.restore()}
if(night){for(let i=0;i<40;i++){c.globalAlpha=.4+.6*Math.abs(Math.sin(t/25+i));circ((i*97)%W,(i*53)%240,1.5,'#fff')}c.globalAlpha=1;circ(820,80,28,'#fff7d6');circ(810,72,26,WD[w][1][0])}
const a=AM[w];for(let i=0;i<32;i++){let x=((i*137+t*a[2]+Math.sin(t/30+i)*12)%W+W)%W,y=((i*83+t*a[1]*1.5)%H+H)%H;c.globalAlpha=w==6||w==7?.3+.7*Math.abs(Math.sin(t/20+i)):.8;circ(x,y,a[3],a[0])}c.globalAlpha=1},
update(){this.sh*=.88;if(this.ban&&--this.ban.l<=0)this.ban=null;if(this.nt&&--this.nt.l<=0)this.nt=null;this.zm=1+(this.zm-1)*.9;if(this.sh<.2)this.sh=0;if(this.slow>0)this.slow--;this.fade*=.93;
if(mode=='game')for(const b of fl)if(!b.dead&&Math.hypot(b.velocity.x,b.velocity.y)>3)this.tr.push({x:b.position.x,y:b.position.y,l:22,c:BC[b.t]});
for(const t of this.tr)t.l--;this.tr=this.tr.filter(t=>t.l>0);
for(const p of this.pf){p.x+=p.vx;p.y+=p.vy;p.r+=.4;p.l--}this.pf=this.pf.filter(p=>p.l>0);
for(const r of this.rg)r.l--;this.rg=this.rg.filter(r=>r.l>0);
for(const p of this.pp){p.y-=1;p.l--}this.pp=this.pp.filter(p=>p.l>0);
for(const p of this.cf){p.x+=p.vx;p.y+=p.vy}this.cf=this.cf.filter(p=>p.y<H+20)},
applyShake(){if(!S.rf&&this.zm>1.002){c.translate(W/2,H/2);c.scale(this.zm,this.zm);c.translate(-W/2,-H/2)}if(this.sh)c.translate((Math.random()-.5)*this.sh,(Math.random()-.5)*this.sh)},
draw(){this.drawBan();this.drawNote();for(const p of this.pf){c.globalAlpha=p.l/30*.6;circ(p.x,p.y,p.r,p.c)}
for(const t of this.tr){c.globalAlpha=t.l/22*.6;circ(t.x,t.y,5*t.l/22,t.c)}
for(const r of this.rg){c.globalAlpha=r.l/24;c.strokeStyle=r.c;c.lineWidth=2+6*r.l/24;c.beginPath();c.arc(r.x,r.y,r.R*(1-r.l/24)+8,0,7);c.stroke()}
c.textAlign='center';c.lineWidth=3;c.strokeStyle='rgba(0,0,0,.6)';
for(const p of this.pp){c.globalAlpha=Math.min(1,p.l/25);c.font=p.big?'800 28px system-ui':'bold 16px system-ui';c.fillStyle=p.big?'#ffd23f':'#fff';c.strokeText(p.t,p.x,p.y);c.fillText(p.t,p.x,p.y)}
for(const p of this.cf){c.globalAlpha=1;c.fillStyle=p.c;c.fillRect(p.x,p.y,p.s,p.s*.6)}
c.globalAlpha=1;c.textAlign='left';
if(mode=='game'){if(!this.vg){const g=c.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.9);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.35)');this.vg=g}c.fillStyle=this.vg;c.fillRect(0,0,W,H);
if(this.fade>.02){c.fillStyle='rgba(10,20,40,'+this.fade+')';c.fillRect(0,0,W,H)}}}};
