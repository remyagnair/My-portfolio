
import { useState } from "react";
import RevealSection from "./reavealSection";
import { SKILLS } from "../data";
import SectionLabel from "./sectionLabel";
import SectionTitle from "./sectionTitle";
import { C } from "../utils/utils";
export default function Skills({isMobile}: {isMobile?: boolean}) {
   const [activeAccordion, setActiveAccordion] = useState(null as number | null);
  return (
    <section id="skills" style={{ padding: isMobile ? "4.5rem 1.5rem" : "6rem 3rem", background: C.cream }}>
      <div style={{ maxWidth: isMobile ? "none" : 1200, margin: "0 auto" }}>
        <RevealSection>
          <SectionLabel text="Expertise" isMobile={isMobile}/>
          <SectionTitle isMobile={isMobile}>Technical <em style={{ fontStyle: "italic", color: C.gold }}>Skills</em></SectionTitle>
        </RevealSection>
        {isMobile ? (   <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {SKILLS.map((skill, i) => (
              <RevealSection key={skill.category} delay={i * 60}>
                <div onClick={() => setActiveAccordion(activeAccordion === i ? null : i)} style={{
                  background: C.white, border: `1px solid ${activeAccordion === i ? C.gold : "rgba(184,150,90,0.18)"}`,
                  padding: "1.25rem 1.4rem", transition: "border-color 0.25s, box-shadow 0.25s",
                  boxShadow: activeAccordion === i ? "0 8px 32px rgba(184,150,90,0.12)" : "none", cursor: "pointer",
                }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.4rem", color: C.gold }}>{skill.icon}</span>
                      <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "1.5rem", letterSpacing: "0.12em", textTransform: "uppercase", color: C.ink }}>{skill.category}</span>
                    </div>
                    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "3.9rem", color: C.gold, transition: "transform 0.3s", transform: activeAccordion === i ? "rotate(45deg)" : "none", display: "inline-block" }}>+</span>
                  </div>
                  <div style={{ overflow: "hidden", maxHeight: activeAccordion === i ? "200px" : 0, transition: "max-height 0.4s cubic-bezier(0.16,1,0.3,1)" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginTop: "1rem" }}>
                      {skill.items.map(item => (
                        <span key={item} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.5rem",fontWeight:500, padding: "0.3rem 0.7rem",
                           background: C.goldDark, border: `1px solid rgba(184,150,90,0.2)`, color: C.white }}>{item}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>):(
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {SKILLS.map((skill, i) => (
            <RevealSection key={skill.category} delay={i * 80}>
              <div style={{
                background: "#fff", border: "1px solid rgba(184,150,90,0.2)",
                padding: "1.75rem", height: "100%",
                transition: "all 0.3s ease", cursor: "default",
              }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "#B8965A";
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-5px)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 16px 48px rgba(184,150,90,0.14)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(184,150,90,0.2)";
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                }}
              >
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", color: "#B8965A", marginBottom: "0.5rem" }}>{skill.icon}</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#B8965A", marginBottom: "0.5rem" }}>{skill.category}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "0.75rem" }}>
                  {skill.items.map(item => (
                    <span key={item} style={{
                      fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem",
                      padding: "0.3rem 0.75rem", background: "#F8F6F2",
                      border: "1px solid rgba(184,150,90,0.2)", color: "#2C2C2E",
                      letterSpacing: "0.02em",
                    }}>{item}</span>
                  ))}
                </div>
              </div>
            </RevealSection>
          ))}
        </div>)}
      </div>
    </section>
  );
}