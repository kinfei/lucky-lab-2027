import GameClient from "./game/GameClient";
import { shareMetadata } from "./share-metadata";

export async function generateMetadata({searchParams}) {
  if (process.env.VERCEL !== "1") return shareMetadata("/");
  const params = await searchParams;
  const en = params?.lang === "en";
  return shareMetadata(en ? "/?lang=en" : "/", en ? "en" : "zh");
}

export default function Home(){
 return (<>
<main className="wrap">
<header className="top"><div className="brand"><div className="logo">福</div><div className="brand-copy"><span>好运研究所</span><small>LUCKY LAB · 2027</small></div></div><div className="topright"><button className="pill control-btn" id="musicBtn" aria-label="播放背景音乐" aria-pressed="false">♫ <span className="music-word">音乐</span></button><button className="pill control-btn" id="languageBtn" aria-label="Switch language">EN</button><button className="pill" id="collectionBtn">✦ 成就 <span id="count">0/8</span></button></div></header>
<section className="hero">
<div className="hero-copy"><div className="kicker">2027 · 丁未羊年</div><h1>羊年到，<br /><em>好运抱抱！</em></h1><p>今天的快乐，由这只小羊负责。<br />点一下，领走你的新年好运！</p><div className="hero-actions"><button className="primary" id="start">✦ 一键领好运</button><div className="hero-secondary"><button className="hero-link" id="customMix">自己挑心愿</button><button className="hero-link tour-link" id="tourBtn">🐑 新手导览</button></div></div></div>
<button className="hero-art" id="petSheep" aria-label="摸摸小羊"><span className="art-star star-a">✦</span><span className="art-star star-b">✧</span><span className="art-star star-c">✦</span><canvas id="heroCanvas" width="720" height="510" aria-label="戴着红围巾的手绘好运小羊在新春实验室"></canvas><div className="pet-speech" id="petSpeech">摸摸我，有好运！</div><span className="pet-hint" id="petHint">♡ 摸一摸</span></button>
<div className="hero-cloud cloud-left"></div><div className="hero-cloud cloud-right"></div></section>
<div className="wish-strip"><span>✦</span><span id="greetingLine">新年快乐 · 好运满满 · 羊羊得意</span><span>✦</span></div>
<section id="stations"><div className="section-title"><h2>好运游乐园</h2><span className="progress" id="progress">已完成 0 / 4</span></div><div className="station-grid"><button className="station" data-open="mix"><span className="done" id="done-mix">待实验</span><div className="illustration"><canvas data-art="mix" width="320" height="200" aria-hidden="true"></canvas></div><div className="station-copy"><strong>好运合成器</strong><p>挑选三个心愿，召唤专属小羊。</p><span className="go"><span className="go-label">开始合成</span><span className="go-spark" aria-hidden="true">✦</span></span></div></button><button className="station" data-open="red"><span className="done" id="done-red">待实验</span><div className="illustration"><canvas data-art="red" width="320" height="200" aria-hidden="true"></canvas></div><div className="station-copy"><strong>红包实验室</strong><p>100 种大马搞笑祝福，还有隐藏金红包！</p><span className="go"><span className="go-label">拆个红包</span><span className="go-spark" aria-hidden="true">✦</span></span></div></button><button className="station" data-open="future"><span className="done" id="done-future">待实验</span><div className="illustration"><canvas data-art="future" width="320" height="200" aria-hidden="true"></canvas></div><div className="station-copy"><strong>未来预测仪</strong><p>摇一摇好运球，解锁年度关键词。</p><span className="go"><span className="go-label">探索未来</span><span className="go-spark" aria-hidden="true">✦</span></span></div></button><button className="station bubble-station" data-open="bubble"><span className="done" id="done-bubble">待实验</span><div className="illustration bubble-illustration"><canvas data-art="bubble" width="320" height="200" aria-hidden="true"></canvas></div><div className="station-copy"><strong>戳戳好运</strong><p>点破软萌泡泡，收集六份祝福。</p><span className="go"><span className="go-label">戳个泡泡</span><span className="go-spark" aria-hidden="true">✦</span></span></div></button></div></section>
<div className="bottom"><div className="small-panel"><div className="symbol">🪪</div><div><strong>我的好运身份证</strong><span id="idStatus">合成小羊后即可生成</span></div><button className="pill" data-open="card">查看</button></div><div className="small-panel"><div className="symbol">🏆</div><div><strong>隐藏成就</strong><span id="achievementStatus">每次实验都可能有惊喜</span></div><button className="pill" data-open="achievements">收集</button></div></div>
<div className="footer-share"><button className="pill" id="shareGame">↗ 分享给朋友</button></div><footer className="footer">新春限定 · 祝你所愿皆如愿　✺　纯娱乐，不代表真实运势</footer></main>
<div className="overlay" id="overlay" aria-hidden="true"><section className="dialog" role="dialog" aria-modal="true" aria-labelledby="modalTitle" id="dialog"><button className="close" aria-label="关闭" id="close">×</button><div id="modalBody"></div></section></div>
<audio id="bgMusic" src="/new-year.mp3" preload="none" loop={true}></audio>
<GameClient />
</>);
}
