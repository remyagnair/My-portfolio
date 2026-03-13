
import RevealSection  from "./reavealSection";

export default  function Contact({isMobile}: {isMobile?: boolean}) {
  return (
    <section id="contact" style={{ padding: "6rem 3rem", background: "#1C1C1E" }}>
      <div style={{ maxWidth: isMobile ? "none" : 800, margin: "0 auto" }}>
        <RevealSection>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "0.75rem",
            fontFamily: "'DM Mono', monospace", fontSize: isMobile ? "1.5rem" : "0.65rem",
            letterSpacing: "0.15em", color: "#B8965A", textTransform: "uppercase", marginBottom: "0.75rem",
          }}>
            <span style={{ display: "block", width: 24, height: 1, background: "#B8965A" }} />
            Get In Touch
          </div>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: isMobile ? "clamp(2rem, 9vw, 3rem)" :"clamp(2rem, 3.5vw, 3rem)", fontWeight: 300,
            color: "#F8F6F2", lineHeight: 1.1, marginBottom: "0.75rem",
          }}>
            Let's <em style={{ fontStyle: "italic", color: "#B8965A" }}>Work</em> Together
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: isMobile ? "1.88rem" :"0.95rem", color: "rgba(248,246,242,0.55)",
             marginBottom: "2.5rem", lineHeight: 1.8 }}>
            Open to senior frontend engineering roles, contract projects, and consulting. Based in Kochi, India — available for remote and on-site opportunities globally.
          </p>

          {/* Contact info row */}
          <div style={{ display: "flex", 
            gap: isMobile ? "12px":"2rem", flexWrap: "wrap", marginBottom: isMobile ? "0rem" : "2.5rem", justifyContent:"center", flexDirection:isMobile?"column":"row", alignItems:isMobile?"center":"flex-start"}}>
            {[
              { label: "Email", value: "remyaunnig@gmail.com" },
              { label: "Phone", value: "+91-8943060512" },
              { label: "LinkedIn", value: "www.linkedin.com/in/remya-g-nair-24a456163" },
              { label: "GitHub", value: "github.com/remyagnair" },
            ].map(c => (
              <div key={c.label}  style={{ marginBottom: isMobile ? "0.85rem" : 0, display: isMobile ? "flex" : "block", gap: "1rem", alignItems: "baseline" }}>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: isMobile ? "1.2rem" : "0.65rem",
                   letterSpacing: "0.12em", color: "#B8965A", textTransform: "uppercase", marginBottom: "0.2rem" }}>{c.label}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: isMobile?"1.85rem":"0.85rem", color: "rgba(248,246,242,0.75)" }}>
                    {`${c.value}.`.includes("linkedin.com") || `${c.value}.`.includes("github.com") ? <a href={`https://${c.value}`} target="_blank" rel="noopener noreferrer" style={{ color: "rgba(248,246,242,0.75)", textDecoration: "underline" }}>{c.label}</a> : c.value}
                    </div>
              </div>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}