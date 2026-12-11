import {mountImage} from '../../js/static-image-demo.js';

// Uses the image already uploaded alongside this module.
export function mount(stage){
  return mountImage(stage,{
    src: './experiments/depth/ames-room.png',
    alt: "Ames room showing two people appearing dramatically different in size",
    drawReveal(ctx,img){
    ctx.scale(img.naturalWidth/1448,img.naturalHeight/1086);
    ctx.lineWidth=5;ctx.lineCap='round';ctx.lineJoin='round';
    // Image-space guides show apparent heights and perspective only, not measured room geometry.
    ctx.strokeStyle='#00d9e8';ctx.setLineDash([15,10]);
    ctx.beginPath();ctx.moveTo(470,246);ctx.lineTo(1227,414);ctx.lineTo(1227,758);ctx.moveTo(409,753);ctx.lineTo(1227,758);ctx.stroke();
    ctx.setLineDash([]);ctx.strokeStyle='#ffd05a';
    for(const [x,top,bottom] of [[75,75,865],[1320,535,799]]){
      ctx.beginPath();ctx.moveTo(x,top);ctx.lineTo(x,bottom);ctx.moveTo(x-18,top);ctx.lineTo(x+18,top);ctx.moveTo(x-18,bottom);ctx.lineTo(x+18,bottom);ctx.stroke();
    }
    }
  });
}
