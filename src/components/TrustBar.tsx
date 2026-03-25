import React from "react";

export default function TrustBar() {
  const partners = [
    { name: "VERTIV", type: "Partner" },
    { name: "STULZ", type: "Partner" },
    { name: "ISO 9001", type: "Certificación" },
    { name: "COFEPRIS (Cumplimiento NOM-059)", type: "Normativa" },
  ];

  return (
    <section className="bg-[#F8FAFC] border-b border-slate-200 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-6 md:mb-0 md:mr-10 text-center md:text-left flex-shrink-0">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-widest">
              Partners Tecnológicos
              <br /> y Certificaciones:
            </h3>
          </div>
          
          <div className="flex flex-wrap justify-center md:justify-end items-center gap-8 md:gap-16 w-full opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {partners.map((partner, index) => (
              <div key={index} className="flex flex-col items-center">
                <span className="text-xl md:text-2xl font-black text-slate-800 tracking-tighter">
                  {partner.name}
                </span>
                <span className="text-[10px] text-slate-400 font-medium uppercase mt-1">
                  {partner.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
