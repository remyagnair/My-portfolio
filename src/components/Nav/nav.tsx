import  { useEffect, useEffectEvent, useState } from "react";
import "./nav.css";

const links = ["About", "Skills", "Experience", "Certifications", "Contact"];

const DesktopNav = ({isMobile}: {isMobile?: boolean}) => {
    const [scrolled, setScrolled] = useState(false);
    const scrollHandler = useEffectEvent(() => {
        setScrolled(window.scrollY > 50)
    })

    useEffect(() => {
        document.addEventListener("scroll", scrollHandler)
        return (() => document.removeEventListener("scroll", scrollHandler))
    }, [scrollHandler])

    return <>
        <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
            <a href="#hero" className="nav-logo" style={{ fontSize : isMobile ? "3rem" : "1.5rem"}}>
                Remya<span>.</span>
            </a>
            <div className="nav-links">
                {links?.map((l) => (
                    <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">
                        {l}
                    </a>
                ))}
            </div>
        </nav>
    </>

}
export default DesktopNav;