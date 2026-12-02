import React from 'react';
import '../components/Starpitch/Galaxy.css';
import '../components/Starpitch/Starpitch.css';
import Navbar from '../components/Starpitch/Navbar';
import Preloader from '../components/Starpitch/Preloader';
import SpaceBackdrop from '../components/Starpitch/SpaceBackdrop';
import Cursor from '../components/Starpitch/Cursor';
import Hero from '../components/Starpitch/Hero';
import About from '../components/Starpitch/About';
import StarPitch from '../components/Starpitch/StarPitch';
import MarketMayhem from '../components/Starpitch/MarketMayhem';
import Judging from '../components/Starpitch/Judging';
import Timeline from '../components/Starpitch/Timeline';
import Experience from '../components/Starpitch/Experience';
import FAQ from '../components/Starpitch/Faq';
import Footer from '../components/Starpitch/Footer';

export default function App() {
  return (
    <div className="starpitch-reference bg-[#030305] min-h-screen text-white font-sans selection:bg-violet-500 selection:text-white antialiased">
      <SpaceBackdrop />
      <Preloader />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <StarPitch />
        <MarketMayhem />
        <Judging />
        <Timeline />
        <Experience />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}