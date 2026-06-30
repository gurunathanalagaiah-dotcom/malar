"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-premium-red to-primary overflow-hidden">
      {/* Golden top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-yellow-400 to-accent" />

      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="section-padding relative z-10 py-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <div className="text-5xl mb-4">🌸</div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              மலர் ஆன்லைன் பதிவு மையம்
            </h3>
            <p className="text-white/80 text-lg">
              கனிஷ்கா கட்டுமானம் (ம) அமைப்பு சாரா தொழிலாளர்கள் நலச் சங்கம்
            </p>
          </motion.div>

          {/* Registration & Phone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap justify-center gap-6 mb-8"
          >
            <div className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <span className="text-white/70 text-sm">பதிவு எண்</span>
              <span className="text-white font-bold ml-2">159/VPM</span>
            </div>
            <a
              href="tel:9150086906"
              className="flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-white/20 transition-colors"
            >
              <Phone className="w-4 h-4 text-accent" />
              <span className="text-white font-bold">91500 86906</span>
            </a>
          </motion.div>

          {/* Leader */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <p className="text-white/60 text-sm">தலைவர்</p>
            <p className="text-white font-bold text-lg">P. முத்து முனீஸ்</p>
            <p className="text-white/70 text-sm">தென்காசி மாவட்ட தலைவர்</p>
          </motion.div>

          {/* Divider */}
          <div className="w-full max-w-md mx-auto h-px bg-gradient-to-r from-transparent via-white/30 to-transparent mb-8" />

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-1 text-white/60 text-sm"
          >
            <span>© 2025 கனிஷ்கா கட்டுமானம் நலச் சங்கம்</span>
            <svg className="w-3 h-3 text-accent fill-accent" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
