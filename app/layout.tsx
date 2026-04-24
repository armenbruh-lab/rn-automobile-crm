export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, fontFamily: "Arial" }}>

        {/* NAVBAR GLOBAL */}
        <nav style={styles.nav}>
          <a href="/" style={styles.link}>🚗 Leads</a>
          <a href="/appointments" style={styles.link}>📅 RDV</a>
        </nav>

        {/* PAGES */}
        {children}

      </body>
    </html>
  )
}

const styles = {
  nav: {
    display: "flex",
    gap: 20,
    padding: 15,
    background: "#0f172a",
    borderBottom: "1px solid #1e293b",
    justifyContent: "center"
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold"
  }
}