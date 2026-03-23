"use client";

import { motion } from "framer-motion";

export default function Intro() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl"
      >
        <p className="text-sm uppercase tracking-[0.3em] text-sky-300/85">
          Enfoque
        </p>

        <h2 className="mt-4 text-3xl font-semibold sm:text-4xl lg:text-5xl">
          Más que logística, control y confianza en cada operación
        </h2>

        <p className="mt-6 text-lg leading-8 text-white/68">
          Sabemos que cada envío es importante. Por eso en HOY MISMO trabajamos
          con procesos claros, comunicación constante y soluciones adaptadas a
          cada cliente. Nuestro objetivo no es solo mover mercancía, sino darte
          visibilidad, orden y tranquilidad en todo momento.
        </p>
      </motion.div>
    </section>
  );
}