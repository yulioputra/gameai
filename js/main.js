let last=0,acc=0;function loop(t){const dt=Math.min(50,t-last);last=t;if(mode=='game'&&!paused){acc+=dt*(fx.slow>0?.35:1);let n=0;while(acc>=1000/60&&n++<3){acc-=1000/60;step()}}draw();if(tt%30==0)AU.tick();if(tt%6==0)updSk();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
S.intro?menu():intro(0);
