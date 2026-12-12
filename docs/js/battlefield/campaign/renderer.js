import {transportStatus} from './transport.js?v=2.4.1';
// CP-03: renderer consumes world state; it never advances combat or RNG.
import {groundY} from '../terrain/heightfield.js?v=2.2.0';
import {drawTerrainSoldier} from '../terrain/renderer.js?v=2.2.0';
import {drawHeadquarters} from '../bases/headquarters.js?v=2.2.0';
import {drawForwardBase,drawForwardFront} from '../bases/forwardBase.js?v=2.2.0';
import {drawTakeover} from '../bases/takeoverRenderer.js?v=2.2.0';
import {drawHelicopter,drawHelipad} from '../aircraft/helicopterRenderer.js?v=2.2.0';
import {projectileTail} from '../terrain/ballistics.js?v=2.2.0';
export function drawCampaign(ctx,width,height,w,{scale,camera,offsetY}){
 ctx.clearRect(0,0,width,height);const sky=ctx.createLinearGradient(0,0,0,height);sky.addColorStop(0,'#14283e');sky.addColorStop(1,'#385b61');ctx.fillStyle=sky;ctx.fillRect(0,0,width,height);if(!w)return;
 ctx.save();ctx.translate(0,offsetY);ctx.scale(scale,scale);ctx.translate(-camera,0);
 const points=w.level.terrain.points;ctx.beginPath();ctx.moveTo(-1000,1000);ctx.lineTo(-1000,groundY(w.level,0));for(const[x]of points)ctx.lineTo(x,groundY(w.level,x));ctx.lineTo(w.level.world.width+1000,groundY(w.level,w.level.world.width));ctx.lineTo(w.level.world.width+1000,1000);ctx.closePath();ctx.fillStyle='#3e5c46';ctx.fill();
 ctx.beginPath();points.forEach(([x],i)=>i?ctx.lineTo(x,groundY(w.level,x)):ctx.moveTo(x,groundY(w.level,x)));ctx.strokeStyle='#9daf79';ctx.lineWidth=5;ctx.stroke();
 for(let x=Math.max(0,Math.floor(camera/100)*100);x<Math.min(w.level.world.width,camera+width/scale+100);x+=100){ctx.fillStyle='#a6b88c';ctx.fillRect(x,groundY(w.level,x)+15,25,2);}
 ctx.save();ctx.translate(w.level.helipad.x-400,groundY(w.level,w.level.helipad.x)-460);drawHelipad(ctx,460);ctx.restore();
 for(const b of w.bases){ctx.save();ctx.translate(0,b.y-460);if(b.main)drawHeadquarters(ctx,b);else drawForwardBase(ctx,b);ctx.restore();}
 if(w.airlift)drawAirliftZone(ctx,w);
 for(const u of w.units)if(u.hp>0&&u.transportState!=='aboard'&&u.transportState!=='rappelling')drawTerrainSoldier(ctx,u,w.level);
 for(const u of w.units)if(u.hp>0&&u.isSergeant){ctx.strokeStyle='#ffe08c';ctx.lineWidth=2;for(const dy of[0,5]){ctx.beginPath();ctx.moveTo(u.x-6,u.y-64-dy);ctx.lineTo(u.x,u.y-60-dy);ctx.lineTo(u.x+6,u.y-64-dy);ctx.stroke();}ctx.fillStyle='#ffe08c';ctx.font='bold 10px system-ui';ctx.textAlign='center';const group=w.platoons?.groups.find(g=>g.id===u.platoonId);ctx.fillText('SGT '+u.platoonId+(group&&['retreat','regroup'].includes(group.phase)?' · '+group.phase.toUpperCase():''),u.x,u.y-87);}
 for(const u of w.units)if(u.hp>0&&u.sprinting){ctx.fillStyle='#d5e9d8';ctx.font='9px system-ui';ctx.textAlign='center';ctx.fillText('2× REJOIN',u.x,u.y-87);}
 for(const b of w.bases){ctx.save();ctx.translate(0,b.y-460);if(!b.main)drawForwardFront(ctx,b);drawTakeover(ctx,b);ctx.restore();}
 for(const p of w.projectiles){if(p.kind==='rocket'||p.kind==='airRocket'){ctx.strokeStyle='#e0c091';ctx.lineWidth=1.5;ctx.beginPath();for(let j=0;j<=8;j++){const t=Math.max(0,p.age-(8-j)*.025),x=p.originX+p.vx*t,y=p.originY+p.vy*t+120*t*t;if(j)ctx.lineTo(x,y);else ctx.moveTo(x,y);}ctx.stroke();}const tail=projectileTail(p);ctx.strokeStyle=p.kind==='rocket'||p.kind==='airRocket'?'#ffb75f':'#fff1b4';ctx.lineWidth=p.kind==='rocket'||p.kind==='airRocket'?4:2;ctx.beginPath();ctx.moveTo(tail.x,tail.y);ctx.lineTo(p.x,p.y);ctx.stroke();}
 for(const e of w.effects){ctx.globalAlpha=Math.max(0,1-e.age/.65);ctx.fillStyle=e.kind==='blast'?'#ffc579':'#fff7dc';ctx.beginPath();ctx.arc(e.x,e.y,e.kind==='blast'?8+e.age*25:4,0,Math.PI*2);ctx.fill();if(e.radius){ctx.strokeStyle='#eec482';ctx.lineWidth=1;ctx.beginPath();ctx.arc(e.x,e.y,e.radius,0,Math.PI*2);ctx.stroke();}ctx.globalAlpha=1;}
 if(w.transport)drawTransport(ctx,w);
 drawHelicopter(ctx,w.helicopter);ctx.restore();
}

// TR-03: use simulation targets for pickup rings and the actual drop marker.
function drawTransport(ctx,w){
 const {candidateIds=[],dropX,dropY}=transportStatus(w);
 const {boardingIds,descent}=w.transport;
 const pickupIds=boardingIds.length?boardingIds:candidateIds;
 ctx.save();
 ctx.strokeStyle='#b4f1d5';
 ctx.lineWidth=2;
 for(const unit of w.units){
  if(unit.hp<=0||!pickupIds.includes(unit.id))continue;
  ctx.beginPath();ctx.ellipse(unit.x,unit.y-2,21,7,0,0,Math.PI*2);ctx.stroke();
 }
 const x=descent?.x??dropX;
 const y=descent?.groundY??dropY;
 if(Number.isFinite(x)&&Number.isFinite(y)){
  ctx.beginPath();ctx.moveTo(x-16,y-3);ctx.lineTo(x+16,y-3);
  ctx.moveTo(x-16,y-3);ctx.lineTo(x-16,y-10);
  ctx.moveTo(x+16,y-3);ctx.lineTo(x+16,y-10);ctx.stroke();
 }
 if(descent){
  const {x,y,startY}=descent;
  ctx.strokeStyle='#deeadf';
  ctx.beginPath();ctx.moveTo(x,startY??y);ctx.lineTo(x,descent.groundY);ctx.stroke();
  ctx.fillStyle='#bce7fe';
  ctx.beginPath();ctx.arc(x+5,y-19,4,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#bce7fe';ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(x+5,y-13);ctx.lineTo(x+6,y-4);ctx.lineTo(x,y);
  ctx.moveTo(x+5,y-12);ctx.lineTo(x,y-15);ctx.stroke();
 }
 ctx.restore();
}

// TR-04: show the authored zone against the real battlefield surface.
function drawAirliftZone(ctx,w){
 const {dropFrom,dropTo}=w.level.airlift;
 const {rifle,rocket}=w.airlift.delivered;
 if(rifle&&rocket)return;
 const ground=x=>groundY(w.level,x);
 const points=[dropFrom,...w.level.terrain.points.map(([x])=>x).filter(x=>x>dropFrom&&x<dropTo),dropTo];
 ctx.save();
 ctx.strokeStyle='#9eece0';ctx.lineWidth=3;ctx.setLineDash([9,6]);
 ctx.beginPath();
 for(const [i,x] of points.entries()){
  if(i===0)ctx.moveTo(x,ground(x)-9);else ctx.lineTo(x,ground(x)-9);
 }
 ctx.stroke();ctx.setLineDash([]);
 for(const x of [dropFrom,dropTo]){
  const y=ground(x)-9;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-22);ctx.stroke();
 }
 const center=(dropFrom+dropTo)/2,y=ground(center)-96;
 ctx.font='bold 14px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
 const label='AIRLIFT ZONE',width=ctx.measureText(label).width+16;
 ctx.fillStyle='#0b1727ef';ctx.fillRect(center-width/2,y-11,width,22);
 ctx.fillStyle='#c0f9ed';ctx.fillText(label,center,y);
 ctx.restore();
}
