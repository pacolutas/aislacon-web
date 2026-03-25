import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#050D18] text-slate-400 border-t border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-sm">
        <div className="flex flex-col items-center md:items-start mb-6 md:mb-0">
          <div className="flex items-center mb-4">
            <img 
              src="/scraped_assets/a,H,R,0,c,H,M,6,L,y_aislacon_bco.png" 
              alt="AISLACON Logo" 
              className="h-8 md:h-10 w-auto object-contain opacity-80"
            />
          </div>
          <p>© {new Date().getFullYear()} Grupo Aislacon. Monterrey, México.</p>
        </div>
        
        <div className="flex space-x-6">
          <a href="#" className="hover:text-white transition-colors">Aviso de Privacidad</a>
          <a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a>
          <a href="#" className="hover:text-white transition-colors">Portal de Proveedores</a>
        </div>
      </div>
    </footer>
  );
}
