"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileText, Calendar } from "lucide-react";

export default function LeadMagnet() {
  return (
    <section className="bg-[#0b1e36] text-white py-24 relative overflow-hidden">
      {/* Background Technical Grid & Gradients */}
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiLz4KPHBhdGggZD0iTTAgNDBoNDBWMEgweiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjEiIG9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')]" />
      <div className="absolute -top-[30%] -left-[10%] w-[50%] h-[150%] bg-[#06B6D4]/10 rounded-full blur-[120px]" />
      <div className="absolute -top-[30%] -right-[10%] w-[50%] h-[150%] bg-[#082a4d]/50 rounded-full blur-[120px]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="inline-flex items-center justify-center space-x-2 bg-red-500/10 border border-red-500/20 rounded-full px-5 py-2 mb-8 text-sm font-medium text-red-400 uppercase tracking-widest">
            Alerta Operativa
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">
            ¿El <span className="text-[#06B6D4]">60%</span> de los fallos operativos provienen del ambiente. Está su infraestructura en riesgo?
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Descargue nuestro checklist técnico de evaluación de instalaciones críticas o agende una revisión de planos con nuestra firma de ingeniería.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl mx-auto max-w-4xl"
        >
          <form className="flex flex-col md:flex-row gap-4 items-center">
            <input
              type="text"
              placeholder="Nombre Completo"
              className="w-full md:w-auto flex-1 bg-slate-800/80 border border-slate-700 text-white placeholder:text-slate-400 px-5 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#06B6D4] transition-all"
              required
            />
            <input
              type="email"
              placeholder="Correo Corporativo"
              className="w-full md:w-auto flex-1 bg-slate-800/80 border border-slate-700 text-white placeholder:text-slate-400 px-5 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#06B6D4] transition-all"
              required
            />
            <div className="w-full md:w-auto flex-1 relative">
              <select
                className="w-full appearance-none bg-slate-800/80 border border-slate-700 text-white px-5 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#06B6D4] transition-all"
                required
                defaultValue=""
              >
                <option value="" disabled className="text-slate-400">Seleccione su Industria</option>
                <option value="data-center">Data Center / IT</option>
                <option value="pharma">Farmacéutica / Grado Médico</option>
                <option value="logistics">Logística y CEDIS</option>
                <option value="food">Alimentos de Manejo Especial</option>
                <option value="other">Industrial / Otros</option>
              </select>
            </div>
          </form>
          
          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
            <button className="flex items-center justify-center w-full sm:w-auto bg-[#06B6D4] hover:bg-[#0596b1] text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-[0_4px_20px_rgba(6,182,212,0.3)] hover:shadow-[0_4px_25px_rgba(6,182,212,0.5)]">
              <FileText className="w-5 h-5 mr-2" />
              Descargar Checklist
            </button>
            <button className="flex items-center justify-center w-full sm:w-auto bg-transparent border-2 border-slate-600 hover:border-slate-400 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors">
              <Calendar className="w-5 h-5 mr-2" />
              Agendar Revisión
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
