import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FlagshipShowcase } from './components/FlagshipShowcase';
import { BentoGrid } from './components/BentoGrid';
import { CapabilitiesFolders } from './components/CapabilitiesFolders';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  return (
    <>
      <div className="noise-overlay" aria-hidden="true" />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <FlagshipShowcase />
        <BentoGrid />
        <CapabilitiesFolders />
      </main>

      <ContactFooter />
    </>
  );
}

export default App;
