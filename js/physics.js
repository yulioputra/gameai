/* ===== PHYSICS ===== */
function cs(ev){if(tick<60)return;for(const p of ev.pairs){const a=p.bodyA,b=p.bodyB,sp=Math.hypot(a.velocity.x-b.velocity.x,a.velocity.y-b.velocity.y);if(sp<3)continue;hit(a,b,sp);hit(b,a,sp);if(sp>7)AU.play('hit');if(sp>11)fx.shake(Math.min(10,sp*.5));(()=>{const s=p.collision&&p.collision.supports&&p.collision.supports[0];if(s&&sp>5)fx.puff(s.x,s.y,'#e8e0d0')})()}}
function hit(a,b,sp){if(a.egg)a.pop=1;if(a.label=='bird'&&!a.hit)a.hit=1;if(a.hp==null||a.dead)return;a.hp-=(sp-2.5)*Math.sqrt(Math.min(b.mass,6))*3}
function boom(x,y,R,src,k){k=k||1;AU.play('boom');fx.zm=1.05;fx.shake(9);fx.ring(x,y,R,'#ffb703');fx.puff(x,y,'#ffb703');for(let i=0;i<25;i++)parts.push({x,y,vx:(Math.random()-.5)*14,vy:(Math.random()-.5)*14,l:30,c:'#ff9f1c',s:5});
for(const b of Composite.allBodies(E.world)){if(b.isStatic||b===src)continue;const dx=b.position.x-x,dy=b.position.y-y,d=Math.hypot(dx,dy)||1;if(d<R){const s=1-d/R;Body.applyForce(b,b.position,{x:dx/d*b.mass*.07*s,y:dy/d*b.mass*.07*s-b.mass*.02*s});if(b.hp!=null)b.hp-=s*130*k}}
if(src){src.dead=1;Composite.remove(E.world,src)}}
function skill(b){if(b.used||b.dead||EDU||b.t=='r')return;b.used=1;const v=b.velocity,x=b.position.x,y=b.position.y;AU.play('skill');mis('skill');fx.ring(x,y,45,BC[b.t]);
/* Bobo: magnet - menarik semua benda di sekitar ke arahnya */
if(b.t=='r'){fx.ring(x,y,170,'#ff6a5c');fx.shake(3);area(x,y,170,(o,s)=>{const dx=x-o.position.x,dy=y-o.position.y,d=Math.hypot(dx,dy)||1;Body.applyForce(o,o.position,{x:dx/d*o.mass*.05*(.4+s),y:dy/d*o.mass*.05*(.4+s)});if(o.hp!=null)o.hp-=10*s});Body.setVelocity(b,{x:v.x*.6,y:v.y*.6})}
/* Blitz: petir menyambar lurus dari langit di posisi burung */
if(b.t=='b'){fx.ring(x,y,60,'#ffe14a');fx.shake(7);AU.play('boom');for(let i=0;i<14;i++)parts.push({x:x+(Math.random()-.5)*14,y:y-i*40,vx:0,vy:1,l:14,c:'#ffe14a',s:6});for(const o of Composite.allBodies(E.world)){if(o.isStatic||o.label=='bird')continue;if(Math.abs(o.position.x-x)<70&&o.position.y>y-40){if(o.hp!=null)o.hp-=85;Body.applyForce(o,o.position,{x:0,y:o.mass*.04})}}}
/* Cika: menghantam lurus ke bawah, ledakan saat mendarat */
if(b.t=='y'){Body.setVelocity(b,{x:v.x*.25,y:Math.max(22,Math.abs(v.y)+16)});b.slam=1;b.hit=0}
/* Dentum: bom beruntun 3x tanpa menghilangkan burung */
if(b.t=='k'){b.chain=3;b.cd=0}
/* Mila: hujan biji - 4 biji kecil jatuh menyebar */
if(b.t=='w'){[-36,-12,12,36].forEach(dx=>{const e=Bodies.circle(x+dx,y+14,6,{density:.006,restitution:.1,label:'bird',collisionFilter:{group:-1}});e.t='w';e.used=1;e.egg=1;e.rad=55;e.sc=.45;Composite.add(E.world,e);Body.setVelocity(e,{x:v.x*.3+dx*.04,y:8});fl.push(e)});Body.setVelocity(b,{x:v.x*1.15,y:-5})}
/* Titan: hantam gempa - jatuh keras, semua balok di sekitar terguncang */
if(b.t=='o'){Body.scale(b,1.6,1.6);Body.setDensity(b,.009);b.sc=1.6;Body.setVelocity(b,{x:v.x*.3,y:Math.max(20,Math.abs(v.y)+14)});b.slam=2;b.hit=0}
/* Frost: pembeku area */
if(b.t=='i')freeze(x,y,150);
/* Phoenix: terbang menyala, meninggalkan jejak api yang membakar */
if(b.t=='f'){Body.setVelocity(b,{x:v.x*1.3,y:v.y*1.3});b.trail=110;ignite(x,y,90)}}
function skx(b){const x=b.position.x,y=b.position.y;
if(b.chain>0&&--b.cd<=0){b.cd=22;b.chain--;boom(x,y,95,null,.55)}
if(b.slam&&b.hit){if(b.slam==1)boom(x,y,105,b,.55);else{fx.shake(14);fx.ring(x,y,230,'#ff8f1f');AU.play('boom');area(x,y,230,(o,s)=>{Body.applyForce(o,o.position,{x:(o.position.x<x?-1:1)*o.mass*.02*s,y:-o.mass*.06*s});if(o.hp!=null)o.hp-=55*s});b.slam=0}}
if(b.trail>0){b.trail--;if(b.trail%8==0){ignite(x,y,60);fx.ring(x,y,30,'#ff7a1a')}parts.push({x,y,vx:0,vy:-1,l:18,c:'#ff7a1a',s:5})}}
function area(x,y,R,fn){for(const b of Composite.allBodies(E.world)){if(b.isStatic||b.label=='bird')continue;const d=Math.hypot(b.position.x-x,b.position.y-y);if(d<R)fn(b,1-d/R)}}
function freeze(x,y,R){fx.ring(x,y,R,'#9fe3ff');fx.puff(x,y,'#cfefff');fx.shake(4);area(x,y,R,(b,s)=>{b.frz=180;Body.setVelocity(b,{x:b.velocity.x*.2,y:b.velocity.y*.2});if(b.hp!=null)b.hp-=12*(b.label=='pig'?1.5:1)*(.5+s)})}
function ignite(x,y,R){fx.ring(x,y,R,'#ff7a1a');area(x,y,R,(b,s)=>{if(b.hp!=null)b.burn=240})}
function kill(b){b.dead=1;Composite.remove(E.world,b);const p=b.label=='pig';if(p){pigs--;if(EDU)eduKill(b);else score+=5000}else{blocks--;score+=MT[b.m].pt}
AU.play(p?'pig':'break');if(p){S.kp=(S.kp||0)+1;ach('first');if(S.kp>=50)ach('p50')}if(b.m=='t'){ach('tnt');mis('tnt')}if(p)mis('pig');if(b.m=='t')boom(b.position.x,b.position.y,110,null);fx.popup(b.position.x,b.position.y-10,'+'+(p?5000:MT[b.m].pt));if(p)fx.popup(b.position.x,b.position.y-34,['KENA!','POOF!','MANTAP!'][Math.random()*3|0],1);fx.puff(b.position.x,b.position.y,p?'#e6d2ff':MT[b.m].c);if(p&&!pigs)fx.slow=40;for(let i=0;i<10;i++)parts.push({x:b.position.x,y:b.position.y,vx:(Math.random()-.5)*8,vy:-Math.random()*6,l:35,c:p?'#9a5ae0':MT[b.m].c,s:4})}
function step(){Engine.update(E,1000/60);tick++;fx.update();
for(const b of Composite.allBodies(E.world)){if(b.burn>0){b.burn--;b.hp-=.12;if(tick%6==0)parts.push({x:b.position.x,y:b.position.y-8,vx:0,vy:-2,l:20,c:'#ff7a1a',s:4})}if(b.hp!=null&&b.hp<=0&&!b.dead)kill(b)}
for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.vy+=.3;p.l--}parts=parts.filter(p=>p.l>0);
if(st=='done')return;
if(!pigs&&!fin){fin=1;wait=70}
if(fin){if(--wait<=0)finish(pigs==0);return}
if(st=='fly'){ft++;let act=0;for(const b of fl){if(b.dead)continue;const p=b.position;if(p.x<-80||p.x>W+150||p.y>H+80){b.dead=1;Composite.remove(E.world,b);continue}
if(b.egg&&b.pop&&!b.dead){boom(b.position.x,b.position.y,b.rad||95,b,.55);continue}if(b.t=='k'&&b.hit&&!b.used&&++b.hit>45)skill(b);if(b.dead)continue;skx(b);if(b.dead)continue;if(Math.hypot(b.velocity.x,b.velocity.y)>.5||ft<30)act++}
still=act?0:still+1;if(ft>500||still>45){st='next';wait2=40;if(!q.length){fin=1;wait=140}}}
else if(st=='next'&&--wait2<=0)spawn()}
function finish(win){st='done';hud.style.display='none';AU.play(win?'win':'lose');if(EDU)return eduFinish(win);
if(win){let s=1;if(score>=pig0*5000+blkPts*.4)s=2;if(s==2&&q.length>=Math.ceil(nb0/3))s=3;score+=q.length*10000;const co=30+s*15,nr=score>(S.bs[lv]||0);S.coin+=co;mis('lvl');mis('star',s);if(lv%10==0)mis('boss');if(s==3)ach('s3');if(lv==10)ach('b1');if(lv==100)ach('all');if(S.coin>=500)ach('rich');S.st[lv]=Math.max(S.st[lv]||0,s);S.bs[lv]=Math.max(S.bs[lv]||0,score);if(lv<100)S.un=Math.max(S.un,lv+1);if(lv>100)S.en=Math.max(S.en||0,lv+1);save();fx.confetti();
if(lv==100)return ending();setTimeout(()=>countUp('sc',score),400);
scr(`<h1>LEVEL SELESAI!</h1><div style="font-size:2.6em;color:#ffd23f">${[0,1,2].map(i=>'<span class="star" style="animation-delay:'+(i*.25)+'s">'+(i<s?'★':'☆')+'</span>').join('')}</div><div style="font-size:1.3em">Skor <b id=sc>0</b> · +${co} ${ic('coin')}</div>${nr?'<div style="color:#8aff6b;font-weight:800">REKOR BARU!</div>':''}<div class=r><button class="b big" onclick="play(${lv+1})">▶ Lanjut</button><button class=b onclick="play(lv)">Ulangi</button><button class=b onclick="levels()">Level</button></div>`)}
else scr(`<h1>GAME OVER</h1><div>Burung habis, masih ada ${pigs} glub!</div><div class=r>${S.pu.ex>0?'<button class=b onclick="cont()">Lanjut + burung ('+S.pu.ex+')</button>':''}<button class=b onclick="play(lv)">Coba Lagi</button><button class=b onclick="menu()">Menu Utama</button></div>`)}

function cont(){if(S.pu.ex<1)return;S.pu.ex--;save();q.push('r');fin=0;st='next';wait2=10;hud.style.display='block';scr('');updHud()}
