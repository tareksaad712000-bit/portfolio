// src/sections/HeroSection.jsx
import { useEffect, useState, useRef } from "react";

export default function HeroSection() {
  const words = ["Odoo ERP Developer", "Data Analyst", "MIS Graduate", "Frontend Developer"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const handleTyping = () => {
      const fullWord = words[currentWordIndex];
      if (!isDeleting) {
        setCurrentText(fullWord.substring(0, currentText.length + 1));
        if (currentText === fullWord) {
          timeoutRef.current = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        setCurrentText(fullWord.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          return;
        }
      }
      timeoutRef.current = setTimeout(handleTyping, isDeleting ? 40 : 80);
    };

    timeoutRef.current = setTimeout(handleTyping, 100);
    return () => clearTimeout(timeoutRef.current);
  }, [currentText, isDeleting, currentWordIndex]);

  return (
    <div className="bg-slate-950 min-h-screen flex flex-col">
      {/* Navigation Header */}
      <header className="w-full fixed top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-900 px-6 md:px-12 lg:px-20 py-4 flex items-center justify-between">
        <div className="text-cyan-400 font-black text-xl tracking-wider select-none">
          &lt;TS/&gt;
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#skills" className="hover:text-white transition-colors">Skills</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </nav>
        <a 
          href="#contact" 
          className="px-4 py-2 bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold rounded-lg hover:bg-slate-800 transition-all"
        >
          Hire Me
        </a>
      </header>

      {/* Hero Body */}
      <section id="hero" className="relative flex-1 flex flex-col justify-center items-center px-6 md:px-12 lg:px-20 text-center overflow-hidden pt-20">
        {/* Grid Background Texture */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-widest">
            MIS Graduate • Systems & Architecture Master
          </span>
          
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-tight">
            Tarek Saad
            <br />
            <span className="inline-block min-h-[1.2em] bg-gradient-to-r from-cyan-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">
              {currentText}
              <span className="animate-pulse text-cyan-400 font-light">|</span>
            </span>
          </h1>

          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            From mainframe operations and enterprise retail to Odoo ERP development and data intelligence — combining technical expertise with a deep business understanding to build scalable solutions.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold rounded-xl shadow-lg shadow-cyan-500/10 transition-all"
            >
              View Projects
            </a>
            <a
              href="/tarek_saad_cv.pdf"
              download="Tarek_Saad_CV.pdf"
              className="px-6 py-3 bg-slate-900 border border-slate-800 text-slate-300 font-medium rounded-xl hover:bg-slate-800 hover:text-white transition-all"
            >
              Download CV
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}