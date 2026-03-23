"use client";

import { motion } from "framer-motion";
import { Mail, MessageCircle, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section id="contacto" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="rounded-[2rem] border border-white/10 bg-white/10 p-8 backdrop-blur-xl lg:p-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300/85">
              Contacto
            </p>

            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
              Solicita información o cotiza tu envío
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/68">
              Estamos listos para ayudarte a mover tu mercancía de forma
              eficiente. Contáctanos y recibe atención rápida para resolver tus
              necesidades logísticas.
            </p>

            <p className="mt-6 text-sm text-orange-300">
              Tu mercancía no solo se mueve, se gestiona con control, claridad y
              confianza.
            </p>
          </div>

          <div className="grid gap-4">
            <a
              href="https://wa.me/520000000000"
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/20 p-5 transition hover:border-sky-300/30 hover:bg-black/30"
            >
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                <MessageCircle className="h-5 w-5 text-sky-300" />
              </div>
              <div>
                <p className="text-sm text-white/50">Contáctanos por WhatsApp</p>
                <p className="font-medium text-white">Respuesta rápida</p>
              </div>
            </a>

            <a
              href="mailto:contacto@hoymismo.com"
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/20 p-5 transition hover:border-sky-300/30 hover:bg-black/30"
            >
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                <Mail className="h-5 w-5 text-orange-300" />
              </div>
              <div>
                <p className="text-sm text-white/50">Envíanos un correo</p>
                <p className="font-medium text-white">
                  Atención personalizada
                </p>
              </div>
            </a>

            <a
              href="tel:+520000000000"
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/20 p-5 transition hover:border-sky-300/30 hover:bg-black/30"
            >
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                <Phone className="h-5 w-5 text-cyan-300" />
              </div>
              <div>
                <p className="text-sm text-white/50">Llámanos directamente</p>
                <p className="font-medium text-white">
                  Atención bajo horario comercial
                </p>
              </div>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}