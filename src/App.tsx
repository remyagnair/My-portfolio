
import './App.css'
import Contact from './components/conatct'
import Experience from './components/experience'
import Hero from './components/Hero/hero'
import DesktopNav from './components/Nav/nav'
import Skills from './components/skills'
import  Certificate  from './components/certifications'
import Footer from './components/footer'
import useIsMobile from './hooks/useMobile'
import MobileNav from './components/Nav/mobNav'
import MobileBottomNav from './components/mobileBottomNav'

function App() {
const isMobile = useIsMobile();
  return (
    <>
      {/* Nav — desktop horizontal bar OR mobile hamburger */}
      {isMobile ? <MobileNav /> : <DesktopNav />}
      <main style={{ paddingBottom: isMobile ? 68 : 0 }}>
        <Hero isMobile={isMobile} />
        <Skills isMobile={isMobile} />
        <Experience isMobile={isMobile} />
        <Certificate isMobile={isMobile} />
        <Contact isMobile={isMobile} />
        <Footer isMobile={isMobile} />
      </main>
      {/* Bottom tab bar — mobile only */}
      {isMobile && <MobileBottomNav />}
    </>
  )
}

export default App
