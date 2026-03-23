"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="servicios" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
      >
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300/85">
            Servicios
          </p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            Soluciones para una operación más clara
          </h2>
        </div>

        <p className="max-w-2xl text-white/62">
          Presentamos nuestros servicios de forma clara y profesional para que
          cada cliente identifique rápidamente la solución que necesita.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-[1.75rem] border border-white/10 bg-white/10 p-6 backdrop-blur-sm transition hover:-translate-y-1 hover:border-sky-300/40 hover:bg-white/[0.08]"
            >
              <div className="mb-5 inline-flex rounded-2xl border border-white/10 bg-black/20 p-3">
                <Icon className="h-6 w-6 text-orange-300" />
              </div>

              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="mt-3 leading-7 text-white/62">
                {service.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}