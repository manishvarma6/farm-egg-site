import { getPublicView } from "../lib/sheets";

// Re-read the sheet at most once every 60 seconds
export const revalidate = 60;

const css = `
*{box-sizing:border-box}
body{margin:0;background:#fff6e5;color:#111;font-family:Poppins,Arial,sans-serif}
.hd{font-family:'Bowlby One',Impact,sans-serif;text-transform:uppercase;line-height:1.05}
.hero{position:relative;overflow:hidden;max-width:1100px;margin:0 auto;padding:20px 20px 56px}
.top{display:flex;justify-content:center;padding:8px 0 22px}
.logo{display:flex;align-items:center;gap:10px;font-size:24px}
.logo b{width:24px;height:30px;background:#f5b820;border:3px solid #111;border-radius:50% 50% 50% 50%/60% 60% 40% 40%}
h1{font-size:clamp(36px,9vw,88px);text-align:center;margin:0 0 10px}
.c{display:inline-flex;align-items:center;justify-content:center;width:1.05em;height:1.05em;border-radius:50%;color:#fff;font-style:normal;font-size:.9em;transform:rotate(-6deg)}
.or{background:#e8742a}.tl{background:#2bb8a0}
.hi{text-align:center;color:#555;margin:0 0 28px}
.grid{display:grid;gap:28px;align-items:center}
@media(min-width:800px){.grid{grid-template-columns:1fr 1fr}}
.pouch{background:#fff;border:3px solid #111;border-radius:18px;overflow:hidden;transform:rotate(-2deg);box-shadow:8px 8px 0 #111;max-width:380px;width:100%;margin:0 auto}
.band{background:#f5b820;padding:10px 16px;font-weight:600;display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #111}
.pb{padding:22px 16px;text-align:center}
.num{font-family:'Bowlby One',Impact,sans-serif;font-size:clamp(56px,16vw,88px);line-height:1}
.tag{display:inline-block;color:#fff;font-weight:600;font-size:13px;padding:4px 12px;border-radius:999px}
.in{background:#2e7d32}.low{background:#ef6c00}.out{background:#c62828}
.side{text-align:center}
.side p{margin:0 0 18px;color:#333}
.btns{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.btn{padding:14px 26px;border-radius:999px;border:2px solid #111;font-weight:600;text-decoration:none;color:#111}
.btn.k{background:#111;color:#fff}
.star{position:absolute;color:#f5b820;font-size:30px}
.strip{background:#111;color:#fff;display:flex;flex-wrap:wrap;justify-content:space-around;gap:12px 24px;padding:18px 20px;font-size:14px}
.rates{background:#e8742a;padding:48px 20px 56px}
.rates h2{max-width:1100px;margin:0 auto;color:#fff;font-size:clamp(28px,6vw,48px)}
.cards{display:grid;gap:16px;max-width:1100px;margin:24px auto 0}
@media(min-width:700px){.cards{grid-template-columns:repeat(3,1fr)}}
.card{border:3px solid #111;border-radius:20px;padding:24px;text-align:center}
.k1{background:#fff6e5}.k2{background:#f5b820}.k3{background:#2bb8a0}
.card small{display:block;font-weight:600;margin-bottom:6px}
.v{font-family:'Bowlby One',Impact,sans-serif;font-size:40px}
.foot{padding:28px 20px 96px;text-align:center;font-size:13px;color:#666}
.fab{position:fixed;right:16px;bottom:16px;background:#25D366;color:#fff;font-weight:600;padding:14px 20px;border-radius:999px;text-decoration:none;box-shadow:0 4px 12px rgba(0,0,0,.25)}
`;

export default async function Home() {
  let d = null;
  try {
    d = await getPublicView();
  } catch (e) {
    console.error("Sheet read failed:", e.message);
  }

  const wa = process.env.WHATSAPP_NUMBER || ""; // country code + number, e.g. 919800000000
  const waLink = `https://wa.me/${wa}?text=${encodeURIComponent("Hello, I want to order eggs.")}`;
  const sc = d?.stock_status === "Out of stock" ? "out" : d?.stock_status === "Low stock" ? "low" : "in";
  const name = d?.farm_name || "Egg Farm";

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <section className="hero">
        <span className="star" style={{ top: 90, left: 18 }}>★</span>
        <span className="star" style={{ top: 200, right: 24, fontSize: 22 }}>★</span>
        <span className="star" style={{ bottom: 30, left: "45%", fontSize: 20 }}>★</span>

        <div className="top">
          <div className="logo hd"><b />{name}</div>
        </div>

        <h1 className="hd">
          F<i className="c or">A</i>RM-FRESH EGGS<br />FOR HAPPIER M<i className="c tl">O</i>RNINGS.
        </h1>
        <p className="hi">ताज़े अंडे, सीधे फार्म से</p>

        <div className="grid">
          <div className="pouch">
            <div className="band">
              <span>Today&apos;s stock</span>
              {d && <span className={`tag ${sc}`}>{d.stock_status}</span>}
            </div>
            <div className="pb">
              {d ? (
                <>
                  <div style={{ fontSize: 13, color: "#666" }}>Approx. eggs available</div>
                  <div className="num">{d.eggs_available}</div>
                  <div style={{ color: "#666" }}>about {d.trays_available} trays</div>
                </>
              ) : (
                <p>Stock info is temporarily unavailable. Please ask us on WhatsApp.</p>
              )}
            </div>
          </div>

          <div className="side">
            <p>
              <b>Fresh from our hens, every day.</b> Check what is in stock right now, then order
              straight on WhatsApp. We confirm your order before delivery.
            </p>
            <div className="btns">
              {wa && <a className="btn k" href={waLink}>Order on WhatsApp</a>}
              <a className="btn" href="#rates">See today&apos;s rate</a>
            </div>
          </div>
        </div>
      </section>

      <div className="strip">
        <span>🥚 Fresh daily</span>
        <span>🌾 Straight from the farm</span>
        <span>📊 Live stock count</span>
        <span>💬 Order on WhatsApp</span>
      </div>

      <section className="rates" id="rates">
        <h2 className="hd">Today&apos;s rates</h2>
        {d && (
          <div className="cards">
            <div className="card k1"><small>Per egg</small><div className="v">Rs {d.rate_per_egg}</div></div>
            <div className="card k2"><small>Per tray</small><div className="v">Rs {d.rate_per_tray}</div></div>
            <div className="card k3"><small>Eggs available</small><div className="v">{d.eggs_available}</div></div>
          </div>
        )}
      </section>

      <footer className="foot">
        {d && <div>Last entry: {d.last_updated}. </div>}
        Stock is approximate and may change during the day. We confirm on WhatsApp.
      </footer>

      {wa && <a className="fab" href={waLink}>💬 Order</a>}
    </>
  );
}

// import { getPublicView } from "../lib/sheets";

// // Re-read the sheet at most once every 60 seconds
// export const revalidate = 60;

// const css = `
// *{box-sizing:border-box}
// body{margin:0;background:#fff6e5;color:#111;font-family:Poppins,Arial,sans-serif;overflow-x:hidden}
// .hd{font-family:'Bowlby One',Impact,sans-serif;text-transform:uppercase;line-height:1.05}
// .hero{position:relative;overflow:hidden;padding:20px 20px 110px;background:linear-gradient(#cdeffd,#fff6e5 70%)}
// .in2{position:relative;z-index:2;max-width:760px;margin:0 auto;text-align:center}
// .logo{display:inline-flex;align-items:center;gap:10px;font-size:24px;margin:8px 0 18px}
// .logo b{width:24px;height:30px;background:#f5b820;border:3px solid #111;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;animation:wob 2.5s ease-in-out infinite}
// h1{font-size:clamp(34px,8vw,72px);margin:0 0 8px;animation:up .8s both}
// .c{display:inline-flex;align-items:center;justify-content:center;width:1.05em;height:1.05em;border-radius:50%;color:#fff;font-style:normal;font-size:.9em;animation:wob 2s ease-in-out infinite}
// .or{background:#e8742a}.tl{background:#2bb8a0;animation-delay:.6s}
// .hi{color:#444;margin:0 0 26px;animation:up .8s .2s both}
// .scene{max-width:560px;margin:0 auto;animation:up .8s .4s both}
// .hens{display:flex;justify-content:space-between;align-items:flex-end;padding:0 4%}
// .hn{width:31%;animation:bob 2.4s ease-in-out infinite}
// .hn:nth-child(2){animation-delay:.5s}.hn:nth-child(3){animation-delay:1s}
// .hn svg{display:block;width:100%;height:auto}
// .eye{transform-box:fill-box;transform-origin:center;animation:blink 4s infinite}
// .wl{transform-box:fill-box;transform-origin:top center;animation:flap 1.6s ease-in-out infinite}
// .wr{transform-box:fill-box;transform-origin:top center;animation:flap 1.6s ease-in-out infinite reverse}
// .board{position:relative;z-index:3;margin-top:-62px;padding:18px 14px;border:4px solid #7a4a1d;border-radius:14px;background:repeating-linear-gradient(0deg,#f8c987 0 14px,#f1b86f 14px 16px);box-shadow:0 8px 0 #7a4a1d;animation:sway 4s ease-in-out infinite;transform-origin:top center}
// .bl{font-weight:600;font-size:13px;color:#5a3510;letter-spacing:1px}
// .bn{font-family:'Bowlby One',Impact,sans-serif;font-size:clamp(54px,15vw,92px);line-height:1.05;color:#3b1f06;animation:pulse 2s ease-in-out infinite}
// .bs{color:#5a3510;font-size:14px}
// .tag{display:inline-block;color:#fff;font-weight:600;font-size:12px;padding:3px 10px;border-radius:999px;margin-left:6px}
// .in{background:#2e7d32}.low{background:#ef6c00}.out{background:#c62828}
// .cp{margin:26px auto 18px;max-width:520px;color:#333}
// .btns{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
// .btn{padding:14px 26px;border-radius:999px;border:2px solid #111;font-weight:600;text-decoration:none;color:#111;transition:transform .2s}
// .btn:hover{transform:translateY(-3px) rotate(-2deg)}
// .btn.k{background:#111;color:#fff;animation:pulse 2.4s ease-in-out infinite}
// .sun{position:absolute;top:22px;right:22px;width:64px;height:64px;border-radius:50%;background:#f5b820;border:3px solid #111;animation:glow 3s ease-in-out infinite}
// .cloud{position:absolute;width:96px;height:30px;background:#fff;border:3px solid #111;border-radius:30px;animation:drift 38s linear infinite}
// .egg{position:absolute;top:-40px;width:20px;height:26px;background:#fff;border:2px solid #111;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;animation:fall 10s linear infinite}
// .ground{position:absolute;left:0;right:0;bottom:0;height:62px;background:#7cc36b;border-top:3px solid #111;z-index:1}
// .wk{position:absolute;left:0;width:78px;z-index:1;animation:walkR 22s linear infinite}
// .wk.l{animation-name:walkL}
// .wk svg{display:block;width:100%;animation:hop .45s ease-in-out infinite}
// .wk.l svg{transform:scaleX(-1)}
// .leg{transform-box:fill-box;transform-origin:top center;animation:step .45s ease-in-out infinite alternate}
// .leg+.leg{animation-direction:alternate-reverse}
// .strip{background:#111;color:#fff;overflow:hidden;white-space:nowrap;padding:16px 0;font-size:14px}
// .strip div{display:inline-block;animation:mq 22s linear infinite}
// .strip span{margin:0 26px}
// .rates{background:#e8742a;padding:48px 20px 56px}
// .rates h2{max-width:1100px;margin:0 auto;color:#fff;font-size:clamp(28px,6vw,48px)}
// .cards{display:grid;gap:16px;max-width:1100px;margin:24px auto 0}
// @media(min-width:700px){.cards{grid-template-columns:repeat(3,1fr)}}
// .card{border:3px solid #111;border-radius:20px;padding:24px;text-align:center;animation:bob 3s ease-in-out infinite;transition:transform .2s}
// .card:hover{transform:rotate(-2deg) scale(1.03)}
// .card:nth-child(2){animation-delay:.6s}.card:nth-child(3){animation-delay:1.2s}
// .k1{background:#fff6e5}.k2{background:#f5b820}.k3{background:#2bb8a0}
// .card small{display:block;font-weight:600;margin-bottom:6px}
// .v{font-family:'Bowlby One',Impact,sans-serif;font-size:40px}
// .foot{padding:28px 20px 96px;text-align:center;font-size:13px;color:#666}
// .fab{position:fixed;right:16px;bottom:16px;z-index:9;background:#25D366;color:#fff;font-weight:600;padding:14px 20px;border-radius:999px;text-decoration:none;box-shadow:0 4px 12px rgba(0,0,0,.25);animation:pulse 2s ease-in-out infinite}
// @keyframes up{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
// @keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
// @keyframes wob{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
// @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
// @keyframes sway{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(1deg)}}
// @keyframes blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
// @keyframes flap{0%,100%{transform:rotate(0)}50%{transform:rotate(14deg)}}
// @keyframes glow{0%,100%{box-shadow:0 0 0 6px rgba(245,184,32,.35)}50%{box-shadow:0 0 0 16px rgba(245,184,32,.15)}}
// @keyframes drift{from{transform:translateX(-160px)}to{transform:translateX(110vw)}}
// @keyframes fall{0%{transform:translateY(0) rotate(0);opacity:0}10%{opacity:1}90%{opacity:1}100%{transform:translateY(105vh) rotate(300deg);opacity:0}}
// @keyframes walkR{from{transform:translateX(-120px)}to{transform:translateX(100vw)}}
// @keyframes walkL{from{transform:translateX(100vw)}to{transform:translateX(-120px)}}
// @keyframes hop{0%,100%{translate:0 0}50%{translate:0 -4px}}
// @keyframes step{from{transform:rotate(-25deg)}to{transform:rotate(25deg)}}
// @keyframes mq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
// @media(prefers-reduced-motion:reduce){*{animation:none!important}}
// `;

// function Hen({ body, wing }) {
//   const s = { stroke: "#111", strokeWidth: 3 };
//   return (
//     <svg viewBox="0 0 100 110" aria-hidden="true">
//       <ellipse cx="50" cy="82" rx="38" ry="30" fill={body} {...s} />
//       <ellipse className="wl" cx="14" cy="84" rx="10" ry="20" fill={wing} {...s} />
//       <ellipse className="wr" cx="86" cy="84" rx="10" ry="20" fill={wing} {...s} />
//       <circle cx="40" cy="19" r="7" fill="#e53935" {...s} />
//       <circle cx="50" cy="14" r="8" fill="#e53935" {...s} />
//       <circle cx="60" cy="19" r="7" fill="#e53935" {...s} />
//       <circle cx="50" cy="40" r="23" fill={body} {...s} />
//       <g className="eye"><circle cx="41" cy="38" r="6" fill="#fff" {...s} /><circle cx="42" cy="39" r="2.5" fill="#111" /></g>
//       <g className="eye"><circle cx="59" cy="38" r="6" fill="#fff" {...s} /><circle cx="58" cy="39" r="2.5" fill="#111" /></g>
//       <ellipse cx="50" cy="62" rx="5" ry="7" fill="#e53935" {...s} />
//       <path d="M43 46 L57 46 L50 57 Z" fill="#f5a623" {...s} strokeLinejoin="round" />
//     </svg>
//   );
// }

// function Walker({ body, wing, top, left, delay, dur }) {
//   const s = { stroke: "#111", strokeWidth: 3 };
//   return (
//     <div className={`wk${left ? " l" : ""}`} style={{ bottom: top, animationDelay: delay, animationDuration: dur }}>
//       <svg viewBox="0 0 100 82" aria-hidden="true">
//         <line className="leg" x1="42" y1="62" x2="42" y2="78" stroke="#f5a623" strokeWidth="4" strokeLinecap="round" />
//         <line className="leg" x1="54" y1="62" x2="54" y2="78" stroke="#f5a623" strokeWidth="4" strokeLinecap="round" />
//         <ellipse cx="14" cy="32" rx="11" ry="18" transform="rotate(-20 14 32)" fill={wing} {...s} />
//         <ellipse cx="46" cy="44" rx="30" ry="22" fill={body} {...s} />
//         <ellipse cx="72" cy="36" rx="10" ry="14" fill={body} stroke="none" />
//         <ellipse cx="44" cy="46" rx="16" ry="10" fill={wing} {...s} />
//         <circle cx="74" cy="12" r="5" fill="#e53935" {...s} />
//         <circle cx="82" cy="11" r="5" fill="#e53935" {...s} />
//         <circle cx="78" cy="26" r="13" fill={body} {...s} />
//         <path d="M89 24 L100 28 L89 31 Z" fill="#f5a623" {...s} strokeLinejoin="round" />
//         <circle cx="82" cy="24" r="2.5" fill="#111" />
//       </svg>
//     </div>
//   );
// }

// export default async function Home() {
//   let d = null;
//   try {
//     d = await getPublicView();
//   } catch (e) {
//     console.error("Sheet read failed:", e.message);
//   }

//   const wa = process.env.WHATSAPP_NUMBER || ""; // country code + number, e.g. 919800000000
//   const waLink = `https://wa.me/${wa}?text=${encodeURIComponent("Hello, I want to order eggs.")}`;
//   const sc = d?.stock_status === "Out of stock" ? "out" : d?.stock_status === "Low stock" ? "low" : "in";
//   const name = d?.farm_name || "Egg Farm";
//   const items = ["🥚 Fresh daily", "🌾 Straight from the farm", "📊 Live stock count", "💬 Order on WhatsApp"];

//   return (
//     <>
//       <style dangerouslySetInnerHTML={{ __html: css }} />
//       <section className="hero">
//         <div className="sun" />
//         <div className="cloud" style={{ top: 70, animationDelay: "-8s" }} />
//         <div className="cloud" style={{ top: 140, animationDelay: "-22s", width: 70 }} />
//         {[8, 30, 55, 80].map((l, i) => (
//           <span key={l} className="egg" style={{ left: `${l}%`, animationDelay: `${i * 2.5}s` }} />
//         ))}

//         <div className="in2">
//           <div className="logo hd"><b />{name}</div>
//           <h1 className="hd">
//             F<i className="c or">A</i>RM-FRESH EGGS<br />FOR HAPPIER M<i className="c tl">O</i>RNINGS.
//           </h1>
//           <p className="hi">ताज़े अंडे, सीधे फार्म से</p>

//           <div className="scene">
//             <div className="hens">
//               <div className="hn"><Hen body="#3a3a3a" wing="#1b1b1b" /></div>
//               <div className="hn"><Hen body="#ffffff" wing="#e6e6e6" /></div>
//               <div className="hn"><Hen body="#b86b2e" wing="#8a4a1c" /></div>
//             </div>
//             <div className="board">
//               {d ? (
//                 <>
//                   <div className="bl">EGGS AVAILABLE TODAY</div>
//                   <div className="bn">{d.eggs_available}</div>
//                   <div className="bs">about {d.trays_available} trays <span className={`tag ${sc}`}>{d.stock_status}</span></div>
//                 </>
//               ) : (
//                 <div className="bs" style={{ padding: "24px 0" }}>Stock info is temporarily unavailable. Please ask us on WhatsApp.</div>
//               )}
//             </div>
//           </div>

//           <p className="cp"><b>Fresh from our hens, every day.</b> Check what is in stock right now, then order on WhatsApp. We confirm before delivery.</p>
//           <div className="btns">
//             {wa && <a className="btn k" href={waLink}>Order on WhatsApp</a>}
//             <a className="btn" href="#rates">See today&apos;s rate</a>
//           </div>
//         </div>

//         <div className="ground" />
//         <Walker body="#fff" wing="#e6e6e6" top="22px" delay="0s" dur="24s" />
//         <Walker body="#b86b2e" wing="#8a4a1c" top="6px" delay="-9s" dur="30s" left />
//         <Walker body="#3a3a3a" wing="#1b1b1b" top="14px" delay="-15s" dur="20s" />
//       </section>

//       <div className="strip">
//         <div>{[...items, ...items, ...items, ...items].map((t, i) => <span key={i}>{t}</span>)}</div>
//       </div>

//       <section className="rates" id="rates">
//         <h2 className="hd">Today&apos;s rates</h2>
//         {d && (
//           <div className="cards">
//             <div className="card k1"><small>Per egg</small><div className="v">Rs {d.rate_per_egg}</div></div>
//             <div className="card k2"><small>Per tray</small><div className="v">Rs {d.rate_per_tray}</div></div>
//             <div className="card k3"><small>Eggs available</small><div className="v">{d.eggs_available}</div></div>
//           </div>
//         )}
//       </section>

//       <footer className="foot">
//         {d && <div>Last entry: {d.last_updated}. </div>}
//         Stock is approximate and may change during the day. We confirm on WhatsApp.
//       </footer>

//       {wa && <a className="fab" href={waLink}>💬 Order</a>}
//     </>
//   );
// }
