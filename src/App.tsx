/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import FeaturesGrid from "./components/FeaturesGrid";
import CameraShowcase from "./components/CameraShowcase";
import SpecsComparison from "./components/SpecsComparison";
import PreOrder from "./components/PreOrder";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  // Monitor scroll height to render visual top bar progress
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToPreOrder = () => {
    const element = document.getElementById("pre-order-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-white selection:bg-cyan-500/30 selection:text-white antialiased overflow-x-hidden">
      
      {/* Sleek Dynamic Scroll Progress Indicator Indicator Bar */}
      <div 
        className="fixed top-0 left-0 h-[2.5px] bg-gradient-to-r from-cyan-400 via-rose-400 to-amber-400 z-[100] transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Embedded Navigation Hub */}
      <Header onPreOrderClick={scrollToPreOrder} />

      {/* Main Sections Body */}
      <main>
        {/* Section 1: Immersive Hero Area with Countdown Timer */}
        <Hero onPreOrderClick={scrollToPreOrder} />

        {/* Section 2: Detailed Premium Bento Grid features */}
        <FeaturesGrid />

        {/* Section 3: Innovative interactive Camera sensor filter simulator */}
        <CameraShowcase />

        {/* Section 4: Specifications Sheet & Comparison Table */}
        <SpecsComparison />

        {/* Section 5: Customized Pre-Order form & Booking pass compiler */}
        <PreOrder />

        {/* Section 6: User support questions and answers */}
        <FAQ />
      </main>

      {/* Footer copyright and references notes */}
      <Footer />
    </div>
  );
}

