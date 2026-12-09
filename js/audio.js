/* Pemutar audio: musik per dunia + efek suara dari assets/audio */
const AU={m:null,cur:'',cache:{},t:{},u:0,
play(n){if(!S.snd)return;const now=performance.now();if(now-(this.t[n]||0)<70)return;this.t[n]=now;const a=this.cache[n]||(this.cache[n]=new Audio('assets/audio/sfx/'+n+'.wav'));const b=a.cloneNode();b.volume=S.sv??.6;b.play().catch(()=>{})},
music(n){if(this.cur==n)return;this.cur=n;if(this.m)this.m.pause();this.m=new Audio('assets/audio/music/'+n+'.wav');this.m.loop=true;this.m.volume=S.mv??.35;if(S.snd&&this.u)this.m.play().catch(()=>{})},
tick(){if(!this.m)return;if(!S.snd){if(!this.m.paused)this.m.pause()}else if(this.m.paused&&this.u)this.m.play().catch(()=>{})}};
addEventListener('pointerdown',()=>{AU.u=1;AU.tick()});
wr.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('button'))AU.play('click')});
