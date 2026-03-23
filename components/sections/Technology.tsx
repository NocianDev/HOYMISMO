"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { agents } from "@/lib/data";

export default function Technology() {
  return (
    <section id="ia" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300/85">
            Agentes
          </p>

          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl lg:text-5xl">
            Equipo digital listo para fortalecer la operación
          </h2>

          <p className="mt-6 text-lg leading-8 text-white/68">
            Esta sección representa áreas estratégicas que pueden evolucionar
            hacia atención automatizada, seguimiento inteligente, organización
            documental y mejora comercial.
          </p>

          <a
            href="#contacto"
            className="mt-8 inline-flex items-center gap-2 rounded-2xl border border-orange-300/40 bg-orange-400/15 px-5 py-3 font-medium text-orange-200 transition hover:bg-orange-400/25"
          >
            Conocer más
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {agents.map((agent) => (
            <div
              key={agent.deity}
              className="rounded-[1.5rem] border border-white/10 bg-white/10 p-5 backdrop-blur-sm"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold text-white">
                    {agent.deity}
                  </p>
                </div>

                <div className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-orange-300">
                  {agent.assignment}
                </div>
              </div>

              <p className="leading-7 text-white/75">{agent.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}