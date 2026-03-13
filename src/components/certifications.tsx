import { CERTIFICATIONS } from "../data";
import RevealSection  from "./reavealSection";
import SectionLabel from "./sectionLabel";
import SectionTitle from "./sectionTitle";  

export default function Certifications({isMobile}: {isMobile?: boolean}) {
  return (
    <section id="certifications" style={{ padding: "6rem 3rem",
     background: "linear-gradient(135deg, #F0EAE0 0%, #F8F6F2 100%)" }}>
      <div style={{ maxWidth: isMobile ? "none" : 1200, margin: "0 auto" }}>
        <RevealSection>
          <SectionLabel text="Credentials" isMobile={isMobile}/>
          <SectionTitle isMobile={isMobile}>Certifi<em style={{ fontStyle: "italic", color: "#B8965A" }}>cations</em></SectionTitle>
        </RevealSection>
        <div style={{ display: "grid", 
           gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(340px, 1fr))", gap: "1.5rem" }}>
          {CERTIFICATIONS.map((cert, i) => (
            <RevealSection key={cert.title} delay={i * 120}>
              <div style={{
                background: "#fff", border: "1px solid rgba(184,150,90,0.2)",
                padding: "2rem", display: "flex", alignItems: "flex-start", gap: "1.25rem",
                transition: "all 0.3s", minHeight:"136px"
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLDivElement).style.borderColor = "#B8965A"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 12px 36px rgba(184,150,90,0.12)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = "none"; (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(184,150,90,0.2)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "none"; }}
              >
                <div style={{ fontSize: "2rem", color: cert.color, flexShrink: 0 }}>⬡</div>
                <div>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", 
                    fontSize: isMobile ? "2.2rem" : "1.4rem", fontWeight: 600, color: "#1C1C1E", 
                    lineHeight: 1.3, marginBottom: "0.4rem" }}>{cert.title}</div>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: isMobile ? "1.5rem" : "0.72rem", color: "#B8965A", letterSpacing: "0.08em", textTransform: "uppercase",textAlign:"left" }}>{cert.issuer}</div>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}