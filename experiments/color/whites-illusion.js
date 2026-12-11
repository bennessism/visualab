import {mountImage} from '../../js/static-image-demo.js';

// Uses the image already uploaded alongside this module.
export function mount(stage){
  return mountImage(stage,{
    src: './experiments/color/whites-illusion.png',
    alt: "White's illusion",
    drawReveal(ctx,img){
    // Sample the two original patch interiors, not an assumed gray value.
    const sample=document.createElement('canvas');sample.width=img.naturalWidth;sample.height=img.naturalHeight;
    const sc=sample.getContext('2d',{willReadFrequently:true});sc.drawImage(img,0,0);
    const a=sc.getImageData(Math.round(img.naturalWidth*207/700),Math.round(img.naturalHeight*284/700),1,1).data;
    const b=sc.getImageData(Math.round(img.naturalWidth*490/700),Math.round(img.naturalHeight*220/700),1,1).data;
    ctx.scale(img.naturalWidth/700,img.naturalHeight/700);
    const difference=Math.max(...[0,1,2].map(i=>Math.abs(a[i]-b[i])));
    if(difference<=3){
      ctx.strokeStyle='rgb('+a[0]+','+a[1]+','+a[2]+')';ctx.lineWidth=24;ctx.lineCap='butt';
      ctx.beginPath();ctx.moveTo(207,284);ctx.lineTo(490,220);ctx.stroke();
    }else{
      // If the source image is replaced with unequal patches, show their real sampled colors side by side.
      ctx.fillStyle='rgb('+a[0]+','+a[1]+','+a[2]+')';ctx.fillRect(300,240,50,50);
      ctx.fillStyle='rgb('+b[0]+','+b[1]+','+b[2]+')';ctx.fillRect(350,240,50,50);
    }
    }
  });
}
