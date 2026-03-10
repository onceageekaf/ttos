import { HeroSection } from "@/components/oxygen-sensor/hero-section"
import { TechnologySection } from "@/components/oxygen-sensor/technology-section"
import { HowItWorksSection } from "@/components/oxygen-sensor/how-it-works-section"
import { SpecsSection } from "@/components/oxygen-sensor/specs-section"
import { AdvantagesSection } from "@/components/oxygen-sensor/advantages-section"
import { ApplicationsSection } from "@/components/oxygen-sensor/applications-section"
import { ContactSection } from "@/components/oxygen-sensor/contact-section"
import { Footer } from "@/components/footer"
import { SiteHeader } from "@/components/site-header"
import { DownloadTechnologyButton } from "@/components/download-technology-button"

export const metadata = {
  title: "Dye-Sensitized Oxygen Sensor | ETH Zurich",
  description: "A high-performance chemiresistive sensor for rapid, selective oxygen detection under visible light.",
}

export default function OxygenSensorPage() {
  return (
    <main className="min-h-screen bg-white">
      <SiteHeader />
      <div className="border-b border-slate-100 bg-slate-50/50 px-6 py-2">
        <div className="max-w-6xl mx-auto flex justify-end">
          <DownloadTechnologyButton techId="oxygen-sensor" />
        </div>
      </div>
      <HeroSection />
      <TechnologySection />
      <HowItWorksSection />
      <SpecsSection />
      <AdvantagesSection />
      <ApplicationsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
