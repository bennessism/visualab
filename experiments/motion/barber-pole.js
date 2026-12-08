import {animate} from '../../js/animation-core.js';

// Genuine canvas animation: diagonal bands translate behind a tall, narrow aperture.
export function mount(stage, options) {
  let phase=0, lastFrame=-1, lastTime=performance.now();
  return animate(stage, ({ctx,w,h,cx,cy,R,frame,speed,reveal}) => {
    const now=performance.now();
    const dt=Math.min(0.05,Math.max(0,(now-lastTime)/1000));
    if(frame===0) phase=0;
    else if(frame!==lastFrame) phase=(phase+dt*speed/50)%1000000;
    lastFrame=frame;
    lastTime=now;
    const poleH = Math.min(h*.82, R*2.6);
    const narrowW = Math.min(w*.37, poleH*.45);
    const poleW = reveal?Math.min(w*.86,poleH):narrowW;
    const x=cx-poleW/2, y=cy-poleH/2;

    ctx.fillStyle='#0b1425';
    ctx.fillRect(0,0,w,h);

    // The reference lines shown by Reveal make diagonal pattern motion easier to inspect.
    ctx.save();
    const radius=Math.min(poleW*.15,16);
    ctx.beginPath();
    ctx.roundRect(x,y,poleW,poleH,radius);
    ctx.clip();
    ctx.fillStyle='#f4f4f2';
    ctx.fillRect(x,y,poleW,poleH);

    // Bands move diagonally, although the window makes them appear to rise.
    const period=Math.max(24,narrowW*.4);
    const offset=(phase*65)%(period*2);
    ctx.save();
    ctx.translate(cx,cy);
    ctx.rotate(-Math.PI/4);
    const span=Math.max(w,h)*2;
    for(let i=-Math.ceil(span/period);i<=Math.ceil(span/period);i++){
      const p=i*period+offset;
      ctx.fillStyle=i%2===0?'#d53b47':'#79bfdd';
      ctx.fillRect(-span,p,span*2,period*.5);
    }
    ctx.restore();
    const shine=ctx.createLinearGradient(x,0,x+poleW,0);
    shine.addColorStop(0,'#00000035');shine.addColorStop(.24,'#ffffff1f');
    shine.addColorStop(.7,'#00000000');shine.addColorStop(1,'#00000055');
    ctx.fillStyle=shine;ctx.fillRect(x,y,poleW,poleH);
    ctx.restore();

    ctx.strokeStyle='#9dcfe8';ctx.lineWidth=Math.max(2,poleW*.012);
    ctx.beginPath();
    ctx.roundRect(x,y,poleW,poleH,radius);
    ctx.stroke();
    if(reveal){
      ctx.strokeStyle='#8fe1bf';ctx.lineWidth=2;
      const d=poleW*.24, tip=poleW*.09;
      ctx.strokeStyle='#102030';ctx.lineWidth=7;ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(cx-d,cy-d);ctx.lineTo(cx+d,cy+d);ctx.lineTo(cx+d-tip,cy+d);ctx.moveTo(cx+d,cy+d);ctx.lineTo(cx+d,cy+d-tip);ctx.stroke();
      ctx.strokeStyle='#8fe1bf';ctx.lineWidth=3;ctx.stroke();
    }
  },options);
}