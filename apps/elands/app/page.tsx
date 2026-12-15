import { SiteNavigation } from './site-navigation'
import { HeroSection } from './hero-section'
import { WorkflowSection } from './workflow-section'
import { ClientHistorySection } from './client-history-section'
import { ServicesSection } from './services-section'
import { ApproachSection } from './approach-section'
import { WorkSection } from './work-section'
import { TeamSection } from './team-section'
import { FaqSection } from './faq-section'
import { ContactSection } from './contact-section'
import { SiteFooter } from './site-footer'

export default function HomePage() {
  return (
    <>
      <SiteNavigation />
      <main>
        <HeroSection />
        <WorkflowSection />
        <ClientHistorySection />
        <ServicesSection />
        <ApproachSection />
        <WorkSection />
        <TeamSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
