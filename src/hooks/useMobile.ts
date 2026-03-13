
import { useEffect, useEffectEvent, useState } from "react";
export default function useIsMobile(breakpoint = 768) {
  const query = `(max-width: ${breakpoint - 1}px)`;

  const check = () => {
    if (typeof window === "undefined") return false;
    // clientWidth reads the actual rendered viewport (works in DevTools)
    // innerWidth reads outer browser window (fails in DevTools simulation)
    const width = window.screen.availWidth;
    return width < breakpoint || window.matchMedia(query).matches;
  };

  const [isMobile, setIsMobile] = useState(check);
const handler=useEffectEvent(() => setIsMobile(check()));
  useEffect(() => {
    const mql = window.matchMedia(query);
    if (mql.addEventListener) {
      mql.addEventListener("change", handler);
    } else {
      mql.addListener(handler);
    }
    window.addEventListener("resize", handler);

    return () => {
      if (mql.removeEventListener) {
        mql.removeEventListener("change", handler);
      } else {
        mql.removeListener(handler);
      }
      window.removeEventListener("resize", handler);
    };
  }, [query]);

  return isMobile;
}