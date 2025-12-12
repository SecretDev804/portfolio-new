import Header from '@/components/Header'
import Footer from '@/components/Footer'
import MobileMenu from '@/components/MobileMenu'
import Preloader from '@/components/Preloader'
import ScrollTop from '@/components/ScrollTop'
import CursorTrail from '@/components/CursorTrail'
import SettingsPanel from '@/components/SettingsPanel'
import HeroSection from '@/components/sections/HeroSection'
import ServiceSection from '@/components/sections/ServiceSection'
import SelectedWorksSection from '@/components/sections/SelectedWorksSection'
import ProcessSection from '@/components/sections/ProcessSection'
import ExperienceSection from '@/components/sections/ExperienceSection'
import TechSkillsSection from '@/components/sections/TechSkillsSection'
import AwardSection from '@/components/sections/AwardSection'
import CTASection from '@/components/sections/CTASection'

export default function Home() {
  return (
    <>
      <CursorTrail />
      <ScrollTop />
      <Preloader />
      <SettingsPanel />

      <main id="wrapper">
        <Header />
        <HeroSection />
        <ServiceSection />
        <SelectedWorksSection />
        <ProcessSection />
        <ExperienceSection />
        <TechSkillsSection />
        <AwardSection />
        <CTASection />
        <Footer />
      </main>

      <MobileMenu />
    </>
  )
}
