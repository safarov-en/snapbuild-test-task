import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/original/Hero';
import { Features } from './components/original/Features';
import { Security } from './components/original/Security';
import { Roadmap } from './components/original/Roadmap';
import { FAQ } from './components/original/FAQ';
import { UseCases } from './components/new/UseCases';
import { Integrations } from './components/new/Integrations';
import { Pricing } from './components/new/Pricing';
import { Reviews } from './components/new/Reviews';
import { ContactForm } from './components/new/ContactForm';

export function App() {
  return (
    <div className="min-h-screen bg-[#0B0C10] text-gray-100 selection:bg-indigo-500 selection:text-white">
      <Header />
      <main>
        <Hero />
        <Features />
        <UseCases />
        <Integrations />
        <Security />
        <Pricing />
        <Reviews />
        <Roadmap />
        <FAQ />
        <ContactForm />
      </main>

      <Footer />
    </div>
  );
}

export default App;