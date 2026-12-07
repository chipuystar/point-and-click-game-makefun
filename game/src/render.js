/** Canvas painter for Warung Malam — painted night warung, Mama, 3 hotspots, dialogue, inventory. */
const W=960,H=540;
export function createRenderer(canvas){
  const ctx=canvas.getContext('2d');
  let cw=W,ch=H,scale=1,ox=0,oy=0;
  function resize(width,height){cw=width;ch=height;scale=Math.min(cw/W,ch/H);ox=(cw-W*scale)/2;oy=(ch-H*scale)/2;}
  function transform(){ctx.setTransform(scale,0,0,scale,ox,oy);}
  function getHotspots(world){
    if(world.screen!=='play')return[];
    const hs=[{id:'mama',x:380,y:180,w:140,h:220},{id:'shelf',x:70,y:120,w:120,h:160},{id:'counter',x:620,y:300,w:180,h:100}];
    if(world.flags.hasMortar&&world.flags.hasChili&&!world.flags.recipeFound)hs.push({id:'combine',x:300,y:460,w:360,h:56});
    return hs;
  }
  function drawBackground(){
    const sky=ctx.createLinearGradient(0,0,0,H);
    sky.addColorStop(0,'#0a1020');sky.addColorStop(0.55,'#1a2238');sky.addColorStop(1,'#2a1a12');
    ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
    ctx.fillStyle='rgba(255,240,200,0.7)';
    for(const [x,y] of [[40,30],[120,50],[200,20],[280,60],[800,40],[880,25],[700,55],[500,15]]){ctx.beginPath();ctx.arc(x,y,1.5,0,Math.PI*2);ctx.fill();}
    const glow=ctx.createRadialGradient(480,200,20,480,220,280);
    glow.addColorStop(0,'rgba(255,180,60,0.35)');glow.addColorStop(1,'rgba(255,120,20,0)');
    ctx.fillStyle=glow;ctx.fillRect(200,40,560,320);
    ctx.fillStyle='#3d2818';ctx.beginPath();ctx.moveTo(40,160);ctx.lineTo(200,90);ctx.lineTo(760,90);ctx.lineTo(920,160);ctx.closePath();ctx.fill();
    ctx.strokeStyle='#2a1a10';ctx.lineWidth=3;ctx.stroke();
    ctx.fillStyle='#2c2118';ctx.fillRect(80,160,800,220);
    ctx.fillStyle='#4a3220';ctx.fillRect(60,360,840,50);
    ctx.fillStyle='#3a2818';ctx.fillRect(60,410,840,30);
    ctx.fillStyle='#1a1410';ctx.fillRect(0,440,W,100);
  }
  function drawShelf(){
    ctx.fillStyle='#5a3c28';ctx.fillRect(70,120,120,160);
    ctx.strokeStyle='#2a1a10';ctx.lineWidth=2;ctx.strokeRect(70,120,120,160);
    for(const [c,x,y] of [['#c44',85,150],['#4a8',120,155],['#c84',155,148],['#88c',95,210],['#a64',140,205]]){
      ctx.fillStyle=c;ctx.fillRect(x,y,22,28);ctx.fillStyle='#eee';ctx.fillRect(x+4,y+4,14,8);
    }
    ctx.fillStyle='#f0d080';ctx.font='11px serif';ctx.fillText('SPICES',95,140);
  }
  function drawCounterHotspot(){
    ctx.fillStyle='rgba(0,0,0,0.15)';ctx.fillRect(620,300,180,100);
    ctx.strokeStyle='#6a4a30';ctx.lineWidth=2;ctx.setLineDash([6,4]);ctx.strokeRect(620,300,180,100);ctx.setLineDash([]);
    ctx.fillStyle='#c9a070';ctx.font='12px serif';ctx.fillText('under the counter',640,350);
  }
  function drawMama(){
    const x=450,y=280;
    ctx.fillStyle='#a84830';ctx.beginPath();ctx.ellipse(x,y+40,45,70,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#e8d8c0';ctx.fillRect(x-30,y+10,60,80);
    ctx.fillStyle='#e0b090';ctx.beginPath();ctx.arc(x,y-30,32,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#2a1810';ctx.beginPath();ctx.arc(x,y-40,34,Math.PI,0);ctx.fill();
    ctx.fillStyle='#1a1010';ctx.beginPath();ctx.arc(x-10,y-32,3,0,Math.PI*2);ctx.arc(x+10,y-32,3,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='#8a5040';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y-22,10,0.15*Math.PI,0.85*Math.PI);ctx.stroke();
    ctx.fillStyle='#f5e6c8';ctx.font='bold 13px serif';ctx.textAlign='center';ctx.fillText('Mama',x,y+120);ctx.textAlign='left';
  }
  function drawDialogue(text){
    if(!text)return;
    ctx.fillStyle='rgba(10,12,20,0.85)';ctx.fillRect(40,20,880,56);
    ctx.strokeStyle='#c9a070';ctx.lineWidth=2;ctx.strokeRect(40,20,880,56);
    ctx.fillStyle='#f5e6c8';ctx.font='18px serif';ctx.fillText(text,56,54);
  }
  function drawInventory(world){
    ctx.fillStyle='rgba(15,12,10,0.9)';ctx.fillRect(0,470,W,70);
    ctx.strokeStyle='#5a4030';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,470);ctx.lineTo(W,470);ctx.stroke();
    ctx.fillStyle='#c9a070';ctx.font='14px serif';ctx.fillText('Inventory',20,492);
    let sx=120;
    for(const s of [{flag:'hasMortar',label:'Mortar',color:'#8a7060'},{flag:'hasChili',label:'Chili',color:'#c04030'}]){
      ctx.fillStyle=world.flags[s.flag]?s.color:'#2a2420';ctx.fillRect(sx,485,100,44);
      ctx.strokeStyle=world.flags[s.flag]?'#e8c080':'#3a3028';ctx.lineWidth=2;ctx.strokeRect(sx,485,100,44);
      if(world.flags[s.flag]){ctx.fillStyle='#f5e6c8';ctx.font='13px serif';ctx.textAlign='center';ctx.fillText(s.label,sx+50,512);ctx.textAlign='left';}
      sx+=120;
    }
    if(world.flags.hasMortar&&world.flags.hasChili&&!world.flags.recipeFound){
      ctx.fillStyle='#3a6020';ctx.fillRect(400,485,200,44);ctx.strokeStyle='#80c040';ctx.lineWidth=2;ctx.strokeRect(400,485,200,44);
      ctx.fillStyle='#e8f0c0';ctx.font='bold 14px serif';ctx.textAlign='center';ctx.fillText('Use mortar + chili',500,512);ctx.textAlign='left';
    }
  }
  function drawTitle(){
    ctx.fillStyle='#0a1020';ctx.fillRect(0,0,W,H);
    const g=ctx.createRadialGradient(480,200,10,480,200,200);
    g.addColorStop(0,'rgba(255,160,40,0.4)');g.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=g;ctx.fillRect(280,0,400,400);
    ctx.fillStyle='#f5e6c8';ctx.font='bold 56px serif';ctx.textAlign='center';ctx.fillText('Warung Malam',480,220);
    ctx.font='22px serif';ctx.fillStyle='#c9a070';ctx.fillText('A night at the street-food stall',480,270);
    ctx.font='18px serif';ctx.fillStyle='#a09070';ctx.fillText('Click to begin · mouse only',480,360);ctx.textAlign='left';
  }
  function drawWin(world){
    drawBackground();drawMama();drawInventory(world);
    ctx.fillStyle='rgba(10,20,10,0.75)';ctx.fillRect(120,140,720,200);
    ctx.strokeStyle='#80c040';ctx.lineWidth=3;ctx.strokeRect(120,140,720,200);
    ctx.fillStyle='#e8f0c0';ctx.font='bold 36px serif';ctx.textAlign='center';ctx.fillText('Recipe recovered!',480,220);
    ctx.font='20px serif';ctx.fillStyle='#c0d090';ctx.fillText("Mama's sambal will taste like home again.",480,270);
    ctx.fillStyle='#a0b070';ctx.font='16px serif';ctx.fillText('Click to return to title',480,310);ctx.textAlign='left';
  }
  function draw(world){
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cw,ch);ctx.fillStyle='#0b0e14';ctx.fillRect(0,0,cw,ch);transform();
    if(world.screen==='title'){drawTitle();return;}
    if(world.screen==='win'){drawWin(world);return;}
    drawBackground();drawShelf();drawCounterHotspot();drawMama();
    drawDialogue(world.dialogue||'The night warung smells of chili and charcoal.');
    drawInventory(world);
    ctx.strokeStyle='rgba(232,176,64,0.35)';ctx.lineWidth=2;ctx.setLineDash([4,4]);
    ctx.strokeRect(380,180,140,220);ctx.strokeRect(70,120,120,160);ctx.strokeRect(620,300,180,100);ctx.setLineDash([]);
  }
  return{draw,resize,getHotspots};
}
