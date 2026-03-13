import  { useState } from "react";
import { EXPERIENCES } from "../data";
import RevealSection  from "./reavealSection";
import SectionLabel from "./sectionLabel";
import SectionTitle from "./sectionTitle";
import { C } from "../utils/utils";
export default function Experience({isMobile}: {isMobile?: boolean}) {
  const [active, setActive] = useState(0);

  return (
    <section id="experience" style={{ padding: "6rem 3rem", background: "linear-gradient(135deg, #F0EAE0 0%, #F8F6F2 100%)" }}>
      <div style={{ maxWidth: isMobile ? "none" : 1200, margin: "0 auto" }}>
        <RevealSection>
          <SectionLabel text="Career" isMobile={isMobile}/>
          <SectionTitle isMobile={isMobile}>Work <em style={{ fontStyle: "italic", color: "#B8965A" }}>Experience</em></SectionTitle>
        </RevealSection>
{isMobile ? (
          <>
            {/* Mobile: tab strip at top */}
            <div style={{ display: "flex", gap: 0, marginBottom: "1.75rem", borderBottom: `2px solid rgba(184,150,90,0.15)` }}>
              {EXPERIENCES.map((exp, i) => (
                <button key={i} onClick={() => setActive(i)} style={{
                  flex: 1, padding: "0.85rem 0.5rem",
                  background: "none", border: "none", cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif", fontSize: "1.2rem", fontWeight: 500,
                  color: active === i ? C.ink : C.muted,
                  borderBottom: active === i ? `2px solid ${C.gold}` : "2px solid transparent",
                  marginBottom: -2, transition: "color 0.2s, border-color 0.2s",
                  textAlign: "left", lineHeight: 1.35,
                }}>
                  {exp.role}
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1.62rem", color: C.gold, marginTop: "0.15rem" }}>{exp.period}</div>
                </button>
              ))}
            </div>
            <RevealSection key={active} >
              <div style={{ background: C.white, border: `1px solid rgba(184,150,90,0.18)`, padding: "1.6rem", boxShadow: "0 8px 32px rgba(184,150,90,0.07)" }}>
                <div style={{ height: 2, background: `linear-gradient(90deg, ${C.gold}, ${C.goldLight})`, marginBottom: "1.25rem" }} />
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.5rem", fontWeight: 600, color: C.ink, lineHeight: 1.2, marginBottom: "0.3rem" }}>{EXPERIENCES[active].role}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.83rem", color: C.gold, fontWeight: 500, marginBottom: "0.2rem" }}>{EXPERIENCES[active].company}</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1.2rem", color: C.muted, letterSpacing: "0.06em", marginBottom: "1.4rem" }}>{EXPERIENCES[active].location} · {EXPERIENCES[active].period}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" ,textAlign:"left"}}>
                  {EXPERIENCES[active].bullets.map((b, i) => (
                    <div key={i} style={{ display: "flex", gap: "0.65rem", alignItems: "flex-start" }}>
                      <span style={{ color: C.gold, flexShrink: 0, fontSize: "1.8rem", marginTop: "0.55rem" }}>◆</span>
                      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.5rem", color: C.inkLight, lineHeight: 1.75 }}>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </RevealSection>
          </>
        ) : (
        <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: "3rem", alignItems: "start" }}>
          {/* Tab list */}
          <div style={{ display: "flex", flexDirection: "column", borderLeft: "2px solid rgba(184,150,90,0.2)" }}>
            {EXPERIENCES.map((exp, i) => (
              <button key={i} onClick={() => setActive(i)} style={{
                display: "block", textAlign: "left", padding: "1.25rem 1.5rem",
                background: "none", border: "none", cursor: "pointer",
                borderLeft: active === i ? "2px solid #B8965A" : "2px solid transparent",
                marginLeft: -2,
                transition: "all 0.2s",
              }}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", fontWeight: 500, color: active === i ? "#1C1C1E" : "#6E6E73", marginBottom: "0.2rem", transition: "color 0.2s" }}>{exp.role}</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", color: active === i ? "#B8965A" : "#9E9E9E", letterSpacing: "0.05em" }}>{exp.period}</div>
              </button>
            ))}
          </div>

          {/* Content */}
          <RevealSection>
            <div style={{ background: "#fff", padding: "2.5rem", border: "1px solid rgba(184,150,90,0.15)", boxShadow: "0 8px 40px rgba(184,150,90,0.08)" }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", fontWeight: 600, color: "#1C1C1E", marginBottom: "0.25rem" }}>
                {EXPERIENCES[active].role}
              </div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "#B8965A", fontWeight: 500, marginBottom: "0.25rem" }}>
                {EXPERIENCES[active].company}
              </div>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.75rem", color: "#6E6E73", letterSpacing: "0.08em", marginBottom: "1.75rem" }}>
                {EXPERIENCES[active].location} · {EXPERIENCES[active].period}
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                {EXPERIENCES[active].bullets.map((b, i) => (
                  <li key={i} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", fontFamily: "'DM Sans', sans-serif", fontSize: "0.92rem", color: "#2C2C2E", lineHeight: 1.75 }}>
                    <span style={{ color: "#B8965A", marginTop: "0.55rem", flexShrink: 0, fontSize: "0.5rem" }}>◆</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </RevealSection>
        </div>)}
      </div>
    </section>
  );
}