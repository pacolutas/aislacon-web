"use client";

import { motion } from "framer-motion";
import { ChevronRight, ShieldCheck } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-12 overflow-hidden bg-[#0A1628]">
      {/* Background Video/Gradient */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/scraped_assets/a,H,R,0,c,H,M,6,L,y_grupo-aislacon.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E36] via-[#0B1E36]/90 to-transparent z-10" />
        <div className="absolute inset-0 bg-[#0B1E36]/40 z-10 mix-blend-multiply" />
        {/* Abstract tech grid overlay */}
        <div className="absolute inset-0 z-10 opacity-20" 
             style={{ backgroundImage: 'radial-gradient(#06B6D4 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8"
          >
            <ShieldCheck className="w-4 h-4 text-[#06B6D4]" />
            <span className="text-sm font-medium text-slate-300 tracking-wide uppercase">
              34 Años Protegiendo la Infraestructura Crítica de México
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight mb-8"
          >
            Ingeniería Constructiva y Climatización de Precisión para{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06B6D4] to-blue-400">
              Operaciones que No Pueden Fallar.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-300 mb-10 max-w-3xl leading-relaxed"
          >
            Desde el diseño del envolvente térmico hasta la integración HVAC.
            Garantizamos continuidad operativa (Uptime), cumplimiento normativo (NOM/ISO) y máxima eficiencia energética.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <button className="group flex items-center justify-center bg-[#06B6D4] hover:bg-[#0596b1] text-white px-8 py-4 rounded-sm font-bold text-lg transition-all shadow-[0_4px_20px_rgba(6,182,212,0.3)] hover:shadow-[0_4px_25px_rgba(6,182,212,0.5)]">
              Explorar Soluciones por Industria
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="flex items-center justify-center bg-transparent border-2 border-slate-600 hover:border-slate-400 text-white px-8 py-4 rounded-sm font-bold text-lg transition-colors">
              Hablar con un Ingeniero
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
