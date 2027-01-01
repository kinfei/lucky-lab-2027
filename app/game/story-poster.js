// A shareable 9:16 poster, rendered entirely on the player's device.
export function drawStoryPoster(canvas,{lang,sheep,nickname,future,goals,art}){
 canvas.width=1080;canvas.height=1920;
 const c=canvas.getContext("2d"),en=lang==="en",w=1080,h=1920,cream="#fff0c9",ink="#79352f",red="#a52d3d",gold="#eec46b";
 const font='"PingFang SC","Noto Sans CJK SC","Microsoft YaHei",system-ui,sans-serif';
 const round=(x,y,width,height,r,fill,stroke,line=3)=>{c.beginPath();c.roundRect(x,y,width,height,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=line;c.stroke()}};
 const text=(value,y,size,color=cream,weight=700,max=840)=>{c.font=weight+" "+size+"px "+font;c.fillStyle=color;c.textAlign="center";c.textBaseline="middle";c.fillText(String(value),w/2,y,max)};
 const wrap=(value,y,size,color,max)=>{c.font="500 "+size+"px "+font;const parts=en?String(value).split(/\s+/):Array.from(String(value));let row="",rows=[];for(const part of parts){const next=row+(row&&en?" ":"")+part;if(row&&c.measureText(next).width>max){rows.push(row);row=part}else row=next}if(row)rows.push(row);if(rows.length>2){rows=rows.slice(0,2);while(rows[1]&&c.measureText(rows[1]+"…").width>max)rows[1]=rows[1].slice(0,-1);rows[1]+="…"}rows.forEach((line,i)=>text(line,y+i*size*1.38,size,color,500,max))};
 const spark=(x,y,r)=>{c.beginPath();for(let i=0;i<8;i++){const angle=-Math.PI/2+i*Math.PI/4,rad=i%2?r*.25:r,px=x+Math.cos(angle)*rad,py=y+Math.sin(angle)*rad;i?c.lineTo(px,py):c.moveTo(px,py)}c.closePath();c.fillStyle=gold;c.fill()};
 const lantern=(x,y,s)=>{c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=gold;c.lineWidth=4;c.beginPath();c.moveTo(0,-90);c.lineTo(0,-26);c.stroke();c.fillStyle="#c75242";c.beginPath();c.ellipse(0,0,32,43,0,0,Math.PI*2);c.fill();c.stroke();for(const off of [-12,0,12]){c.beginPath();c.moveTo(off,-35);c.quadraticCurveTo(off*1.5,0,off,35);c.stroke()}c.beginPath();c.moveTo(-12,43);c.lineTo(12,43);c.moveTo(0,43);c.lineTo(0,70);c.stroke();c.restore()};
 const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,"#842b3b");g.addColorStop(.48,"#b33242");g.addColorStop(1,"#d17058");c.fillStyle=g;c.fillRect(0,0,w,h);
 for(const [inset,col] of [[46,"#e9bc7266"],[60,"#f9d99144"]]){c.strokeStyle=col;c.lineWidth=3;c.beginPath();c.roundRect(inset,inset,w-inset*2,h-inset*2,64);c.stroke()}
 lantern(156,176,.9);lantern(912,186,.8);
 [[112,420,19],[963,390,25],[110,1490,29],[946,1515,19],[168,1651,15],[901,1642,21],[540,116,16]].forEach(([x,y,r])=>spark(x,y,r));
 text("2027  •  LUCKY LAB",236,31,gold,800);text(en?"Hugs & Good Luck!":"羊年好运抱抱！",340,en?75:91,cream,900);text(en?"YEAR OF THE GOAT":"丁未羊年 · 新春限定",425,38,"#f6d98f",600);
 round(106,500,868,955,60,"#712032");round(106,483,868,955,60,"#ffeac1","#edc174",7);round(127,504,826,913,48,"#fff5de","#d4a35d",2);
 text(en?"MY LUCKY SHEEP":"我的好运小羊",573,34,ink,800);
 c.fillStyle="#f5dda2";c.beginPath();c.ellipse(540,853,350,247,0,0,Math.PI*2);c.fill();c.strokeStyle="#e1bd77";c.lineWidth=3;c.beginPath();c.ellipse(540,853,335,231,0,0,Math.PI*2);c.stroke();
 const a=document.createElement("canvas");a.width=1080;a.height=742;art(a,"sheep",sheep.variant,{smile:true});c.drawImage(a,0,510,1080,742);
 text(sheep.title,1135,en?53:66,red,900,735);text(nickname||(en?"Lucky Researcher":"好运研究员"),1200,37,ink,700,730);wrap(sheep.desc,1260,34,ink,705);
 round(194,1343,692,65,32,"#f9dfac","#d5af72",2);text(future?(en?"2027 keyword: ":"年度关键词 · ")+future:goals.join(" · "),1377,30,ink,700,648);
 text(en?"Make your own luck!":"你也来领养一只吧！",1536,en?48:54,cream,850);text("lucky-lab-2027.vercel.app",1610,31,"#f9df9d",600,780);spark(540,1710,25)
}
