import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { CuriositiesSection } from "./components/CuriositiesSection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { ProjectsSection } from "./components/ProjectsSection";
import { QualificationsSection } from "./components/QualificationsSection";
import { ServicesSection } from "./components/ServicesSection";

export default function App() {
  return (
    <div className="min-h-screen bg-dark-body text-white">
      <Header />
      <main>
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <QualificationsSection />
        <CuriositiesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
