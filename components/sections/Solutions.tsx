"use client";

import { motion } from "framer-motion";
import { solutions } from "@/lib/data";

export default function Solutions() {
  return (
    <section id="proyectos" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <p className="text-sm uppercase tracking-[0.3em] text-sky-300/85">
          Soluciones
        </p>
        <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
          Casos comunes que resolvemos
        </h2>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        {solutions.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            className="rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.04] p-6"
          >
            <div className="mb-5 inline-flex rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/55">
              Caso {String(index + 1).padStart(2, "0")}
            </div>

            <h3 className="text-2xl font-semibold">{project.title}</h3>

            <div className="mt-6 space-y-5 text-sm leading-7 text-white/65">
              <div>
                <p className="mb-1 font-medium text-white">Problema</p>
                <p>{project.problem}</p>
              </div>

              <div>
                <p className="mb-1 font-medium text-white">Solución</p>
                <p>{project.solution}</p>
              </div>

              <div>
                <p className="mb-1 font-medium text-white">Resultado</p>
                <p>{project.result}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}