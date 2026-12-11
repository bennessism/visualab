import {mountImage} from '../../js/static-image-demo.js';

// Uses the image already uploaded alongside this module.
export function mount(stage){
  return mountImage(stage,{
    src: './experiments/ambiguous/duck-rabbit.png',
    alt: "Classic ambiguous duck and rabbit drawing",
    drawReveal(ctx,img){
    ctx.scale(img.naturalWidth/700,img.naturalHeight/700);
    ctx.lineJoin='round';ctx.lineCap='round';ctx.lineWidth=5;
    ctx.strokeStyle='#007eab';ctx.beginPath();ctx.moveTo(341,234);ctx.bezierCurveTo(260,247,100,174,68,181);ctx.quadraticCurveTo(40,180,7,229);ctx.quadraticCurveTo(0,245,65,242);ctx.lineTo(258,287);ctx.stroke();
    ctx.strokeStyle='#d36c16';ctx.beginPath();ctx.moveTo(258,287);ctx.quadraticCurveTo(105,264,27,272);ctx.quadraticCurveTo(0,275,40,322);ctx.quadraticCurveTo(90,341,261,361);ctx.stroke();
    ctx.strokeStyle='#009b82';ctx.beginPath();ctx.ellipse(503,269,48,37,0,0,Math.PI*2);ctx.stroke();
    }
  });
}
