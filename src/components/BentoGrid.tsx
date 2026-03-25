"use client";

import { motion } from "framer-motion";
import { Server, Stethoscope, Package, ThermometerSnowflake } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    title: "Data Centers & Edge Computing",
    description: "Optimización de PUE y resiliencia para cuartos de servidores enfriados por aire (DX) y áreas de soporte UPS.",
    icon: Server,
    image: "/scraped_assets/a,H,R,0,c,H,M,6,L,y_panel.jpg",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Cuartos Limpios (Pharma & Medical)",
    description: "Arquitectura sanitaria y filtración HEPA para cumplimiento estricto de ISO 14644 y NOM-059.",
    icon: Stethoscope,
    image: "/scraped_assets/a,H,R,0,c,H,M,6,L,y_farmaceuticos.jpg",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Logística y CEDIS de Alto Valor",
    description: "Control exacto de temperatura y humedad para protección de inventario farmacéutico y retail masivo.",
    icon: Package,
    image: "/scraped_assets/a,H,R,0,c,H,M,6,L,y_cedis.jpg",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Alimentos de Manejo Especial",
    description: "Mitigación de humedad para polvos, prevención de condensación e inocuidad alimentaria.",
    icon: ThermometerSnowflake,
    image: "/scraped_assets/a,H,R,0,c,H,M,6,L,y_frutas-verduras.jpg",
    className: "md:col-span-2 md:row-span-1",
  },
];

export default function BentoGrid() {
  return (
    <section className="py-24 bg-white" id="especialidades">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-[#06B6D4] font-bold tracking-wide uppercase text-sm mb-3">Nuestras Especialidades</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-[#0B1E36] tracking-tight">
            Ingeniería Especializada por Sector
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-3 gap-6 auto-rows-[200px]">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={cn(
                "group relative overflow-hidden rounded-2xl p-8 border border-slate-700 hover:border-[#06B6D4] hover:shadow-[0_8px_30px_rgba(6,182,212,0.15)] transition-all duration-300 flex flex-col justify-between cursor-pointer text-white",
                feature.className
              )}
            >
              {/* Background Image with Overlay */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url('${feature.image}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E36] via-[#0B1E36]/90 to-[#0B1E36]/60 transition-opacity duration-300 z-0" />
              <div className="absolute inset-0 bg-[#06B6D4]/0 group-hover:bg-[#06B6D4]/10 transition-colors duration-300 z-0" />
              
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <div className="bg-[#0B1E36] w-12 h-12 rounded-lg shadow-sm flex items-center justify-center mb-6 border border-white/10 group-hover:border-[#06B6D4]/50 group-hover:scale-110 transition-all duration-300">
                    <feature.icon className="w-6 h-6 text-[#06B6D4] group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-3 text-shadow-sm">{feature.title}</h4>
                </div>
                <p className="text-slate-200 font-medium leading-relaxed drop-shadow-md">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
