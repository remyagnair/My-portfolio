import  { useState } from "react";

import  type { Project } from "../../types/types";

export default function ProjectCard({ proj }: { proj: Project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div style={{
      background: "#fff", border: "1px solid rgba(184,150,90,0.18)",
      display: "flex", flexDirection: "column", height: "100%",
      transition: "all 0.3s ease",
      boxShadow: expanded ? "0 20px 60px rgba(184,150,90,0.15)" : "0 4px 20px rgba(184,150,90,0.06)",
      transform: expanded ? "translateY(-4px)" : "none",
    }}>
      {/* Top accent */}
      <div style={{ height: 3, background: "linear-gradient(90deg, #B8965A, #D4AF78)" }} />

      <div style={{ padding: "1.75rem", flex: 1, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {/* Tags */}
        <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
          {proj.tags.map(tag => (
            <span key={tag} style={{
              fontFamily: "'DM Mono', monospace", fontSize: "0.65rem",
              letterSpacing: "0.1em", textTransform: "uppercase",
              padding: "0.2rem 0.6rem", background: "rgba(184,150,90,0.1)",
              color: "#B8965A", border: "1px solid rgba(184,150,90,0.25)",
            }}>{tag}</span>
          ))}
        </div>

        <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", fontWeight: 600, color: "#1C1C1E", lineHeight: 1.2 }}>{proj.title}</h3>
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "#B8965A", letterSpacing: "0.08em" }}>{proj.client} · {proj.country}</div>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.88rem", color: "#6E6E73", lineHeight: 1.7 }}>{proj.description}</p>

        {/* Expandable highlights */}
        {expanded && (
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", 
          gap: "0.6rem", marginTop: "0.5rem" }}>

            {proj.highlights.map((h, i) => (
              <li key={i} style={{ display: "flex", gap: "0.6rem", alignItems: "flex-start", fontFamily: "'DM Sans', sans-serif", fontSize: "0.83rem", color: "#2C2C2E", lineHeight: 1.65 }}>
                <span style={{ color: "#B8965A", marginTop: "0.45rem", flexShrink: 0, fontSize: "0.45rem" }}>◆</span>
                {h}
              </li>
            ))}
          </ul>
        )}

        {/* Stack */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginTop: "auto", paddingTop: "0.75rem" }}>
          {proj.stack.map(s => (
            <span key={s} style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem",
              padding: "0.25rem 0.6rem", background: "#F8F6F2",
              border: "1px solid rgba(28,28,30,0.12)", color: "#2C2C2E",
            }}>{s}</span>
          ))}
        </div>

        <button onClick={() => setExpanded(v => !v)} style={{
          marginTop: "0.75rem", alignSelf: "flex-start",
          fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", fontWeight: 500,
          letterSpacing: "0.08em", textTransform: "uppercase",
          color: "#B8965A", background: "none", border: "none", cursor: "pointer",
          padding: 0, display: "flex", alignItems: "center", gap: "0.4rem",
          transition: "opacity 0.2s",
        }}>
          {expanded ? "Show Less ↑" : "View Details ↓"}
        </button>
      </div>
    </div>
  );
}