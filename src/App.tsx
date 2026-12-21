import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import ReaderDemo from "./components/ReaderDemo";
import Stack from "./components/Stack";
import Sources from "./components/Sources";
import Library from "./components/Library";
import Shortcuts from "./components/Shortcuts";
import DataVault from "./components/DataVault";
import Install from "./components/Install";
import Footer from "./components/Footer";
import Palette from "./components/Palette";

export default function App() {
  return (
    <div className="relative min-h-screen bg-paper text-ink antialiased">
      {/* global paper grain */}
      <div className="noise-layer pointer-events-none fixed inset-0 z-[80] opacity-[0.055] mix-blend-multiply" aria-hidden />

      <Nav />
      <main>
        <Hero />
        <Ticker />
        <ReaderDemo />
        <Stack />
        <Sources />
        <Library />
        <Shortcuts />
        <DataVault />
        <Install />
      </main>
      <Footer />
      <Palette />
    </div>
  );
}
