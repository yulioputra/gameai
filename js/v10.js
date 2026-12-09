/* v10: boss multi-fase, jenis glub baru (TNT & Baja), ulang soal salah (spaced repetition), cadangan progres, hook efek */
(function(){
const _boom=boom,_kill=kill,_step=step,_play=play,_pk=pigKey;
boom=function(x,y,R,s,k){_boom(x,y,R,s,k);FX2.boom(x,y,R)};
kill=function(b){const x=b.position.x,y=b.position.y,l=b.label,v=b.v,m=b.m;_kill(b);if(l=='pig'){FX2.pig(x,y);if(v=='tnt'){fx.popup(x,y-30,'BOOM!',1);boom(x,y,95,null)}}else if(m&&m!='t')FX2.chips(x,y,MT[m]&&MT[m].c)};
pigKey=function(b){return b.v=='tnt'?'08_tnt':b.v=='iron'?'07_armor':_pk(b)};
play=function(n){_play(n);const w=((n-1)/10|0)%10;if(EDU||n%10==0||w<2)return;const r=rng(n*31+5);for(const b of Composite.allBodies(E.world)){if(b.label!='pig'||b.r>20)continue;const x=r();if(x<.22)b.v='tnt';else if(x<.22+Math.min(.4,.1+n/250)){b.v='iron';b.hp=b.mhp=b.mhp*1.8}}};
function bossTick(){const bo=Composite.allBodies(E.world).find(b=>b.label=='pig'&&b.r>20&&!b.dead);if(!bo)return;
if(bo.sh>0){bo.sh--;bo.hp=Math.max(bo.hp,bo.hs);return}
const f=bo.hp/bo.mhp,ph=bo.ph||0,x=bo.position.x,y=bo.position.y;
if((f<.66&&ph<1)||(f<.33&&ph<2)){bo.ph=ph+1;bo.hp=Math.min(bo.mhp,bo.hp+bo.mhp*.1);bo.sh=100;bo.hs=bo.hp;FX2.phase(x,y);fx.shake(9);AU.play('skill');fx.banner('FASE '+(bo.ph+1),ph?'Raja mengamuk! TNT berjatuhan!':'Bos marah! Perisai aktif!',ph?'#ff3d6e':'#ff9800');
if(!EDU){for(const dx of(ph?[-90,0,90]:[-60,60]))blk(x+dx,90,22,22,'t');if(ph)pig(x-130,100,16,30)}}}
step=function(){_step();if(mode=='game'&&!paused)bossTick()};
/* --- ulang soal yang salah --- */
const _gq=genQ,_ek=eduKill,_er=eduReport;
genQ=function(n){S.wq=S.wq||[];S.wq.forEach(w=>w.g--);const d=S.wq.find(w=>w.e==EDU&&w.g<=0);if(d&&Math.random()<.45){d.g=6;return JSON.parse(JSON.stringify(d.q))}
const seen=(genQ.seen=genQ.seen||[]);let q;for(let i=0;i<10;i++){q=_gq(n);if(!seen.includes(q.q))break}seen.push(q.q);if(seen.length>60)seen.shift();return q};
eduKill=function(b){const q=eq,good=b.ans==q.a;_ek(b);S.wq=S.wq||[];const i=S.wq.findIndex(w=>w.q.q==q.q);if(good){if(i>=0){S.wq.splice(i,1);fx.popup(b.position.x,b.position.y-80,'Soal ulang dikuasai!')}}else if(i<0){S.wq.push({e:EDU,g:3,q:{q:q.q,a:q.a,d:q.d,x:q.x,s:q.s}});if(S.wq.length>40)S.wq.shift()}save()};
eduReport=function(){_er();const n=(S.wq||[]).length,e=document.querySelector('#ui .scr');if(e)e.insertAdjacentHTML('afterbegin','<div class=chip style="margin:.3em auto">Soal salah yang akan diulang: '+n+'</div>')};
/* --- cadangan progres --- */
const code=()=>'BSA1.'+btoa(unescape(encodeURIComponent(JSON.stringify(S))));
window.bkExport=function(){mode='menu';scr(`<h1>Cadangkan Progres</h1><div>Salin kode ini atau unduh file, simpan di tempat aman.</div><textarea id=bk class=inp readonly style="width:90%;height:6em;font-size:.7em">${code()}</textarea><div class=r><button class=b onclick="bkCopy()">Salin</button><button class=b onclick="bkDl()">Unduh file</button><button class=b onclick="settings()">Kembali</button></div>`)};
window.bkCopy=function(){const t=document.getElementById('bk');t.select();try{navigator.clipboard.writeText(t.value)}catch(e){document.execCommand('copy')}toast('Kode disalin')};
window.bkDl=function(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([code()],{type:'text/plain'}));a.download='bird-sling-progres.txt';a.click()};
window.bkImport=function(){mode='menu';scr(`<h1>Pulihkan Progres</h1><div>Tempel kode cadangan atau pilih file.</div><textarea id=bi class=inp style="width:90%;height:6em;font-size:.7em"></textarea><input type=file accept=".txt" onchange="const f=this.files[0];if(f)f.text().then(t=>bi.value=t)"><div class=r><button class=b onclick="bkDo()">Pulihkan</button><button class=b onclick="settings()">Kembali</button></div>`)};
window.bkDo=function(){try{const v=document.getElementById('bi').value.trim();if(!v.startsWith('BSA1.'))throw 0;const o=JSON.parse(decodeURIComponent(escape(atob(v.slice(5)))));if(!o||typeof o!='object'||o.un==null)throw 0;Object.assign(S,o);save();toast('Progres dipulihkan');menu()}catch(e){toast('Kode tidak valid')}};
const _st=settings;settings=function(){_st();const e=document.querySelector('#ui .scr');if(e)e.insertAdjacentHTML('beforeend','<div class=r><button class="b s" onclick="bkExport()">Cadangkan</button><button class="b s" onclick="bkImport()">Pulihkan</button></div>')};
})();
