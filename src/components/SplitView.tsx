"use client";

import { motion } from "framer-motion";
import { XCircle, CheckCircle2 } from "lucide-react";

export default function SplitView() {
  return (
    <section className="py-24 bg-[#0A1628]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            El Diferenciador Injusto
          </h2>
          <p className="mt-4 text-slate-400 text-lg">
            Por qué las instalaciones más críticas confían en nosotros.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0 rounded-2xl overflow-hidden shadow-2xl">
          {/* Columna Izquierda - Tradicional (Rojo/Gris) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-slate-900/80 p-10 md:p-14 border-r border-slate-800"
          >
            <div className="flex items-center space-x-3 mb-8">
              <XCircle className="w-8 h-8 text-red-400/80" />
              <h3 className="text-2xl font-bold text-slate-300">El Riesgo Tradicional</h3>
            </div>
            
            <ul className="space-y-6">
              {[
                "Múltiples proveedores y contratistas descoordinados.",
                "Puentes térmicos y fallas en la integridad del envolvente.",
                "El contratista de panel aislante no se habla con el ingeniero de HVAC.",
                "Sobrecostos por re-trabajos y multas por incumplimiento normativo."
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-red-400/50 mt-2.5 mr-4" />
                  <span className="text-slate-400 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Columna Derecha - Ventaja Aislacon (Azul/Cyan) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-[#0B1E36] to-[#0d2a4c] p-10 md:p-14 border border-[#06B6D4]/20 relative overflow-hidden"
          >
            {/* Ambient Glow */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-[#06B6D4]/10 rounded-full blur-[80px]" />
            
            <div className="flex items-center space-x-3 mb-8 relative z-10">
              <CheckCircle2 className="w-8 h-8 text-[#06B6D4]" />
              <h3 className="text-2xl font-bold text-white">La Ventaja Aislacon</h3>
            </div>
            
            <ul className="space-y-6 relative z-10">
              {[
                "Solución Integral Llave en Mano. Un solo frente de responsabilidad.",
                "Diseñamos el envolvente aislante y calculamos la carga térmica en perfecta sinergia.",
                "Ingeniería de precisión que garantiza Zero Downtime.",
                "Reducción drástica de CAPEX inicial y OPEX operativo sostenido."
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#06B6D4] mt-2.5 mr-4 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                  <span className="text-slate-200 leading-relaxed font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
