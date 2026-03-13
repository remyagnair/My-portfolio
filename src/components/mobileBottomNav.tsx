
import { useEffect, useState } from "react";
import { C,smoothScrollTo } from "../utils/utils";
export default function MobileBottomNav() {
  const [active, setActive] = useState("about");

  const navItems = [
    { icon: "◈", label: "About",    id: "about" },
    { icon: "◉", label: "Skills",   id: "skills" },
    { icon: "◇", label: "Work",     id: "experience" },
    { icon: "⊕", label: "Contact",  id: "contact" },
  ];

  useEffect(() => {
    const ids = ["about", "skills", "experience", "projects", "certifications", "contact"];
    const observers = [] as IntersectionObserver[];
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) setActive(id);
      }, { threshold: 0.35 });
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  return (
    <nav style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 200,
      background: "rgba(20,20,20,0.97)",
      backdropFilter: "blur(20px)",
      borderTop: `1px solid rgba(184,150,90,0.2)`,
      display: "flex",
      paddingBottom: "env(safe-area-inset-bottom, 0)",
    }}>
      {navItems.map(item => {
        const isActive = active === item.id;
        return (
          <button key={item.label} onClick={() => { setActive(item.id); smoothScrollTo(item.id, 60); }} style={{
            flex: 1, display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            padding: "0.65rem 0",
            background: "none", border: "none", cursor: "pointer",
            color: isActive ? C.gold : "rgba(248,246,242,0.35)",
            transition: "color 0.2s", position: "relative",
          }}>
            {isActive && (
              <span style={{
                position: "absolute", top: 0, left: "50%",
                transform: "translateX(-50%)",
                width: 20, height: 2, background: C.gold, borderRadius: 1,
              }} />
            )}
            <span style={{ fontSize: "3.2rem", lineHeight: 1 }}>{item.icon}</span>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "1.7rem", letterSpacing: "0.06em", 
              marginTop: "0.25rem", textTransform: "uppercase" }}>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}