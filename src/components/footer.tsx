export default function Footer({isMobile}: {isMobile?: boolean}) {
  return (
    <footer style={{
      background: "#141414",   padding: isMobile ? "1.75rem 1.5rem" : "2rem 3rem",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      flexWrap: "wrap", gap: "1rem", marginBottom:isMobile ? "3.8rem" : "0rem",
    }}>
      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: isMobile ? "2.5rem" : "1.1rem", color: "rgba(248,246,242,0.4)", letterSpacing: "0.02em" }}>
        Remya<span style={{ color: "#B8965A" }}>.</span>
      </span>
      <div style={{ display: "flex", gap: "1.5rem" }}>
        {[
              { label: "LinkedIn", value: "www.linkedin.com/in/remya-g-nair-24a456163" },
              { label: "GitHub", value: "github.com/remyagnair" },
            ].map(link => (
          <a key={link?.label} href={`https://${link.value}`} style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: isMobile ? "1.75rem" : "0.65rem",
            color: "rgba(248,246,242,0.35)", textDecoration: "none",
            letterSpacing: "0.08em", textTransform: "uppercase",
            transition: "color 0.2s",
          }}
            onMouseEnter={e => (e.currentTarget.style.color = "#B8965A")}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(248,246,242,0.35)")}
          >{link?.label}</a>
        ))}
      </div>
      {isMobile ? (
        <div style={{ width: "100%", fontFamily: "'DM Mono', monospace", fontSize: isMobile ? "1.65rem" : "0.7rem", color: "rgba(248,246,242,0.2)", letterSpacing: "0.06em", textAlign: "center" }}>
          © 2026 · Designed & Built with care
        </div>
      ):
      <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", color: "rgba(248,246,242,0.25)", letterSpacing: "0.08em" }}>
        © 2026 ·
        Designed & Built with care
      </span>}
      
    </footer>
  );
}