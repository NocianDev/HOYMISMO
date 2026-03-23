"use client";

import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import Services from "@/components/sections/Services";
import Solutions from "@/components/sections/Solutions";
import Technology from "@/components/sections/Technology";
import Advantage from "@/components/sections/Advantage";
import Contact from "@/components/sections/Contact";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#07111f] text-white selection:bg-sky-400/30">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-20 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-sky-500/25 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_35%),linear-gradient(to_bottom,rgba(255,255,255,0.02),transparent)]" />
      </div>

      <Hero />
      <main>
        <Intro />
        <Services />
        <Solutions />
        <Technology />
        <Advantage />
        <Contact />
      </main>

      <footer className="border-t border-white/10 px-6 py-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© 2026 HOY MISMO. Todos los derechos reservados.</p>
          <p>Transporte · Importaciones · Logística</p>
        </div>
      </footer>
    </div>
  );
}