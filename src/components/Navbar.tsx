"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Misión Crítica & Data Centers", href: "#" },
    { name: "Logística y CEDIS", href: "#" },
    { name: "Cuartos Limpios (Farma/Médico)", href: "#" },
    { name: "Alimentos Especiales", href: "#" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled
          ? "bg-[#0B1E36]/95 backdrop-blur-md shadow-md py-4"
          : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <img 
              src="/scraped_assets/a,H,R,0,c,H,M,6,L,y_aislacon_bco.png" 
              alt="AISLACON Logo" 
              className="h-8 md:h-10 w-auto object-contain"
            />
            <span className="text-[#06B6D4] font-medium text-lg ml-3 hidden sm:inline-block border-l border-white/20 pl-3">
              Aislamientos Constructivos
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-200 hover:text-[#06B6D4] transition-colors text-sm font-medium"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-[#06B6D4] hover:bg-[#0596b1] text-white px-6 py-2.5 rounded-sm font-semibold text-sm transition-colors shadow-[0_0_15px_rgba(6,182,212,0.3)]">
              Solicitar Assessment Técnico
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white hover:text-[#06B6D4] focus:outline-none"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B1E36] absolute top-full w-full border-t border-white/10 shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-3 text-base font-medium text-slate-200 hover:text-[#06B6D4] hover:bg-white/5 rounded-md"
              >
                {link.name}
              </a>
            ))}
            <button className="w-full mt-4 bg-[#06B6D4] hover:bg-[#0596b1] text-white px-6 py-3 rounded-sm font-semibold text-base transition-colors">
              Solicitar Assessment Técnico
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
