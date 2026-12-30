const canvas=document.getElementById("rain"),ctx=canvas.getContext("2d");
let W=0,H=0,hearts=[];
function resize(){W=canvas.width=innerWidth*devicePixelRatio;H=canvas.height=innerHeight*devicePixelRatio;canvas.style.width=innerWidth+"px";canvas.style.height=innerHeight+"px";ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);W=innerWidth;H=innerHeight;hearts=Array.from({length:Math.max(24,Math.floor(W/22))},()=>makeHeart(true))}
function makeHeart(initial=false){return{x:Math.random()*W,y:initial?Math.random()*H:-30,size:7+Math.random()*15,speed:.45+Math.random()*1.15,drift:(Math.random()-.5)*.45,alpha:.25+Math.random()*.55,code:Math.random()>.5?"<3":"♥"}}
function draw(){ctx.clearRect(0,0,W,H);for(const p of hearts){ctx.save();ctx.globalAlpha=p.alpha;ctx.fillStyle=Math.random()>.78?"#F3bf4c":"#f3d8eb";ctx.font=`${p.size}px "DM Mono", monospace`;ctx.fillText(p.code,p.x,p.y);ctx.restore();p.y+=p.speed;p.x+=p.drift;if(p.y>H+30){Object.assign(p,makeHeart())}}requestAnimationFrame(draw)}
addEventListener("resize",resize);resize();draw();
document.getElementById("begin").addEventListener("click",()=>{document.getElementById("intro").style.display="none";const r=document.getElementById("reveal");r.classList.add("show");r.setAttribute("aria-hidden","false")});
