let CK=1;
let S={sel:['r'],own:{},mv:.35,sv:.6,rf:0,ui:1,kp:0,ach:{},un:1,st:{},bs:{},coin:30,pu:{ex:1,aim:1},d:'',snd:1,intro:0};
try{Object.assign(S,JSON.parse(localStorage.getItem('bsa')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('bsa',JSON.stringify(S))}catch(e){}};
let E=Engine.create(),mode='menu',lv=1,st='',q=[],cur=null,fl=[],drag=0,pigs=0,blocks=0,pig0=0,blk0=0,nb0=0,score=0,parts=[],tick=0,tt=0,fin=0,wait=0,wait2=0,ft=0,still=0,aimOn=0,paused=0,wt=0,AC=null,mx=SX,my=SY;
const scr=(h,k)=>{ui.innerHTML=h?'<div class="scr '+(k||'')+'">'+h+'</div>':'';ui.style.pointerEvents=h?'auto':'none'};
const tot=o=>Object.values(o).reduce((a,b)=>a+b,0);
function beep(){}
function fit(){document.body.classList.toggle('port',innerHeight>innerWidth*1.1);const s=Math.min(innerWidth/W,(innerHeight-8)/H);wr.style.width=W*s+'px';wr.style.height=H*s+'px';wr.style.fontSize=16*s*(S.ui||1)+'px';const k=Math.min(2,window.devicePixelRatio||1)*s;cv.width=Math.round(W*k);cv.height=Math.round(H*k);CK=k}
addEventListener('resize',fit);fit();
