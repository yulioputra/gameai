/* ===== INPUT ===== */
const PT=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
cv.addEventListener('pointerdown',e=>{if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(_){}if(mode!='game'||paused)return;const p=PT(e);if(st=='aim'&&cur&&p.y>H-46&&p.x<20+q.length*34){const i=Math.floor((p.x-11)/34);if(i>=0&&i<q.length){const o=cur.t;cur.t=q[i];q[i]=o;AU.play('click')}return}
if(st=='aim'&&cur&&Math.hypot(p.x-cur.position.x,p.y-cur.position.y)<80){drag=1;cv.setPointerCapture(e.pointerId)}else if(st=='fly')fl.slice().forEach(skill)});
cv.addEventListener('pointermove',e=>{if(!drag)return;const p=PT(e);let dx=p.x-SX,dy=p.y-SY;const d=Math.hypot(dx,dy);if(d>85){dx*=85/d;dy*=85/d}mx=Math.min(SX+25,SX+dx);my=Math.min(GY-16,SY+dy);Body.setPosition(cur,{x:mx,y:my})});
function rel(){if(!drag)return;drag=0;const dx=SX-mx,dy=SY-my;if(Math.hypot(dx,dy)<14){Body.setPosition(cur,{x:SX,y:SY});return}
Body.setStatic(cur,false);Body.setVelocity(cur,{x:dx*.2,y:dy*.2});fl=[cur];st='fly';ft=0;still=0;AU.play('launch');mis('shot');fx.puff(SX,SY,'#fff');fx.shake(2)}
cv.addEventListener('pointerup',rel);cv.addEventListener('pointercancel',rel);
addEventListener('keydown',e=>{if(e.key=='Escape'){if(paused){paused=0;scr('')}else pause()}});

addEventListener('keydown',e=>{if(mode!='game')return;if(e.key=='r')play(lv);if(e.key=='m')setSnd();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
