"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  PackageCheck,
  Rocket,
} from "lucide-react";

export default function Hero() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07111f]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div>
            <p className="text-xl font-bold tracking-wide text-white">HOY MISMO</p>
            <p className="text-xs uppercase tracking-[0.32em] text-sky-200/70">
              Transporte · Importaciones · Logística
            </p>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-white/75 md:flex">
            <a href="#servicios" className="transition hover:text-sky-300">
              Servicios
            </a>
            <a href="#proyectos" className="transition hover:text-sky-300">
              Soluciones
            </a>
            <a href="#ia" className="transition hover:text-sky-300">
              Agentes
            </a>
            <a href="#contacto" className="transition hover:text-sky-300">
              Contacto
            </a>
          </nav>

          <a
            href="#contacto"
            className="rounded-full border border-sky-400/50 bg-sky-400/15 px-4 py-2 text-sm font-medium text-sky-200 transition hover:bg-sky-400/25"
          >
            Solicitar cotización
          </a>
        </div>
      </header>

      <section className="relative mx-auto flex min-h-[92vh] max-w-7xl items-center px-6 py-20 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-white/80">
              <Rocket className="h-4 w-4 text-orange-300" />
              Soluciones logísticas con imagen moderna y estructura escalable
            </div>

            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-7xl lg:leading-[1.02]">
              Transporte e <span className="text-sky-300">importaciones</span>{" "}
              rápidas, claras y confiables
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
              En HOY MISMO movemos tu mercancía con procesos ordenados,
              seguimiento constante y atención directa para que siempre tengas
              control de cada envío.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-orange-400 px-6 py-3.5 font-semibold text-[#07111f] transition hover:scale-[1.02]"
              >
                Solicitar cotización
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="https://wa.me/520000000000"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 font-medium text-white transition hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" />
                Contactar por WhatsApp
              </a>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {[
                ["Entregas rápidas", "Respuesta ágil en cada solicitud"],
                ["Seguimiento continuo", "Visibilidad en todo momento"],
                ["Atención personalizada", "Comunicación directa y clara"],
              ].map(([title, text]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
                >
                  <p className="text-sm font-semibold text-white">{title}</p>
                  <p className="mt-1 text-sm leading-6 text-white/60">{text}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-sky-400/25 via-cyan-400/10 to-orange-400/25 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-white/50">Visión de servicio</p>
                  <h3 className="mt-1 text-2xl font-semibold">
                    Logística con presencia sólida
                  </h3>
                </div>

                <div className="rounded-2xl border border-orange-300/40 bg-orange-400/15 p-3 text-orange-200">
                  <PackageCheck className="h-6 w-6" />
                </div>
              </div>

              <div className="space-y-4">
                {[
                  "Procesos claros y organizados",
                  "Comunicación constante con el cliente",
                  "Mayor visibilidad en cada operación",
                  "Base lista para crecer digitalmente",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/20 p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sky-300" />
                    <p className="text-white/75">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-3xl font-semibold text-sky-300">24/7</p>
                  <p className="mt-1 text-sm text-white/55">
                    Presencia lista para atención continua
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-3xl font-semibold text-orange-300">
                    100%
                  </p>
                  <p className="mt-1 text-sm text-white/55">
                    Adaptable a procesos y servicios
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}