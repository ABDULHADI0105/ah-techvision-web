import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import FreeSample from "./components/sections/FreeSample";
import BeforeAfter from "./components/sections/BeforeAfter";
import Process from "./components/sections/Process";
import Portfolio from "./components/sections/Portfolio";
import FAQ from "./components/sections/FAQ";
import Contact from "./components/sections/Contact";




function App() {
  return (
    <div style={{ backgroundColor: "#08090D", minHeight: "100vh" }}>
      <Navbar />

      <main>
        <Hero />
        <Services />
        <FreeSample />
        <BeforeAfter />
        <Process />
        <Portfolio />
        <FAQ />
        <Contact />



      </main>
      <Footer />

    </div>
  );
}

export default App;