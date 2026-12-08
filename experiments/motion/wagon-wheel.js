import {animate} from '../../js/animation-core.js';
export function mount(stage,options){
  let angle=0,lastFrame=-1,lastTime=performance.now();
  return animate(stage,({ctx,w,h,cx,cy,R,frame,speed,reveal})=>{
    const now=performance.now(),dt=Math.min(.05,Math.max(0,(now-lastTime)/1000));
    if(frame===0)angle=0;
    else if(frame!==lastFrame)angle+=dt*1.8*speed/50;
    lastFrame=frame;lastTime=now;
    // At the default speed, the repeated pattern advances almost one spoke per sample.
    const step=1.8*speed/50*.25;
    const sampled=step>0?Math.floor(angle/step)*step:angle;
    const r=reveal?Math.min(w*.20,h*.30):R;
    const wheels=reveal?[[w*.25,angle,true,'Continuous'],[w*.75,sampled,false,'Sampled (4 Hz)']]:[[cx,sampled,false,'']];
    for(const [x,a,marked,label] of wheels){
      ctx.save();ctx.translate(x,cy);ctx.rotate(a);
      ctx.lineWidth=Math.max(2,r*.035);ctx.strokeStyle='#bce6f7';
      ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke();
      for(let i=0;i<12;i++){
        const p=i*Math.PI/6;ctx.strokeStyle=marked&&i===0?'#ffb469':'#bce6f7';
        ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(r*Math.cos(p),r*Math.sin(p));ctx.stroke();
      }
      ctx.restore();
      if(reveal){ctx.fillStyle='#e0eff9';ctx.font='12px system-ui';ctx.textAlign='center';ctx.fillText(label,x,cy+r+22);}
    }
  },options);
}
