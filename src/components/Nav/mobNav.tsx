
import  { useEffect, useState } from "react";
import { C, smoothScrollTo } from "../../utils/utils";
import { NAV_LINKS } from "../../data";
export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const handleNav = (id?: string) => {
    setOpen(false);
    setTimeout(() => smoothScrollTo(id, 60), 50);
  };

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 300,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "1rem 1.25rem",
        background: scrolled ? "rgba(248,246,242,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? `1px solid rgba(184,150,90,0.18)` : "1px solid transparent",
        transition: "all 0.35s ease",
      }}>
        <button onClick={() => handleNav("about")} style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "3em", fontWeight: 600,
          color: open ? C.white : C.ink, background: "none", border: "none",
          cursor: "pointer", letterSpacing: "0.02em", padding: 0,
        }}>
          Remya<span style={{ color: open ? C.gold : C.white }}>.</span>
        </button>

        <button
          onClick={() => setOpen(v => !v)}
          aria-label="Toggle menu"
          style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", gap: "5px", padding: "8px", zIndex: 310 }}
        >
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              display: "block", width: 24, height: 2,
              background: open ? C.cream : C.ink,
              borderRadius: 2, transition: "all 0.3s ease",
              transform: open
                ? i === 0 ? "rotate(45deg) translate(5px, 5px)"
                  : i === 2 ? "rotate(-45deg) translate(5px, -5px)"
                  : "scaleX(0)"
                : "none",
              opacity: (open && i === 1) ? 0 : 1,
            }} />
          ))}
        </button>
      </nav>

      <div style={{
        position: "fixed", inset: 0, zIndex: 290,
        background: C.ink,
        padding: "9.5rem 2rem 2.5rem",
        transform: open ? "translateY(0)" : "translateY(-100%)",
        transition: "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
        overflowY: "auto",
      }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${C.gold}, ${C.goldLight}, ${C.gold})` }} />

        {NAV_LINKS.map((l, i) => (
          <button key={l} onClick={() => handleNav(l.toLowerCase())} style={{
            display: "flex", alignItems: "center", gap: "0.75rem",
            width: "100%", textAlign: "left",
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "3.2rem", fontWeight: 300,
            color: "rgba(248,246,242,0.85)",
            background: "none", border: "none",
            borderBottom: "1px solid rgba(248,246,242,0.06)",
            padding: "0.75rem 0", cursor: "pointer", transition: "color 0.2s",
          }}
            onMouseEnter={e => (e.currentTarget.style.color = C.gold)}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(248,246,242,0.85)")}
          >
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.15em", color: C.gold }}>0{i + 1}</span>
            {l}
          </button>
        ))}
      </div>
    </>
  );
}