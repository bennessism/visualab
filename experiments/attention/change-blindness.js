import {animate} from '../../js/animation-core.js';

export function mount(stage, options) {
  return animate(stage, ({ctx,w,h,cx,cy,R,t,reveal}) => {
    const phase=(t%3.04+3.04)%3.04;
    const visible=phase<1.408||(phase>=1.6&&phase<2.928);
    const size=reveal?Math.min(w*.43,h*.68):R*1.95;
    const scenes=reveal?[[w*.25,false,'Scene A'],[w*.75,true,'Scene B']]:[[cx,phase>=1.6,'']];
    for(const [x,changed,label] of scenes){
      const left=x-size/2,top=cy-size/2;
      if(!reveal&&!visible)continue;
      ctx.fillStyle='#223c58';ctx.fillRect(left,top,size,size);
      ctx.fillStyle='#87d3e2';ctx.fillRect(left+size*.20,top+size*.18,size*.36,size*.36);
      const px=left+size*.71,py=top+size*.67,r=size*.22;
      ctx.fillStyle=changed?'#f5a95f':'#f8ba72';
      ctx.beginPath();ctx.arc(px,py,r,0,Math.PI*2);ctx.fill();
      if(reveal){
        ctx.strokeStyle='#fff';ctx.lineWidth=Math.max(1,size*.007);
        ctx.beginPath();ctx.arc(px,py,r*1.12,0,Math.PI*2);ctx.stroke();
        ctx.fillStyle='#e0eff9';ctx.font='12px system-ui';ctx.textAlign='center';
        ctx.fillText(label,x,top+size+22);
      }
    }
  },options);
}
