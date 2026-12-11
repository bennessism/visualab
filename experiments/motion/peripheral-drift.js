import {mountImage} from '../../js/static-image-demo.js';

// Uses the image already uploaded alongside this module.
export function mount(stage){
  return mountImage(stage,{
    src: './experiments/motion/peripheral-drift.png',
    alt: "Black and white optical spiral",
    drawReveal(ctx,img){
    ctx.scale(img.naturalWidth/700,img.naturalHeight/700);
    // A fixed grid of reference markers provides an unmoving comparison.
    ctx.strokeStyle='#00a7c4';ctx.lineWidth=3;
    for(const [x,y] of [[175,175],[525,175],[350,350],[175,525],[525,525]]){
      ctx.beginPath();ctx.arc(x,y,23,0,Math.PI*2);ctx.stroke();
      ctx.beginPath();ctx.moveTo(x-10,y);ctx.lineTo(x+10,y);ctx.moveTo(x,y-10);ctx.lineTo(x,y+10);ctx.stroke();
    }
    }
  });
}
