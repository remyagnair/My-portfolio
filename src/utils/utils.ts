export function smoothScrollTo(id?: string, offset = 70) {
  const el = document.getElementById(id ?? "hero");
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
}
export const C = {
  cream: "#F8F6F2",
  creamDark: "#F0EAE0",
  ink: "#1C1C1E",
  inkLight: "#2C2C2E",
  muted: "#6E6E73",
  gold: "#B8965A",
  goldLight: "#D4AF78",
  white: "#ffffff",
  goldDark: "rgb(202, 153, 77)",
};