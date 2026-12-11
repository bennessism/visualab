import {mountImage} from '../../js/static-image-demo.js';

// Uses the image already uploaded alongside this module.
export function mount(stage){
  return mountImage(stage,{
    src: './experiments/depth/impossible-trident.png',
    alt: "Impossible trident with three prongs",
    drawReveal(ctx,img){
    ctx.scale(img.naturalWidth/700,img.naturalHeight/700);
    ctx.lineWidth=6;ctx.lineJoin='round';ctx.lineCap='round';
    // Mark the three cylindrical ends and two rectangular roots independently.
    ctx.strokeStyle='#007fa8';
    for(const [x,y] of [[563,119],[596,228],[629,337]]){ctx.beginPath();ctx.ellipse(x,y,23,40,0,0,Math.PI*2);ctx.stroke();}
    ctx.strokeStyle='#d15a1c';ctx.beginPath();ctx.moveTo(67,322);ctx.lineTo(62,386);ctx.lineTo(129,607);ctx.lineTo(178,585);ctx.stroke();
    ctx.beginPath();ctx.moveTo(144,409);ctx.lineTo(177,520);ctx.lineTo(183,455);ctx.lineTo(166,401);ctx.closePath();ctx.stroke();
    ctx.setLineDash([10,8]);ctx.strokeStyle='#d15a1c';ctx.beginPath();ctx.moveTo(62,386);ctx.lineTo(563,151);ctx.moveTo(183,455);ctx.lineTo(595,260);ctx.stroke();
    }
  });
}
