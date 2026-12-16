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
