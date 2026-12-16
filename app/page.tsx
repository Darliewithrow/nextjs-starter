export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        textAlign: "center",
        fontFamily:
          "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", margin: "0 0 1rem" }}>
        Darlie Withrow
      </h1>
      <p style={{ fontSize: "1.125rem", margin: 0, color: "#555" }}>
        This is my new site, built with Next.js on Vercel.
      </p>
    </main>
  );
}
