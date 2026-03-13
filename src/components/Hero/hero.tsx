
import "./hero.css";
import  { useTyped } from "../../hooks/typedEffect";
import { TYPING_ROLES } from "../../data";
import { C } from "../../utils/utils";

const Hero = ({isMobile}: {isMobile?: boolean}) => {
    let typed = useTyped(TYPING_ROLES, 100, 2000)
      if (isMobile) {
    return (
      <section id="about" style={{
        minHeight: isMobile ? "28svh" : "100vh",
        background: `linear-gradient(160deg, ${C.cream} 0%, ${C.creamDark} 100%)`,
        padding: "7rem 1.5rem 3.5rem",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0, zIndex: 0, opacity: 0.28,
          backgroundImage: `linear-gradient(rgba(184,150,90,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(184,150,90,0.35) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse 90% 90% at 50% 30%, black 20%, transparent 100%)",
        }} />
        <div style={{ position: "absolute", top: "-10%", right: "-20%", width: 340, height: 340, borderRadius: "50%", background: `radial-gradient(circle, rgba(184,150,90,0.14) 0%, transparent 70%)`, zIndex: 0 }} />

        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", 
            fontFamily: "'DM Mono', monospace", fontSize: isMobile ? "1.5rem" : "0.75rem", letterSpacing: "0.16em", color: C.gold, textTransform: "uppercase", marginBottom: "1.25rem", animation: "fadeUp 0.8s 0.2s both" }}>
            <span style={{ display: "block", width: 24, height: 1, background: C.gold }} />
            Frontend Engineer · 10+ Years
          </div>

          <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(3.2rem, 14vw, 5.5rem)", fontWeight: 300, lineHeight: 1.02, color: C.ink, letterSpacing: "-0.025em", marginBottom: "0.85rem", animation: "fadeUp 0.8s 0.4s both" }}>
            Remya <em style={{ fontStyle: "italic", color: C.gold }}>G</em> Nair
          </h1>

          <div style={{ fontFamily: "'Cormorant Garamond', serif", 
            fontSize: isMobile ? "clamp(1.1rem, 5vw, 4.5rem)" : "clamp(1.2rem, 5vw, 1.5rem)", fontWeight: 300, 
            color: isMobile ? C.inkLight : C.muted, marginBottom: "1.5rem", minHeight: "2rem", animation: "fadeUp 0.8s 0.6s both" }}>
            {typed}
            <span style={{ display: "inline-block", width: 2, height: "1em", background: C.gold, verticalAlign: "middle", marginLeft: 2, animation: "blink 1s infinite" }} />
          </div>

          <p style={{ fontSize: isMobile ? "1.92rem" : "0.85rem", color: C.inkLight, lineHeight: 1.85, marginBottom: "2rem", animation: "fadeUp 0.8s 0.8s both" }}>
             Results-driven Senior Frontend Engineer with 10+ years of IT experience, including 5+ years specializing in React.js ,Javascript and modern JavaScript ecosystems. 
          </p>


          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", animation: "fadeUp 0.8s 1s both",justifyContent: "center" }}>
            
            <a href="/Remya G Nair_Resume.pdf" download style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", padding: "0.85rem 1.6rem", background: "transparent", color: C.ink, fontFamily: "'DM Sans', sans-serif", fontSize: isMobile ? "1.78rem" : "0.85rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", border: `1px solid rgba(28,28,30,0.22)` }}>
              ⬇ Resume
            </a>
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: "3rem", gap: "0.4rem", animation: "fadeUp 1s 1.4s both" }}>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "1.6rem", letterSpacing: "0.15em", color: C.gold, textTransform: "uppercase" }}>Scroll</span>
            <div style={{ width: 4, height: 40, background: `linear-gradient(to bottom, ${C.gold}, transparent)`, animation: "scrollPulse 2s ease-in-out infinite" }} />
          </div>
        </div>
      </section>
    );
  }
    return <>
        <section id="about" style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      padding: "6rem 3rem 4rem", position: "relative", overflow: "hidden",
      background: "linear-gradient(135deg, #F8F6F2 0%, #F0EAE0 100%)",
    }}>
            <div style={{
                position: "absolute", inset: 0, zIndex: 0, opacity: 0.35,
                backgroundImage: "linear-gradient(rgba(184,150,90,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(184,150,90,0.3) 1px, transparent 1px)",
                backgroundSize: "64px 64px",
                maskImage: "radial-gradient(ellipse 75% 75% at 50% 50%, black 20%, transparent 100%)",
            }} />
            <div style={{ position: "absolute", top: "15%", right: "5%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(184,150,90,0.12) 0%, transparent 70%)", zIndex: 0 }} />
      <div style={{ position: "absolute", bottom: "10%", left: "2%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(184,150,90,0.07) 0%, transparent 70%)", zIndex: 0 }} />
        <div style={{ maxWidth: 1200, width: "100%", margin: "0 auto", position: "relative", zIndex: 1, display: "grid", gridTemplateColumns: "1fr auto", gap: "4rem", alignItems: "center" }}>
        <div>
          <div className="hero-title-block">
            <span style={{ display: "block", width: 32, height: 1, background: "#B8965A" }} />
            Frontend Engineer · 10+ Years
          </div>

          <h1 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(3rem, 6.5vw, 6rem)",
            fontWeight: 300, lineHeight: 1.05,
            color: "#1C1C1E", letterSpacing: "-0.02em",
            marginBottom: "1rem",
            animation: "fadeUp 0.8s 0.4s both",
          }}>
            Remya <em style={{ fontStyle: "italic", color: "#B8965A" }}>G</em> Nair
          </h1>

          <div style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(1.3rem, 2.5vw, 1.9rem)", fontWeight: 300,
            color: "#6E6E73", marginBottom: "1.75rem", minHeight: "2.5rem",
            animation: "fadeUp 0.8s 0.6s both",
          }}>
            {typed}
            <span style={{
              display: "inline-block", width: 2, height: "1.1em",
              background: "#B8965A", verticalAlign: "middle", marginLeft: 3,
              animation: "blink 1s infinite",
            }} />
          </div>

          <p style={{
             fontSize: "1rem", color: "#6E6E73",
            lineHeight: 1.85, marginBottom: "2.25rem",
            animation: "fadeUp 0.8s 0.8s both",
          }}>
          Results-driven Senior Frontend Engineer with 10+ years of IT experience, including 5+ years specializing in React.js ,Javascript and modern JavaScript ecosystems. 
          </p>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", animation: "fadeUp 0.8s 1s both", justifyContent: "center" }}>
            
            <a href="/Remya G Nair_Resume.pdf" download style={{
              display: "inline-flex", alignItems: "center", gap: "0.5rem",
              padding: "0.9rem 2rem", background: "transparent", color: "#1C1C1E",
              fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", fontWeight: 500,
              letterSpacing: "0.08em", textTransform: "uppercase", textDecoration: "none",
              border: "1px solid rgba(28,28,30,0.25)", transition: "all 0.25s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#B8965A"; e.currentTarget.style.color = "#B8965A"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(28,28,30,0.25)"; e.currentTarget.style.color = "#1C1C1E"; }}
            >
              ⬇ Download Resume
            </a>
          </div>
        </div></div>
        </section>
    </>
}
export default Hero;