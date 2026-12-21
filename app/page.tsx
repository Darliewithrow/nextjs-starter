import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Darlie Withrow",
  description: "Learning affiliate marketing with free AI tools",
  openGraph: { title: "Darlie Withrow", description: "Learning affiliate marketing with free AI tools", url: "https://www.darlie.space", siteName: "darlie.space", images: [{ url: "https://www.darlie.space/og.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: "Darlie Withrow", description: "Learning affiliate marketing with free AI tools", images: ["https://www.darlie.space/og.png"] },
};
export default function Home() {
  const btn: React.CSSProperties = { display: "block", padding: "1rem 1.25rem", margin: "0 0 .8rem", borderRadius: 16, background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)", color: "#fff", textDecoration: "none", fontWeight: 600, fontSize: "1.02rem" };
  const small: React.CSSProperties = { display: "block", marginTop: ".3rem", fontWeight: 400, color: "#aebdd2", fontSize: ".86rem", lineHeight: 1.45 };
  return (
    <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 1.25rem", fontFamily: "system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif", background: "radial-gradient(900px 600px at 50% -10%,#1d3a5f 0%,#0b1220 55%)", color: "#f3f6fb" }}>
      <div style={{ width: "100%", maxWidth: 430, textAlign: "center" }}>
        <div style={{ width: 92, height: 92, margin: "0 auto 1.1rem", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", fontWeight: 700, background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", boxShadow: "0 12px 32px rgba(59,130,246,.35)" }}>DW</div>
        <h1 style={{ margin: "0 0 .4rem", fontSize: "2.1rem", letterSpacing: "-.02em" }}>Darlie Withrow</h1>
        <p style={{ margin: "0 0 2rem", color: "#aebdd2", fontSize: "1.05rem", lineHeight: 1.5 }}>Learning affiliate marketing with free AI tools</p>
        <a style={btn} href="https://affsense.io/f/affiliate-kickstart/Hk-QBLaB4jyr?src=website">Affsense Profits Club — free to join<small style={small}>Ad — this is my affiliate link, so I may earn a commission if you join through it.</small></a>
        <a style={btn} href="https://www.instagram.com/withrowdarlie/">Instagram — @withrowdarlie</a>
        <a style={btn} href="https://github.com/Darliewithrow">GitHub — Darliewithrow</a>
        <p style={{ margin: "1.4rem 0 0", color: "#7e8ea6", fontSize: ".85rem" }}>darlie.space</p>
      </div>
    </main>
  );
}
