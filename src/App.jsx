import { Preloader } from "./components/Preloader";
import { ScrollProgress } from "./components/ScrollProgress";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { ContactFooter } from "./components/ContactFooter";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#060409] text-white">
      {/* Subtle organic film grain (no grid/squares) */}
      <div className="noise-overlay pointer-events-none fixed inset-0 z-30" />

      <Preloader />
      <ScrollProgress />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
      </main>

      <ContactFooter />
    </div>
  );
}
