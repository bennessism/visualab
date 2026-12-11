// Shared image renderer for approved image-backed phenomena.
export function mountImage(stage,{src,alt,revealSrc,revealAlt,drawReveal}){
  let revealed=false,disposed=false;
  const frame=document.createElement('div');
  frame.style.cssText='width:100%;height:100%;position:relative;display:flex;align-items:center;justify-content:center;background:#101827;overflow:hidden;';
  const img=document.createElement('img');
  img.alt=alt;
  img.decoding='async';
  img.style.cssText='display:block;width:100%;height:100%;object-fit:contain;object-position:center;';
  frame.append(img);
  const canvas=drawReveal?document.createElement('canvas'):null;
  if(canvas){canvas.style.cssText='position:absolute;pointer-events:none;display:none;';canvas.setAttribute('aria-hidden','true');frame.append(canvas);}
  stage.replaceChildren(frame);
  function overlay(){
    if(disposed||!canvas)return;
    canvas.style.display=revealed?'block':'none';
    if(!revealed||!img.naturalWidth||!img.naturalHeight)return;
    const w=frame.clientWidth,h=frame.clientHeight;
    if(!w||!h)return;
    const scale=Math.min(w/img.naturalWidth,h/img.naturalHeight),iw=img.naturalWidth*scale,ih=img.naturalHeight*scale;
    const dpr=Math.min(window.devicePixelRatio||1,2);
    canvas.style.left=(w-iw)/2+'px';canvas.style.top=(h-ih)/2+'px';
    canvas.style.width=iw+'px';canvas.style.height=ih+'px';
    canvas.width=Math.max(1,Math.round(iw*dpr));canvas.height=Math.max(1,Math.round(ih*dpr));
    const ctx=canvas.getContext('2d');
    ctx.setTransform(canvas.width/img.naturalWidth,0,0,canvas.height/img.naturalHeight,0,0);
    drawReveal(ctx,img);
  }
  const observer=canvas?new ResizeObserver(overlay):null;
  observer?.observe(frame);
  img.addEventListener('load',overlay);
  function draw(){
    const next=revealed&&revealSrc?revealSrc:src;
    if(img.getAttribute('src')!==next)img.src=next;
    img.alt=revealed&&revealSrc?(revealAlt||alt):alt;
    overlay();
  }
  draw();
  return {animated:false,play(){},pause(){},speed(){},
    reveal(){if(revealSrc||drawReveal){revealed=!revealed;draw()}return revealed},
    reset(){revealed=false;draw()},
    destroy(){disposed=true;observer?.disconnect();img.removeEventListener('load',overlay);stage.replaceChildren()}
  };
}
