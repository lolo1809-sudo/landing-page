import Faq from "./components/Faq";
import FinalCta from "./components/FinalCta";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Navbar from "./components/Navbar";
import Plans from "./components/Plans";
import Reviews from "./components/Reviews";
import Stats from "./components/Stats";

export default function App() {
  return (
    <div className="min-h-screen bg-bg-base font-sans text-text-primary">
      <Navbar />
      <main className="pt-15">
        <Hero />
        <HowItWorks />
        <Stats />
        <Plans />
        <Reviews />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
