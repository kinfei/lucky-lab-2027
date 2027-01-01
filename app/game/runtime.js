import {createMusicMixer} from "./music-mixer";
import {drawStoryPoster} from "./story-poster";
import {malaysianFortunes} from "./fortunes";
import {packetTiers,choosePacket} from "./red-packets";

export function initGame(){

const translationPairs=[
["好运研究所","Lucky Lab"],["✦ 成就","✦ Awards"],["2027 · 丁未羊年","2027 · Year of the Goat"],["新春好运","Lunar New Year"],["研究所","Lucky Lab"],["去年扭出好运，今年亲手制造好运。","Last year we spun for luck. This year, make your own."],["一起来收集祝福，领养你的专属好运小羊吧！","Collect blessings and adopt your very own lucky sheep!"],["开始好运实验","Start experimenting"],["今日实验","Today's experiments"],["待实验","Ready"],["✓ 已完成","✓ Done"],["好运合成器","Lucky Sheep Maker"],["挑选三个心愿，召唤专属小羊。","Pick three wishes and summon your sheep."],["开始合成　✦","Mix your luck ✦"],["红包实验室","Red Packet Lab"],["打开神秘虚拟红包，收下新春祝福。","Open a mystery packet for a festive blessing."],["拆个红包　✦","Open a packet ✦"],["未来预测仪","Fortune Orb"],["摇一摇好运球，解锁年度关键词。","Reveal your word for the year."],["探索未来　✦","Discover your future ✦"],["我的好运身份证","My Lucky ID"],["合成小羊后即可生成","Adopt a sheep to make your card"],["查看","View"],["隐藏成就","Hidden achievements"],["每次实验都可能有惊喜","Every experiment holds a surprise"],["收集","Collect"],["新春限定 · 祝你所愿皆如愿　✺　纯娱乐，不代表真实运势","Lunar New Year edition · May your wishes come true ✺ Just for fun, not a real prediction."],
["选择 3 个最想实现的愿望，制造专属好运小羊。","Choose three wishes to create your lucky sheep."],["财运","Wealth"],["事业","Career"],["爱情","Love"],["健康","Health"],["好运","Luck"],["松弛","Ease"],["旅行","Travel"],["家庭","Family"],["睡眠","Sleep"],["金元宝羊","Golden Ingot Sheep"],["财运满满，钱包鼓鼓。","May abundance fill your days and your wallet."],["闪闪发光羊","Shining Star Sheep"],["愿你的努力被看见，万事有回响。","May your hard work be seen and rewarded."],["甜甜蜜蜜羊","Sweetheart Sheep"],["爱与被爱，都恰好发生。","May love find you in all the right ways."],["元气满满羊","Little Energizer"],["身体棒棒，笑容常在。","Good health and plenty of reasons to smile."],["幸运爆棚羊","Extra Lucky Sheep"],["平凡的日子也会有惊喜。","Even ordinary days can hold lovely surprises."],["快乐摸鱼羊","Chill Sheep"],["忙里偷闲，快乐加倍。","Take a little break and double your happiness."],["环游世界羊","Globe Trotter Sheep"],["带着好奇心，走向每个新地方。","Follow your curiosity to new places."],["团团圆圆羊","Together Sheep"],["灯火可亲，家人常伴。","May home be warm and loved ones close."],["睡饱饱羊","Sleepy Sheep"],["今晚早睡，明天元气满格。","Rest well tonight and wake up refreshed."],["天选锦鲤羊","Golden Koi Sheep"],["愿你一路有光，所有努力终有回报。","May your path shine and your efforts pay off."],
["财运滚滚，快乐管够！","May prosperity roll in and happiness never run out!"],["新的一年，烦恼清零，幸福续费。","Reset your worries and renew your happiness."],["愿工资涨涨涨，假期长长长。","May your pay rise and your holidays get longer!"],["祝你吃好睡好，万事刚刚好。","Eat well, sleep well, and may everything feel just right."],["愿今年的好运比手机电量还耐用！","May your luck outlast your phone battery!"],["工作顺利，周末无限接近。","May work go smoothly and weekends come sooner."],["愿爱的人都在身边，想去的地方都能抵达。","May loved ones stay close and your dream destinations come true."],["事事顺遂，羊眉吐气！","Wishing you smooth sailing and a baa-rilliant year!"],["不必事事满分，也能天天开心。","Life needn't be perfect to be happy every day."],["新年新气象，早日实现想实现的小愿望。","New year, fresh starts — may your little wishes come true."],
["破局","Breakthrough"],["旧的难题，也许会找到新的解法。试着迈出那一步。","An old challenge may have a new solution. Try taking that first step."],["丰盛","Abundance"],["给自己一点时间，让每一份努力慢慢开花。","Give yourself time and let every effort bloom."],["给生活留一点空白，快乐会找到自己的位置。","Leave a little space in your life for joy to find its way."],["勇气","Courage"],["勇敢不是不害怕，而是带着期待走向未知。","Courage is moving into the unknown with hope, even when afraid."],["相遇","Connection"],["珍惜身边每一次真诚的相遇。","Treasure every genuine connection along the way."],["远方","Adventure"],["把一个想去的地方，变成一段真实的旅程。","Turn a dream destination into a real adventure."],["成长","Growth"],["和昨天的自己相比，已经是很棒的进步。","Look how far you've come since yesterday."],["团圆","Togetherness"],["与重要的人一起，把日常过成纪念日。","Turn ordinary days into memories with the people who matter."],
["初次见羊","Nice to Sheep You"],["完成首次好运合成","Make your first lucky sheep"],["红包小能手","Packet Pro"],["打开第一个红包","Open your first red packet"],["未来探索者","Future Explorer"],["获取年度关键词","Reveal your word of the year"],["三喜临门","Triple Happiness"],["完成全部三个实验","Complete all three experiments"],["万里挑一","One in a Million"],["合成稀有好运小羊","Summon a rare lucky sheep"],["好运科学家","Luck Scientist"],["累计合成五次小羊","Make five lucky sheep"],["神秘成就","Mystery achievement"],["继续实验，发现惊喜","Keep experimenting to discover it"],["继续收集","Keep collecting"],
["最多选择三个心愿哦","Choose up to three wishes"],["✦ 开始合成","✦ Mix my luck"],["正在调配好运…","Mixing your luck…"],["一点点愿望，一点点幸运，再加入一大勺快乐。","A pinch of wishes, a dash of luck and a big spoonful of joy."],["好运加载中","Loading good luck"],["恭喜！好运合成成功","Congratulations! Your sheep is here"],["✦ SSR 隐藏小羊","✦ SSR Secret Sheep"],["✦ 好运小羊","✦ Lucky Sheep"],["再合成一次","Mix again"],["制作好运身份证","Make Lucky ID"],
["选一个喜欢的红包。每一个都藏着新春祝福！","Choose your favourite red packet. A blessing awaits inside!"],["虚拟红包 · 没有现金或金钱奖励","Virtual red packets · No cash or monetary prizes"],["好运红包已拆开！","Your lucky packet is open!"],["新春祝福","New Year blessing"],["恭喜发财","Wishing you prosperity"],["再拆一个","Open another"],["收下祝福","Accept blessing"],["88 种大马好运关键词，点一下就知道！","88 Malaysian lucky keywords. Just tap to reveal yours!"],["✦ 摇一摇，看看 2027","✦ Reveal my 2027"],["纯属娱乐，未来由自己创造。","Just for fun. Your future is yours to create."],["正在接收好运信号…","Receiving lucky signals…"],["你的 2027 年度关键词","Your 2027 word of the year"],["娱乐预测","Just-for-fun prediction"],["再预测一次","Try again"],["收下好运","Accept my luck"],
["先到好运合成器领养一只小羊，再来制作专属身份证。","Adopt a sheep in the Lucky Sheep Maker to create your ID."],["去合成小羊","Make a lucky sheep"],["填上昵称，保存或分享你的羊年好运！","Add a nickname, then save or share your Lunar New Year luck!"],["昵称（选填）","Nickname (optional)"],["好运研究员","Lucky Researcher"],["好运身份证图片","Lucky ID image"],["保存图片","Save image"],["分享好运","Share luck"],["好运卡已生成","Lucky card created"],["分享文字与链接已复制","Share text and link copied"],["请保存图片，并复制浏览器链接分享","Save the image and copy the page link to share"],["2027 新春好运研究所","2027 Lunar New Year Lucky Lab"],["✦ SSR 隐藏好运","✦ SSR Secret Luck"],["✦ 羊年限定好运","✦ Year of the Goat Edition"],["祝你所愿皆如愿","May all your wishes come true"],["关闭","Close"],["戴着红围巾的手绘好运小羊在新春实验室","Hand-drawn lucky sheep with a red scarf in the New Year lab"]
];
translationPairs.push(
["羊年到，","Hello, Year of the Goat!"],["好运抱抱！","Hugs & Good Luck!"],["今天的快乐，由这只小羊负责。","This little sheep is here to brighten your day."],["点一下，领走你的新年好运！","One tap to claim your New Year luck!"],["✦ 一键领好运","✦ Get Lucky"],["自己挑心愿","Choose my wishes"],["摸摸小羊","Pet the sheep"],["摸摸我，有好运！","Pet me for good luck!"],["♡ 摸一摸","♡ Pet me"],["新年快乐 · 好运满满 · 羊羊得意","Happy New Year · Lots of Luck · Baa-rilliant Days"],["好运游乐园","Lucky Playground"],["戳戳好运","Bubble Pop"],["点破软萌泡泡，收集六份祝福。","Pop six cute bubbles to collect blessings."],["戳个泡泡　✦","Pop a bubble ✦"],["没有倒计时，随便戳！每个泡泡都藏着好运。","No timer, just tap! Every bubble hides a blessing."],["戳一个泡泡吧！","Pop a bubble!"],["再玩一轮","Play again"],["六份好运，都到手啦！","All six blessings collected!"],["泡泡收藏家","Bubble Collector"],["戳完一轮好运泡泡","Pop a full round of lucky bubbles"],["小羊好朋友","Sheep's Best Friend"],["摸摸小羊五次","Pet the lucky sheep five times"],["咩～ 好运加一！","Baa! +1 good luck!"],["今天也要开心呀！","Have a happy day!"],["摸摸头，烦恼走！","Pet my head, worries go away!"],["再抱一下！","One more hug!"],["你超棒的！","You're amazing!"],["新春快乐！","Happy Lunar New Year!"]
);
malaysianFortunes.forEach(([key,blessing,enKey,enBlessing])=>translationPairs.push([key,enKey],[blessing,enBlessing]));
packetTiers.forEach(t=>{translationPairs.push([t.name,t.en],...t.entries)});
translationPairs.push(
 ["100 种大马搞笑祝福，还有隐藏金红包！","100 funny Malaysian blessings, plus secret gold packets!"],
 ["选一个喜欢的红包，拆出大马专属好运！","Pick any packet for your Malaysian-style blessing!"],
 ["祝福收集","Blessings collected"],["✦ 新祝福已收藏！","✦ New blessing collected!"],
 ["已经收藏过的祝福","Already collected"]
);
translationPairs.push(["🐑 新手导览","🐑 How to play"]);
translationPairs.push(["开始合成","Mix your luck"],["拆个红包","Open a packet"],["探索未来","Discover your future"],["戳个泡泡","Pop a bubble"],["↗ 分享给朋友","↗ Share with friends"],["游戏链接已复制","Game link copied"],["请复制浏览器链接分享","Copy the browser link to share"]);
translationPairs.push(["好运身份证","Lucky ID"],["IG Story 海报","IG Story poster"],["选择分享格式","Choose share format"],["保存海报","Save poster"],["分享海报","Share poster"],["复制游戏链接","Copy game link"],["海报已生成","Poster saved"],["保存海报后，到 Instagram Story 上传图片，再添加链接贴纸。","Save the poster, upload it to Instagram Stories and add a link sticker."],["专属好运海报","Personal lucky poster"]);
const dict=new Map(translationPairs);
const requestedLang=new URLSearchParams(location.search).get("lang");
let lang=requestedLang==="en"||(requestedLang===null&&location.pathname.replace(/\/$/,"")==="/en")?"en":"zh";
function shareURL(){const url=new URL("/",location.origin);url.searchParams.set("lang",lang);return url.href}
function tr(s){if(lang!=="en"||typeof s!=="string")return s;const text=s.trim();let v=dict.get(text);if(v===undefined){
let m;if((m=text.match(/^已完成 (\d+) \/ (\d+)$/)))v="Completed "+m[1]+" / "+m[2];else if((m=text.match(/^已解锁 (\d+) \/ (\d+) 个成就$/)))v=m[1]+" / "+m[2]+" achievements unlocked";else if((m=text.match(/^已收集 (\d+) \/ (\d+) 个好运印章$/)))v=m[1]+" / "+m[2]+" lucky stamps collected";else if((m=text.match(/^选好你的愿望（(\d+)\/3）$/)))v="Choose wishes ("+m[1]+"/3)";else if((m=text.match(/^成就解锁 · (.+)$/)))v="Achievement unlocked · "+tr(m[1]);else if((m=text.match(/^(.+) · 点击制作分享卡$/)))v=tr(m[1])+" · Make share card";else if((m=text.match(/^年度关键词 · (.+)$/)))v="Word of the year · "+tr(m[1]);else if((m=text.match(/^编号 (.+)$/)))v="ID "+m[1];else if((m=text.match(/^戳好运泡泡 (\d+)$/)))v="Pop lucky bubble "+m[1];else if((m=text.match(/^拆开(.)红包$/)))v="Open "+({"福":"fortune","吉":"luck","喜":"joy"}[m[1]]||"red")+" packet";else if((m=text.match(/^(🐑|🧧|🔮|🏮|🌟|🧪|🫧|💗|🔒) (.+)$/u)))v=m[1]+" "+tr(m[2]);else if(text.includes(" · "))v=text.split(" · ").map(tr).join(" · ");else return s;
}return s.replace(text,v)}
const nodes=new WeakMap(),attrs=new WeakMap();
function localize(root=document.body){const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){return n.parentElement?.closest("script,style,#languageBtn,#musicBtn,.seal,.logo,.envelope b")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});let n;while(n=walker.nextNode()){const old=nodes.get(n);const source=old&&n.nodeValue===old.out?old.source:n.nodeValue;const out=tr(source);nodes.set(n,{source,out});if(n.nodeValue!==out)n.nodeValue=out}root.querySelectorAll("[aria-label],[placeholder]").forEach(e=>{if(e.id==="musicBtn"||e.id==="languageBtn")return;let values=attrs.get(e)||{};for(const k of ["aria-label","placeholder"]){if(!e.hasAttribute(k))continue;let v=e.getAttribute(k),old=values[k],source=old&&v===old.out?old.source:v,out=tr(source);values[k]={source,out};if(v!==out)e.setAttribute(k,out)}attrs.set(e,values)});document.documentElement.lang=lang==="en"?"en":"zh-Hans";document.title=lang==="en"?"Lucky Lab 2027 · Lunar New Year 🐑":"2027 新春好运研究所 🐑"}


const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], pick=a=>a[Math.floor(Math.random()*a.length)];
const ink="#76503a",red="#b43d3b",gold="#e6b65c",white="#fff6df",green="#849b77";
function art(canvas,type="hero",variant=0,pose=null){
 const c=canvas.getContext("2d"),w=canvas.width,h=canvas.height;c.clearRect(0,0,w,h);c.save();c.scale(w/320,h/220);c.lineCap="round";c.lineJoin="round";
 const path=(pts,fill,stroke=ink,lw=1.7)=>{c.beginPath();c.moveTo(...pts[0]);pts.slice(1).forEach(p=>c.lineTo(...p));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}};
 const oval=(x,y,rx,ry,f,s=ink,lw=1.7)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw;c.stroke()}};
 const line=(pts,col=ink,lw=1.5)=>{c.beginPath();c.moveTo(...pts[0]);pts.slice(1).forEach(p=>c.lineTo(...p));c.strokeStyle=col;c.lineWidth=lw;c.stroke()};
 const round=(x,y,ww,hh,r,f,s=ink)=>{c.beginPath();c.roundRect(x,y,ww,hh,r);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=1.7;c.stroke()}};
 const spark=(x,y,r=7,col=gold)=>{path([[x,y-r],[x+r*.23,y-r*.23],[x+r,y],[x+r*.23,y+r*.23],[x,y+r],[x-r*.23,y+r*.23],[x-r,y],[x-r*.23,y-r*.23]],col,null)};
 const text=(str,x,y,size,col=ink)=>{c.font="bold "+size+"px serif";c.fillStyle=col;c.textAlign="center";c.fillText(str,x,y)};
 // Flask is anchored to the hoof's coordinate system, so it moves with the sheep.
 const heldFlask=(side,p)=>{c.save();c.translate(0,-4);c.rotate(side*(.09+(p?.wave||0)*.09));
  const outline=[[-5,-20],[5,-20],[5,-3],[19,20],[-19,20],[-5,-3]];
  path(outline,"#fff5df");
  c.save();c.beginPath();c.moveTo(...outline[0]);outline.slice(1).forEach(pt=>c.lineTo(...pt));c.closePath();c.clip();
  const slosh=(p?.sway||0)*.38+(p?.tilt||0)*15;
  path([[-24,4-slosh],[24,4+slosh],[24,25],[-24,25]],side<0?green:"#d98e71",null);
  line([[-23,4-slosh],[23,4+slosh]],side<0?"#c4d1a4":"#f9d890",1.6);
  oval(-5,12,2.3,2.3,"#fff6df",null);oval(6,16,3.1,3.1,side<0?"#d6e5b9":"#f9d890",null);
  c.restore();path(outline,null,ink,1.8);
  round(-6,-22,12,5,1.5,"#fcf4df");line([[-2,-15],[-2,-6]],"#ffffff",1.3);
  c.restore()
 };
 const sheep=(x,y,scale=1,scarf=red,p=null,holding=false)=>{c.save();c.translate(x,y);c.scale(scale,scale);
 oval(0,72,56-(p?.lift||0)*.65,9-(p?.lift||0)*.12,"#a9793a24",null);
 c.translate(p?.sway||0,-(p?.lift||0));c.rotate(p?.tilt||0);c.scale(p?.wide||1,p?.tall||1);
 oval(-25,59,8,14,"#b98968");oval(25,59,8,14,"#b98968");
 // wool outline drawn as a continuous scalloped silhouette
 c.beginPath();c.moveTo(-49,32);c.bezierCurveTo(-67,18,-55,4,-47,2);c.bezierCurveTo(-58,-15,-44,-29,-31,-28);c.bezierCurveTo(-36,-46,-18,-54,-5,-45);c.bezierCurveTo(7,-60,28,-48,29,-35);c.bezierCurveTo(45,-41,59,-25,51,-11);c.bezierCurveTo(66,0,61,16,53,23);c.bezierCurveTo(68,42,52,57,37,55);c.bezierCurveTo(33,70,12,70,5,59);c.bezierCurveTo(-10,73,-30,63,-33,54);c.bezierCurveTo(-48,58,-60,46,-49,32);c.closePath();c.fillStyle=white;c.fill();c.strokeStyle=ink;c.lineWidth=2;c.stroke();
 for(const k of [-1,1]){c.save();c.translate(k*43,-18);c.rotate(k*(p?.ear||0));oval(0,0,18,10,"#dcae81");c.restore()}oval(-30,-42,15,14,"#bd8a59");oval(30,-42,15,14,"#bd8a59");
 c.strokeStyle=ink;c.lineWidth=1.6;for(const k of [-1,1]){c.beginPath();c.arc(k*30,-42,8,.1,Math.PI*1.8);c.stroke()}
 oval(0,-9,34,32,"#efd2a5");
 if(p?.smile){for(const k of [-1,1]){c.beginPath();c.arc(k*11,-7,5,Math.PI,2*Math.PI);c.strokeStyle=ink;c.lineWidth=1.8;c.stroke()}}
 else{oval(-11,-9,2.6,4,ink,null);oval(11,-9,2.6,4,ink,null)}oval(-21,0,p?.smile?8:6,p?.smile?4:3,"#df967e",null);oval(21,0,p?.smile?8:6,p?.smile?4:3,"#df967e",null);path([[-3,-1],[3,-1],[0,3]],ink,null);c.beginPath();c.arc(0,5,p?.smile?9:6,0,Math.PI);if(p?.smile){c.fillStyle="#92594a";c.fill()}c.strokeStyle=ink;c.stroke();
 round(-34,15,68,14,6,scarf);c.save();c.translate(24,26);c.rotate(p?.scarf||0);path([[-8,0],[8,0],[16,28],[0,22],[-8,30]],scarf);line([[3,9],[8,22]],"#f4db92");c.restore();line([[-23,19],[-23,25]],"#f4db92");
 if(holding){
  for(const side of [-1,1]){
   c.save();c.translate(side*57,23-(p?.wave||0)*5);c.rotate(side*(.07+(p?.wave||0)*.23));
   // Paint the arm, then the glass, then the gripping hoof on top of its neck.
   c.beginPath();c.moveTo(-side*21,9);c.quadraticCurveTo(-side*10,20,side*7,10);c.quadraticCurveTo(side*17,1,side*5,-5);c.quadraticCurveTo(-side*5,-9,-side*17,1);c.closePath();c.fillStyle=white;c.fill();c.strokeStyle=ink;c.lineWidth=1.7;c.stroke();
   heldFlask(side,p);oval(side*10,-7,9,12,white);
   c.restore()
  }
 }else{oval(-46,30,9,12,white);c.save();c.translate(45,29);c.rotate(-(p?.wave||0));oval(0,0,9,12,white);c.restore()}
 c.restore()};
 if(type==="hero"){ // vintage laboratory counter
 c.strokeStyle="#d2b985";c.lineWidth=1;c.beginPath();c.arc(160,111,97,Math.PI,0);c.stroke();c.beginPath();c.arc(160,111,104,Math.PI,0);c.stroke();
 for(let i=0;i<3;i++){let x=25+i*27;line([[x,0],[x,20]],"#bd9761");oval(x,29,9,13,red);line([[x-5,21],[x-5,38]],"#e6b65c");line([[x,42],[x,49]],gold);line([[x-3,49],[x+3,49]],gold)}
 oval(160,184,113,14,"#b27f3d23",null);round(44,165,233,16,4,"#d4a36a");round(55,180,211,18,4,"#a96a4c");
 sheep(155,98,1.05,red,pose,true);
 spark(103,42,9);spark(217,60,10);spark(67,81,5);spark(255,89,6);text("福",155,193,10,"#fff2d2");
 }else if(type==="mix"){sheep(160,98,.76);round(62,133,196,32,6,"#c49b6c");round(70,128,180,9,3,"#e5ba80");round(97,71,13,23,2,white);path([[97,87],[110,87],[122,119],[85,119]],green);oval(104,104,3,4,white,null);round(220,68,11,25,2,white);path([[220,89],[231,89],[247,121],[206,121]],"#d87960");spark(129,45,10);spark(194,35,6);spark(240,64,9);spark(77,55,7);text("好运",160,153,14,"#fff8e1");
 }else if(type==="red"){for(const [x,y,rot] of [[112,104,-.22],[210,107,.22],[160,97,.02]]){c.save();c.translate(x,y);c.rotate(rot);round(-36,-56,72,113,7,red);path([[-35,-55],[35,-55],[35,-22],[0,-8],[-35,-22]],"#df6853",gold);oval(0,-9,13,13,gold);text("福",0,-4,16,red);line([[-24,43],[24,43]],"#e9bd73");c.restore()}for(let i=0;i<4;i++)oval(203+i*12,161-i*3,13,6,gold);spark(68,60,9);spark(250,43,10);spark(258,113,6);spark(92,169,7);
 }else if(type==="future"){oval(160,168,82,11,"#78573a22",null);path([[129,140],[191,140],[204,172],[116,172]],"#ba8060");round(111,166,98,11,5,"#d7ab61");oval(160,91,64,64,"#9eb29b");oval(160,91,58,58,"#b8cdb2","#f7f1d3");oval(141,66,23,13,"#e2ebca",null);spark(158,91,24,"#fff6d4");spark(185,71,7);spark(133,112,8);spark(200,114,6);spark(82,62,10);spark(240,44,12);spark(233,147,7);text("未 来",160,162,12,white);
 }else if(type==="bubble"){
  [[100,105,38,"#f5c6a4"],[168,67,36,"#b9d7af"],[225,110,37,"#f1b9ce"],[163,137,41,"#d9c1ee"]].forEach(([x,y,r,col],i)=>{oval(x,y,r,r,col,"#8c698e",2);oval(x-r*.28,y-r*.35,r*.23,r*.15,"#fff7df",null);spark(x,y,r*.35,"#fff8db");});spark(60,50,7);spark(260,40,10);spark(260,167,8);spark(76,169,10);
 }else{sheep(160,100,1.05,[red,green,"#d99936","#9773ad"][variant%4]);spark(88,43,11);spark(231,64,8);spark(213,159,7);}
 c.restore();
}
art($("#heroCanvas"),"hero");$$("canvas[data-art]").forEach(c=>art(c,c.dataset.art));
const defaults={mixes:0,reds:0,futures:0,sheep:null,blessing:null,future:null,name:"",unlocked:[],futureSeen:[],packetSeen:[],packetHistory:{},bubbleRounds:0,bubblePops:0,pets:0};
let state;try{state={...defaults,...JSON.parse(localStorage.getItem("lucky-lab-2027")||"{}")}}catch{state={...defaults}};
if(!Array.isArray(state.unlocked))state.unlocked=[];
const goals=[["💰","财运"],["✨","事业"],["💗","爱情"],["🌿","健康"],["🍀","好运"],["🍵","松弛"],["✈️","旅行"],["🏡","家庭"],["🌙","睡眠"]];
const sheepTypes=[["金元宝羊","财运满满，钱包鼓鼓。",0],["闪闪发光羊","愿你的努力被看见，万事有回响。",2],["甜甜蜜蜜羊","爱与被爱，都恰好发生。",3],["元气满满羊","身体棒棒，笑容常在。",1],["幸运爆棚羊","平凡的日子也会有惊喜。",2],["快乐摸鱼羊","忙里偷闲，快乐加倍。",1],["环游世界羊","带着好奇心，走向每个新地方。",3],["团团圆圆羊","灯火可亲，家人常伴。",0],["睡饱饱羊","今晚早睡，明天元气满格。",1]];
const blessings=["财运滚滚，快乐管够！","新的一年，烦恼清零，幸福续费。","愿工资涨涨涨，假期长长长。","祝你吃好睡好，万事刚刚好。","愿今年的好运比手机电量还耐用！","工作顺利，周末无限接近。","愿爱的人都在身边，想去的地方都能抵达。","事事顺遂，羊眉吐气！","不必事事满分，也能天天开心。","新年新气象，早日实现想实现的小愿望。"];
const futures=[["破局","旧的难题，也许会找到新的解法。试着迈出那一步。"],["丰盛","给自己一点时间，让每一份努力慢慢开花。"],["松弛","给生活留一点空白，快乐会找到自己的位置。"],["勇气","勇敢不是不害怕，而是带着期待走向未知。"],["相遇","珍惜身边每一次真诚的相遇。"],["远方","把一个想去的地方，变成一段真实的旅程。"],["成长","和昨天的自己相比，已经是很棒的进步。"],["团圆","与重要的人一起，把日常过成纪念日。"]];
futures.push(...malaysianFortunes.map(([keyword,blessing])=>[keyword,blessing]));
function nextFortune(){if(!Array.isArray(state.futureSeen))state.futureSeen=[];const previous=state.future?.[0];if(previous&&!state.futureSeen.includes(previous))state.futureSeen.push(previous);let available=futures.filter(f=>!state.futureSeen.includes(f[0]));if(!available.length){state.futureSeen=[];available=futures.filter(f=>f[0]!==previous)}const result=pick(available);state.futureSeen.push(result[0]);return result}
const badges=[["first","🐑","初次见羊","完成首次好运合成"],["red","🧧","红包小能手","打开第一个红包"],["future","🔮","未来探索者","获取年度关键词"],["all","🏮","三喜临门","完成全部三个实验"],["rare","🌟","万里挑一","合成稀有好运小羊"],["repeat","🧪","好运科学家","累计合成五次小羊"],["bubble","🫧","泡泡收藏家","戳完一轮好运泡泡"],["pet","💗","小羊好朋友","摸摸小羊五次"]];
const save=()=>{try{localStorage.setItem("lucky-lab-2027",JSON.stringify(state))}catch{} update()};
function toast(msg){const old=$(".toast");if(old)old.remove();const e=document.createElement("div");e.className="toast";e.setAttribute("role","status");e.textContent=tr(msg);document.body.append(e);setTimeout(()=>e.remove(),2400)}
function celebrate(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;for(let i=0;i<35;i++){const e=document.createElement("div");e.className="confetti";e.style.left=Math.random()*100+"vw";e.style.background=pick([red,gold,"#e6ac88",green]);e.style.setProperty("--dx",Math.random()*180-90+"px");e.style.animationDelay=Math.random()*.45+"s";document.body.append(e);setTimeout(()=>e.remove(),2200)}}
function unlock(){const test=[state.mixes>0,state.reds>0,state.futures>0,state.mixes&&state.reds&&state.futures,state.sheep?.rare,state.mixes>=5,state.bubbleRounds>=1,state.pets>=5];for(let i=0;i<badges.length;i++)if(test[i]&&!state.unlocked.includes(badges[i][0])){state.unlocked.push(badges[i][0]);setTimeout(()=>toast("成就解锁 · "+badges[i][2]),i*350)}save()}
function update(){const n=[state.mixes,state.reds,state.futures,state.bubbleRounds].filter(Boolean).length;$("#progress").textContent="已完成 "+n+" / 4";["mix","red","future","bubble"].forEach((x,i)=>$("#done-"+x).textContent=[state.mixes,state.reds,state.futures,state.bubbleRounds][i]?"✓ 已完成":"待实验");$("#count").textContent=state.unlocked.length+"/"+badges.length;$("#idStatus").textContent=state.sheep?state.sheep.title+" · 点击制作分享卡":"合成小羊后即可生成";$("#achievementStatus").textContent="已解锁 "+state.unlocked.length+" / "+badges.length+" 个成就";localize()}
let lastFocus,active="",generation=0;
function show(mode){active=mode;generation++;lastFocus=document.activeElement;$("#overlay").classList.add("open");$("#overlay").setAttribute("aria-hidden","false");document.body.style.overflow="hidden";render(mode);$("#close").focus()}
function close(){if(active==="tour")endTour();generation++;active="";$("#overlay").classList.remove("open");$("#overlay").setAttribute("aria-hidden","true");document.body.style.overflow="";lastFocus?.focus()}
$("#close").onclick=close;$("#overlay").onclick=e=>{if(e.target===$("#overlay"))close()};document.addEventListener("keydown",e=>{if(active&&e.key==="Escape")close();if(active&&e.key==="Tab"){let els=$$("#dialog button:not(:disabled),#dialog input");if(!els.length)return;if(e.shiftKey&&document.activeElement===els[0]){e.preventDefault();els.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===els.at(-1)){e.preventDefault();els[0].focus()}}});
$$("[data-open]").forEach(b=>b.onclick=()=>show(b.dataset.open));$("#collectionBtn").onclick=()=>show("achievements");$("#start").onclick=()=>show("quick");$("#customMix").onclick=()=>show("mix");
const body=$("#modalBody");function content(html){body.innerHTML=html;body.querySelectorAll("canvas[data-art]").forEach(c=>art(c,c.dataset.art,Number(c.dataset.variant)||0));localize()}
function artTag(type,variant=0){return '<canvas class="modal-art" data-art="'+type+'" data-variant="'+variant+'" width="320" height="220" aria-hidden="true"></canvas>'}
function randomWishes(){const a=[...Array(goals.length).keys()];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,3)}
const petLines=["咩～ 好运加一！","今天也要开心呀！","摸摸头，烦恼走！","再抱一下！","你超棒的！","新春快乐！"];
let petFrame=0;
const petSound=typeof Audio==="function"?new Audio("/sfx/sheep-baa.mp3"):null;
if(petSound)petSound.preload="auto";
function playPetSound(){
 if(!petSound)return;
 // Restart a single sound instead of stacking clips on rapid taps.
 try{petSound.currentTime=0;petSound.play().catch(()=>{})}catch{}
}
function sheepPose(t){
 const p=Math.max(0,Math.min(1,t)),hop=Math.sin(Math.PI*p),wiggle=Math.sin(p*Math.PI*5),settle=Math.sin(p*Math.PI*2);
 return {lift:22*hop*(.85+.15*Math.cos(p*Math.PI*4)),sway:5*wiggle*hop,tilt:.12*wiggle*hop,wide:1-.065*hop+.08*Math.max(0,-settle)*hop,tall:1+.065*hop-.08*Math.max(0,-settle)*hop,ear:.37*Math.sin(p*Math.PI*7)*hop,scarf:.22*Math.sin(p*Math.PI*5)*hop,wave:.95*hop,smile:p<.95};
}
function animatePet(){
 const canvas=$("#heroCanvas");cancelAnimationFrame(petFrame);
 if(matchMedia("(prefers-reduced-motion: reduce)").matches){art(canvas,"hero",0,{smile:true});return}
 let start=null;
 const frame=now=>{if(start===null)start=now;const progress=Math.min((now-start)/950,1);art(canvas,"hero",0,progress===1?null:sheepPose(progress));if(progress<1)petFrame=requestAnimationFrame(frame);else petFrame=0};
 petFrame=requestAnimationFrame(frame)
}
$("#petSheep").onclick=()=>{
 state.pets++;unlock();$("#petSpeech").textContent=pick(petLines);localize();playPetSound();animatePet();
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const b=$("#petSheep");b.querySelectorAll(".floating-heart").forEach(e=>e.remove());
 for(let i=0;i<5;i++){const h=document.createElement("span");h.className="floating-heart";h.setAttribute("aria-hidden","true");h.textContent=pick(["♡","♥","✦"]);h.style.left=(34+Math.random()*32)+"%";h.style.top=(36+Math.random()*16)+"%";h.style.setProperty("--heart-drift",(-45+i*23)+"px");h.style.animationDelay=(i*.055)+"s";b.append(h);setTimeout(()=>h.remove(),1450)}
};

function bubbleLab(){let popped=0;let prizes=blessings.slice();for(let i=prizes.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[prizes[i],prizes[j]]=[prizes[j],prizes[i]]}
content('<h2 id="modalTitle">戳戳好运</h2><p>没有倒计时，随便戳！每个泡泡都藏着好运。</p><div class="bubble-grid">'+Array.from({length:6},(_,i)=>'<button class="bubble" data-bubble="'+i+'" aria-label="戳好运泡泡 '+(i+1)+'">✦</button>').join("")+'</div><div class="bubble-meter"><span id="bubbleProgress"></span></div><div class="bubble-message" id="bubbleMessage" role="status">戳一个泡泡吧！</div><button class="primary full" id="bubbleAgain" hidden>再玩一轮</button>');
$$("[data-bubble]").forEach(btn=>btn.onclick=()=>{if(btn.disabled)return;btn.disabled=true;btn.classList.add("popped");btn.textContent=pick(["🌸","🍀","🧧","⭐","💗","🐑"]);popped++;state.bubblePops++;$("#bubbleProgress").style.width=(popped/6*100)+"%";$("#bubbleMessage").textContent=prizes[popped-1];localize();if(popped===6){state.bubbleRounds++;unlock();celebrate();$("#bubbleAgain").hidden=false;toast("六份好运，都到手啦！")}else save()});$("#bubbleAgain").onclick=bubbleLab}
function render(m){if(m==="tour")renderTour();if(m==="mix")mix();if(m==="red")redLab();if(m==="future")futureLab();if(m==="card")card();if(m==="achievements")achievements();if(m==="quick")performMix(randomWishes());if(m==="bubble")bubbleLab()}
function mix(){let selection=[];content(artTag("mix")+'<h2 id="modalTitle">好运合成器</h2><p>选择 3 个最想实现的愿望，制造专属好运小羊。</p><div class="choices">'+goals.map((g,i)=>'<button class="choice" data-choice="'+i+'" aria-pressed="false"><b>'+g[0]+'</b>'+g[1]+'</button>').join("")+'</div><button class="primary full" id="mixGo" disabled>选好你的愿望（0/3）</button>');$$("[data-choice]").forEach(b=>b.onclick=()=>{const i=+b.dataset.choice;if(selection.includes(i))selection=selection.filter(x=>x!==i);else if(selection.length<3)selection.push(i);else{toast("最多选择三个心愿哦");return}b.classList.toggle("selected",selection.includes(i));b.setAttribute("aria-pressed",String(selection.includes(i)));$("#mixGo").disabled=selection.length!==3;$("#mixGo").textContent=selection.length===3?"✦ 开始合成":"选好你的愿望（"+selection.length+"/3）";localize()});$("#mixGo").onclick=()=>performMix(selection)}
function performMix(selection){const token=generation;content(artTag("mix")+'<h2 id="modalTitle">正在调配好运…</h2><p>一点点愿望，一点点幸运，再加入一大勺快乐。</p><div class="result"><span class="spinner">✦</span> 好运加载中</div>');$(".modal-art").classList.add("shaking");setTimeout(()=>{if(token!==generation)return;const rare=Math.random()<.12||state.mixes===4;const t=rare?["天选锦鲤羊","愿你一路有光，所有努力终有回报。",2]:sheepTypes[pick(selection)];state.mixes++;state.sheep={title:t[0],desc:t[1],variant:t[2],rare,goals:selection.map(i=>goals[i][1]),id:"27-"+String(Math.floor(100000+Math.random()*900000))};unlock();celebrate();mixResult()},850)}
function mixResult(){const s=state.sheep;content(artTag("sheep",s.variant)+'<h2 id="modalTitle">恭喜！好运合成成功</h2><div class="result"><span class="rare">'+(s.rare?"✦ SSR 隐藏小羊":"✦ 好运小羊")+'</span><h3>'+s.title+'</h3><p>'+s.desc+'</p><p>'+s.goals.join(" · ")+'</p></div><div class="rowbtn"><button class="secondary" id="again">再合成一次</button><button class="primary" id="makeCard">制作好运身份证</button></div>');$("#again").onclick=mix;$("#makeCard").onclick=()=>{active="card";card()}}
function redLab(){
 if(!Array.isArray(state.packetSeen))state.packetSeen=[];
 const collected=new Set(state.packetSeen).size;
 content(artTag("red")+'<h2 id="modalTitle">红包实验室</h2><p>选一个喜欢的红包，拆出大马专属好运！</p><div class="packet-progress"><span>祝福收集</span><strong>'+collected+' / 100</strong></div><div class="packet-track" role="progressbar" aria-label="祝福收集" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+collected+'"><i style="width:'+collected+'%"></i></div><div class="envelopes">'+["福","吉","喜"].map((x,i)=>'<button class="envelope" data-envelope="'+i+'" aria-label="拆开'+x+'红包"><b>'+x+'</b></button>').join("")+'</div><div class="packet-odds">'+packetTiers.map(t=>'<div class="packet-odds-item packet-'+t.id+'"><span>'+t.icon+'</span><span>'+t.name+'</span><strong>'+t.chance+'%</strong></div>').join("")+'</div><p class="packet-disclaimer">虚拟红包 · 没有现金或金钱奖励</p>');
 $$("[data-envelope]").forEach(b=>b.onclick=()=>{
  if(b.disabled)return;
  $$("[data-envelope]").forEach(e=>e.disabled=true);
  b.classList.add("packet-opening");
  const {tier,entry}=choosePacket(Math.random,state.packetSeen,state.blessing);
  const fresh=!state.packetSeen.includes(entry[0]);
  if(fresh)state.packetSeen.push(entry[0]);
  state.reds++;state.blessing=entry[0];
  if(!state.packetHistory||typeof state.packetHistory!=="object")state.packetHistory={};
  state.packetHistory[tier.id]=(state.packetHistory[tier.id]||0)+1;
  unlock();
  const reveal=()=>{
   if(!b.isConnected||!$("#overlay").classList.contains("open"))return;
   celebrate();
   content('<div class="packet-reveal packet-'+tier.id+'">'+artTag("red")+'<h2 id="modalTitle">好运红包已拆开！</h2><div class="result packet-result"><span class="packet-tier">'+tier.icon+' <span>'+tier.name+'</span> <small>'+tier.chance+'%</small></span><h3>'+entry[0]+'</h3><p class="packet-new">'+(fresh?'✦ 新祝福已收藏！':'已经收藏过的祝福')+'</p></div><div class="packet-progress"><span>祝福收集</span><strong>'+state.packetSeen.length+' / 100</strong></div><div class="packet-track"><i style="width:'+state.packetSeen.length+'%"></i></div><div class="rowbtn"><button class="secondary" id="moreRed">再拆一个</button><button class="primary" id="redFinish">收下祝福</button></div></div>');
   $("#moreRed").onclick=redLab;$("#redFinish").onclick=close;
  };
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)reveal();else setTimeout(reveal,380);
 })
}
function futureLab(){content(artTag("future")+'<h2 id="modalTitle">未来预测仪</h2><p>88 种大马好运关键词，点一下就知道！</p><button class="primary full" id="predict">✦ 摇一摇，看看 2027</button><p style="margin-top:14px">纯属娱乐，未来由自己创造。</p>');$("#predict").onclick=()=>{const token=generation;$("#predict").disabled=true;$("#predict").textContent=tr("正在接收好运信号…");$(".modal-art").classList.add("shaking");setTimeout(()=>{if(token!==generation)return;state.futures++;state.future=nextFortune();unlock();celebrate();content(artTag("future")+'<h2 id="modalTitle">你的 2027 年度关键词</h2><div class="result"><span class="rare">娱乐预测</span><h3>'+state.future[0]+'</h3><p>'+state.future[1]+'</p></div><div class="rowbtn"><button class="secondary" id="predictAgain">再预测一次</button><button class="primary" id="futureFinish">收下好运</button></div>');$("#predictAgain").onclick=futureLab;$("#futureFinish").onclick=close},1000)}}
function achievements(){content('<h2 id="modalTitle">隐藏成就</h2><p>已收集 '+state.unlocked.length+' / '+badges.length+' 个好运印章</p><div class="achievements">'+badges.map(([id,emoji,title,desc])=>{const on=state.unlocked.includes(id);return '<div class="badge '+(on?"":"locked")+'"><strong>'+(on?emoji+" "+title:"🔒 "+(id==="rare"?"神秘成就":title))+'</strong><small>'+(on||id!=="rare"?desc:"继续实验，发现惊喜")+'</small></div>'}).join("")+'</div><button class="primary full" id="achClose">继续收集</button>');$("#achClose").onclick=close}
function drawCard(){const cv=$("#shareCard"),c=cv.getContext("2d"),w=cv.width,h=cv.height,s=state.sheep;c.clearRect(0,0,w,h);c.fillStyle="#f8e9cb";c.fillRect(0,0,w,h);c.strokeStyle="#a73431";c.lineWidth=5;c.strokeRect(20,20,w-40,h-40);c.lineWidth=1.5;c.strokeRect(29,29,w-58,h-58);c.fillStyle="#a73431";c.fillRect(41,41,w-82,82);const t=(v,x,y,size,color="#71372b",bold=true)=>{c.font=(bold?"bold ":"")+size+'px "PingFang SC","Microsoft YaHei",sans-serif';c.fillStyle=color;c.textAlign="center";c.fillText(tr(v),x,y,w-90)};t("2027 新春好运研究所",w/2,93,30,"#fff0cb");t("LUCKY SHEEP · ID CARD",w/2,155,19,"#a36d36");let a=document.createElement("canvas");a.width=640;a.height=440;art(a,"sheep",s.variant);c.drawImage(a,w/2-240,171,480,330);t(s.title,w/2,502,49,"#9d302f");t(s.rare?"✦ SSR 隐藏好运":"✦ 羊年限定好运",w/2,540,23,"#9a7738");t(state.name.slice(0,15)||"好运研究员",w/2,590,34);t(s.goals.join(" · "),w/2,630,24,"#815b40");t(s.desc,w/2,675,22);if(state.future)t("年度关键词 · "+state.future[0],w/2,712,24,"#a73431");t("编号 "+s.id,w/2,754,17,"#9a7738",false);t("祝你所愿皆如愿",w/2,803,25,"#a73431")}
let cardFormat="id";
function renderShareCard(){
 const cv=$("#shareCard"),s=state.sheep;
 if(cardFormat==="story")drawStoryPoster(cv,{lang,sheep:{...s,title:tr(s.title),desc:tr(s.desc)},nickname:state.name.slice(0,15),future:state.future?tr(state.future[0]):"",goals:s.goals.map(tr),art});
 else{cv.width=660;cv.height=850;drawCard()}
}
function card(){
 if(!state.sheep){content('<h2 id="modalTitle">我的好运身份证</h2>'+artTag("sheep")+'<p>先到好运合成器领养一只小羊，再来制作专属身份证。</p><button class="primary full" id="goMix">去合成小羊</button>');$("#goMix").onclick=()=>{active="mix";mix()};return}
 content('<h2 id="modalTitle">我的好运身份证</h2><p>填上昵称，保存或分享你的羊年好运！</p><label for="nickname">昵称（选填）</label><input id="nickname" class="nameinput" maxlength="15" placeholder="好运研究员" autocomplete="off"><div class="card-formats" role="group" aria-label="选择分享格式"><button type="button" class="pill" id="formatID" aria-pressed="true">好运身份证</button><button type="button" class="pill" id="formatStory" aria-pressed="false">IG Story 海报</button></div><canvas id="shareCard" class="card-preview" width="660" height="850" aria-label="好运身份证图片"></canvas><div class="rowbtn"><button class="secondary" id="download">保存图片</button><button class="primary" id="share">分享好运</button></div><div id="storyHelp" class="story-help" hidden><p>保存海报后，到 Instagram Story 上传图片，再添加链接贴纸。</p><button type="button" class="pill" id="copyStoryLink">复制游戏链接</button></div>');
 $("#nickname").value=state.name;$("#nickname").oninput=e=>{state.name=e.target.value;save();renderShareCard()};
 function setFormat(format){cardFormat=format;const story=format==="story",cv=$("#shareCard");$("#formatID").setAttribute("aria-pressed",String(!story));$("#formatStory").setAttribute("aria-pressed",String(story));cv.classList.toggle("story-preview",story);cv.setAttribute("aria-label",tr(story?"专属好运海报":"好运身份证图片"));$("#download").textContent=tr(story?"保存海报":"保存图片");$("#share").textContent=tr(story?"分享海报":"分享好运");$("#storyHelp").hidden=!story;renderShareCard()}
 $("#formatID").onclick=()=>setFormat("id");$("#formatStory").onclick=()=>setFormat("story");setFormat(cardFormat);
 const posterName=()=>cardFormat==="story"?"lucky-lab-2027-story-"+state.sheep.id+".png":"2027-"+state.sheep.id+".png";
 function downloadCard(){const a=document.createElement("a");a.download=posterName();a.href=$("#shareCard").toDataURL("image/png");a.click();toast(cardFormat==="story"?"海报已生成":"好运卡已生成")}
 $("#download").onclick=downloadCard;
 $("#copyStoryLink").onclick=async()=>{try{await navigator.clipboard.writeText(shareURL());toast("游戏链接已复制")}catch{if(navigator.share){try{await navigator.share({url:shareURL()})}catch{}}else toast("请复制浏览器链接分享")}};
 $("#share").onclick=async()=>{const cv=$("#shareCard"),story=cardFormat==="story",message=lang==="en"?"I adopted "+tr(state.sheep.title)+"! Collect your own luck at the Lunar New Year Lucky Lab: "+shareURL():"我领养了"+state.sheep.title+"！来新春好运研究所收集你的专属好运吧："+shareURL();try{const blob=await new Promise(r=>cv.toBlob(r,"image/png"));if(!blob)throw Error("Unable to render image");const file=new File([blob],posterName(),{type:"image/png"});if(navigator.share&&navigator.canShare?.({files:[file]})){await navigator.share({title:tr(story?"专属好运海报":"我的好运身份证"),text:message,files:[file]});return}if(story){downloadCard();return}if(navigator.share){await navigator.share({title:tr("2027 新春好运研究所"),text:message});return}if(navigator.clipboard){await navigator.clipboard.writeText(message);toast("分享文字与链接已复制");return}throw Error("No share")}catch(e){if(e.name==="AbortError")return;if(story){downloadCard();return}toast("请保存图片，并复制浏览器链接分享")}}
}
const music=$("#bgMusic"),musicBtn=$("#musicBtn"),languageBtn=$("#languageBtn");
let soundOn=false;const musicMixer=createMusicMixer(music);
function controls(){languageBtn.textContent=lang==="en"?"中文":"EN";languageBtn.setAttribute("aria-label",lang==="en"?"切换为中文":"Switch to English");musicBtn.innerHTML=(soundOn?"♫":"♩")+' <span class="music-word">'+(lang==="en"?"Music":"音乐")+'</span>';musicBtn.setAttribute("aria-pressed",String(soundOn));musicBtn.setAttribute("aria-label",lang==="en"?(soundOn?"Mute background music":"Play background music"):(soundOn?"关闭背景音乐":"播放背景音乐"))}
musicBtn.onclick=async()=>{if(soundOn){music.pause();soundOn=false;controls();return}try{musicMixer.activate();await music.play();soundOn=true;controls()}catch{toast(lang==="en"?"Music could not play. Please try again.":"音乐暂时无法播放，请再试一次")}};
music.addEventListener("pause",()=>{soundOn=false;controls()});
languageBtn.onclick=()=>{lang=lang==="en"?"zh":"en";try{const url=new URL("/",location.origin);url.searchParams.set("lang",lang);history.replaceState(history.state,"",url)}catch{}localize();update();controls();if(active==="card"&&$("#shareCard"))card()};
update();controls();

// A short, optional first-run walkthrough. Pre-recorded bilingual speech is opt-in.
const tourSteps=[
 {title:"欢迎光临！",en:"Welcome to the Lucky Lab!",art:"hero",zh:"新年快乐！你来啦？走，我们去找好运！",speech:"Hey, you're here! Happy New Year! Come, let's find you some luck."},
 {title:"好运合成器",en:"Lucky Sheep Maker",art:"mix",mode:"mix",zh:"想要什么好运？选三个心愿，就能领养一只小羊啦！",speech:"What are you wishing for? Pick three wishes, and meet your very own sheep!"},
 {title:"红包实验室",en:"Red Packet Lab",art:"red",mode:"red",zh:"哇，这么多红包！随便拆一个，说不定是金红包哦。",speech:"Ooh, red packets! Pick whichever you like. You might get a golden one!"},
 {title:"未来预测仪",en:"Fortune Orb",art:"future",mode:"future",zh:"来，摇一摇！看看今年有什么好运。好玩而已啦！",speech:"Give it a shake! Let's see what luck comes your way. Just for fun, okay?"},
 {title:"戳戳好运",en:"Bubble Pop",art:"bubble",mode:"bubble",zh:"看，这些泡泡好可爱！想戳哪个就戳哪个，不用急。",speech:"Look at those cute bubbles! Pop whichever you like. No rush!"},
 {title:"把好运带回家",en:"Take your luck home",art:"sheep",mode:"card",zh:"喜欢你的小羊吗？做张好运身份证，发给朋友看看吧！",speech:"Like your little sheep? Make a Lucky ID and show your friends!"}
];
let tourIndex=0,tourVoice=false,tourTalking=false,tourAudio=null;
const speechAvailable=()=>typeof Audio==="function";
function stopTourSpeech(restoreMusic=true){
 const old=tourAudio;tourAudio=null;tourTalking=false;
 if(old){old.onplaying=old.onended=old.onerror=old.onpause=null;old.pause()}
 if(restoreMusic)musicMixer.setDucked(false);
}
function tourVoiceUI(){
 const button=$("#tourListen");if(!button)return;
 button.setAttribute("aria-pressed",String(tourVoice));
 button.textContent=lang==="en"?(tourVoice?"🔊 Voice on":"🔈 Listen"):(tourVoice?"🔊 语音已开启":"🔈 听小羊说话");
 const status=$("#tourVoiceStatus");if(status)status.textContent=tourTalking?(lang==="en"?"Sheep is speaking…":"小羊说话中…"):"";
}
function speakTour(){
 stopTourSpeech(false);
 if(!tourVoice||!speechAvailable()||active!=="tour"){musicMixer.setDucked(false);tourVoiceUI();return}
 musicMixer.setDucked(true);
 const clip=new Audio("/guide/"+(lang==="en"?"en-chat-loud":"zh-chat")+"-"+(tourIndex+1)+".mp3");
 clip.preload="auto";clip.volume=.92;clip.playbackRate=1;clip.preservesPitch=true;tourAudio=clip;
 const failed=()=>{if(tourAudio!==clip)return;tourVoice=false;stopTourSpeech();tourVoiceUI();const status=$("#tourVoiceStatus");if(status)status.textContent=lang==="en"?"Voice could not play. Tap Listen to try again.":"语音暂时无法播放，请再点一次。"};
 clip.onplaying=()=>{if(tourAudio!==clip)return;tourTalking=true;musicMixer.setDucked(true);tourVoiceUI()};
 clip.onended=()=>{if(tourAudio!==clip)return;tourAudio=null;tourTalking=false;musicMixer.setDucked(false);tourVoiceUI()};
 clip.onpause=()=>{if(tourAudio===clip&&!clip.ended){tourTalking=false;musicMixer.setDucked(false);tourVoiceUI()}};
 clip.onerror=failed;
 clip.play().catch(failed);
 tourVoiceUI()
}
function endTour(){stopTourSpeech();tourVoice=false;try{localStorage.setItem("lucky-lab-tour-v1","seen")}catch{}}
function startTour(){tourIndex=0;tourVoice=false;show("tour")}
function renderTour(){
 const step=tourSteps[tourIndex],en=lang==="en",last=tourIndex===tourSteps.length-1;
 const T=(zh,english)=>en?english:zh;
 content('<div class="tour-top"><span class="tour-narrator">🐑 '+T("小羊研究员","Sheep Guide")+'</span><button type="button" class="pill tour-language" id="tourLang">'+T("EN","中文")+'</button></div><div class="tour-steps" aria-label="'+T("新手导览进度","Guide progress")+'">'+tourSteps.map((_,i)=>'<i class="'+(i<=tourIndex?"filled":"")+'"></i>').join("")+'</div><div class="tour-art">'+artTag(step.art)+'</div><h2 id="modalTitle">'+T(step.title,step.en)+'</h2><div class="tour-bubble" role="status"><p>'+T(step.zh,step.speech)+'</p></div><div class="tour-tools"><button class="pill" id="tourListen" type="button" aria-pressed="false">🔈 '+T("听小羊说话","Listen")+'</button><span id="tourVoiceStatus" class="tour-voice-note" aria-live="polite"></span></div><div class="tour-navigation"><button id="tourBack" class="secondary" '+(tourIndex===0?"disabled":"")+'>'+T("上一页","Back")+'</button><button id="tourNext" class="primary">'+(last?T("开始玩！","Let's play!"):T("下一页","Next"))+'</button></div><div class="tour-footer"><button class="tour-text" id="tourSkip">'+T("跳过导览","Skip tour")+'</button>'+(step.mode?'<button class="tour-text" id="tourTry">'+T("试试这个 ✦","Try this ✦")+'</button>':"")+'</div>');
 // These labels are authored in the selected language; they remain readable even without audio playback.
 $("#tourLang").onclick=()=>{stopTourSpeech();languageBtn.onclick();renderTour();if(tourVoice)speakTour();$("#tourLang").focus()};
 $("#tourBack").onclick=()=>{if(tourIndex<=0)return;tourIndex--;renderTour();if(tourVoice)speakTour();$("#tourNext").focus()};
 $("#tourNext").onclick=()=>{if(last){close();return}tourIndex++;renderTour();if(tourVoice)speakTour();$("#tourNext").focus()};
 $("#tourSkip").onclick=close;
 if(step.mode)$("#tourTry").onclick=()=>{close();show(step.mode)};
 const listen=$("#tourListen");
 if(!speechAvailable()){listen.disabled=true;$("#tourVoiceStatus").textContent=T("此设备不支持语音，仍可阅读导览。","Voice is not supported here. You can still read the guide.")}
 listen.onclick=()=>{tourVoice=!tourVoice;if(tourVoice)speakTour();else{stopTourSpeech();tourVoiceUI()}};
 tourVoiceUI();if(!speechAvailable())$("#tourVoiceStatus").textContent=T("此设备不支持语音，仍可阅读导览。","Voice is not supported here. You can still read the guide.");
}
$("#tourBtn").onclick=startTour;
try{if(!localStorage.getItem("lucky-lab-tour-v1"))setTimeout(()=>{if(!active)startTour()},550)}catch{}

$("#shareGame").onclick=async()=>{
 const title=tr("2027 新春好运研究所"),url=shareURL(),text=lang==="en"?"Come collect your Lunar New Year luck!":"一起收集新春好运吧！";
 try{if(navigator.share){await navigator.share({title,text,url});return}if(navigator.clipboard){await navigator.clipboard.writeText(url);toast("游戏链接已复制");return}}catch(e){if(e.name==="AbortError")return}
 toast("请复制浏览器链接分享")
};

}
