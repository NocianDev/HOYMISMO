"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function Advantage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-sky-400/15 via-white/5 to-orange-400/15 p-8 lg:p-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300/85">
              Ventaja
            </p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
              Una operación más clara, rápida y confiable
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-white/68">
              En HOY MISMO no solo nos enfocamos en mover mercancía, sino en
              brindar una experiencia más ordenada, transparente y eficiente.
              Combinamos atención directa, procesos claros y una estructura
              preparada para evolucionar hacia soluciones más avanzadas.
            </p>
          </div>

          <div className="grid gap-3 text-sm text-white/75">
            {[
              "Atención directa y personalizada",
              "Procesos claros y organizados",
              "Mayor visibilidad en cada envío",
              "Preparados para crecimiento digital",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3"
              >
                <CheckCircle2 className="h-5 w-5 text-orange-300" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}