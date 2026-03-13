export default function SectionTitle({ children, isMobile }: { children: React.ReactNode, isMobile?: boolean }) {
  return (
    <h2 style={{
      fontFamily: "'Cormorant Garamond', Georgia, serif",
      fontSize: isMobile ? "clamp(1.5rem, 4.5vw, 4rem)" : "clamp(2rem, 3.5vw, 3rem)", fontWeight: 300,
      color: "#1C1C1E", lineHeight: 1.1, marginBottom: "3rem",
    }}>
      {children}
    </h2>
  );
}