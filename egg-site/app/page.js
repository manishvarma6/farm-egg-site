import { getPublicView } from "../lib/sheets";

// Re-read the sheet at most once every 60 seconds
export const revalidate = 60;

const colors = {
  "In stock": "#2e7d32",
  "Low stock": "#ef6c00",
  "Out of stock": "#c62828",
};

export default async function Home() {
  let d = null;
  try {
    d = await getPublicView();
  } catch (e) {
    console.error("Sheet read failed:", e.message);
  }

  const wa = process.env.WHATSAPP_NUMBER || ""; // e.g. 919800000000 (country code, no + or spaces)
  const msg = encodeURIComponent("Hello, I want to order eggs.");
  const waLink = `https://wa.me/${wa}?text=${msg}`;

  const wrap = {
    fontFamily: "Arial, sans-serif",
    maxWidth: 480,
    margin: "0 auto",
    padding: "24px 16px",
    textAlign: "center",
  };
  const card = {
    border: "1px solid #ddd",
    borderRadius: 12,
    padding: 20,
    margin: "16px 0",
  };

  return (
    <main style={wrap}>
      <h1 style={{ marginBottom: 4 }}>{d?.farm_name || "Egg Farm"}</h1>
      <p style={{ color: "#666", marginTop: 0 }}>Fresh farm eggs</p>

      {d ? (
        <>
          <div style={card}>
            <div style={{ fontSize: 14, color: "#666" }}>Approx. eggs available</div>
            <div style={{ fontSize: 48, fontWeight: "bold" }}>{d.eggs_available}</div>
            <div style={{ color: "#666" }}>about {d.trays_available} trays</div>
            <div
              style={{
                marginTop: 10,
                fontWeight: "bold",
                color: colors[d.stock_status] || "#333",
              }}
            >
              {d.stock_status}
            </div>
          </div>

          <div style={card}>
            <div>Rate per egg: <b>Rs {d.rate_per_egg}</b></div>
            <div>Rate per tray: <b>Rs {d.rate_per_tray}</b></div>
          </div>

          <p style={{ fontSize: 12, color: "#888" }}>
            Last entry: {d.last_updated}. Stock is approximate, we confirm on WhatsApp.
          </p>
        </>
      ) : (
        <div style={card}>Stock information is temporarily unavailable. Please contact us on WhatsApp.</div>
      )}

      {wa && (
        <a
          href={waLink}
          style={{
            display: "inline-block",
            background: "#25D366",
            color: "#fff",
            padding: "14px 28px",
            borderRadius: 8,
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Order on WhatsApp
        </a>
      )}
    </main>
  );
}
