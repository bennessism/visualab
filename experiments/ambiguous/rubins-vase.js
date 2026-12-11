import {mountImage} from '../../js/static-image-demo.js';

// Uses the image already uploaded alongside this module.
export function mount(stage){
  return mountImage(stage,{
    src: './experiments/ambiguous/rubins-vase.png',
    alt: "Rubin vase and two opposing face profiles",
    drawReveal(ctx,img){
    ctx.scale(img.naturalWidth/700,img.naturalHeight/700);
    // Trace the shared figure-ground boundary; tint the vase and leave profiles visible.
    const left=new Path2D('M10 0 C15 30 170 20 220 110 Q245 148 255 220 Q258 238 250 255 Q244 280 285 335 Q324 376 297 391 Q266 404 275 421 Q291 442 269 461 Q289 478 266 496 Q253 510 263 532 Q279 581 217 596 Q145 606 127 655 Q119 681 98 700');
    const right=new Path2D('M696 0 C690 30 538 20 491 110 Q465 153 453 220 Q448 238 457 255 Q463 280 422 335 Q383 376 410 391 Q441 404 432 421 Q416 442 439 461 Q420 478 442 496 Q455 510 445 532 Q429 581 491 596 Q563 606 582 655 Q590 681 609 700');
    ctx.lineWidth=5;ctx.strokeStyle='#00bcd4';ctx.stroke(left);ctx.stroke(right);
    ctx.fillStyle='#00bcd418';ctx.fillRect(320,20,65,660);
    }
  });
}
