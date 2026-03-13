

export default function SectionLabel({ text,isMobile }: { text: string, isMobile?: boolean }) {
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: "0.75rem",
      fontFamily: "'DM Mono', monospace", fontSize: isMobile ? "1.5rem" : "0.73rem",
      letterSpacing: "0.15em", color: "#B8965A", textTransform: "uppercase",
      marginBottom: "0.75rem",
    }}>
      <span style={{ display: "block", width: 24, height: 1, background: "#B8965A" }} />
      {text}
    </div>
  );
}