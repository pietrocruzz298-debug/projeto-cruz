import { useState, useEffect } from "react";
import { Smartphone, Menu, X, Sparkles } from "lucide-react";
import { PHONE_NAME } from "../data";

interface HeaderProps {
  onPreOrderClick: () => void;
}

export default function Header({ onPreOrderClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-900 shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-rose-500 to-amber-500 p-[1px] shadow-lg shadow-cyan-500/10 group-hover:shadow-cyan-500/25 transition-all">
            <div className="w-full h-full bg-zinc-950 rounded-[11px] flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-white transition-transform group-hover:scale-110" />
            </div>
          </div>
          <div>
            <span className="font-sans font-bold text-lg tracking-wider text-white">
              {PHONE_NAME}
            </span>
            <span className="hidden sm:inline-block ml-1.5 px-1.5 py-0.5 text-[9px] font-mono tracking-widest text-cyan-400 bg-cyan-950/80 border border-cyan-800/30 rounded-full uppercase">
              REVOLUTION
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {["colors", "features", "camera", "specs", "compare", "faq"].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors capitalize cursor-pointer pb-0.5 relative group"
            >
              {item === "colors" ? "Cores" :
               item === "features" ? "Tecnologias" :
               item === "camera" ? "Câmera" :
               item === "specs" ? "Ficha Técnica" :
               item === "compare" ? "Comparativo" : "Perguntas"}
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-cyan-500 to-blue-500 transition-transform origin-left scale-x-0 group-hover:scale-x-100" />
            </button>
          ))}
        </nav>

        {/* Call to Action Trigger */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onPreOrderClick}
            className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-white rounded-full group bg-gradient-to-br from-cyan-500 via-rose-500 to-amber-500 hover:text-white dark:text-white focus:outline-none focus:ring-1 focus:ring-cyan-500 cursor-pointer shadow-lg shadow-rose-500/5 hover:shadow-cyan-500/20 transition-all duration-300 active:scale-95"
          >
            <span className="relative px-5 py-2 transition-all ease-in duration-75 bg-zinc-950 rounded-full group-hover:bg-opacity-0 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400 group-hover:text-white animate-pulse" />
              Garantir Pré-venda
            </span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-zinc-400 hover:text-white p-2 focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-zinc-950/95 border-b border-zinc-900 absolute top-full left-0 right-0 py-6 px-6 backdrop-blur-2xl flex flex-col gap-5 shadow-2xl animate-fade-in">
          {["colors", "features", "camera", "specs", "compare", "faq"].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="text-left text-lg font-medium text-zinc-300 hover:text-white transition-colors capitalize py-1"
            >
              {item === "colors" ? "🎨 Cores Exclusivas" :
               item === "features" ? "⚡ Recursos e Tecnologias" :
               item === "camera" ? "📸 Câmera Infinita" :
               item === "specs" ? "📋 Especificações" :
               item === "compare" ? "⚖️ Ficha Comparativa" : "❓ Dúvidas Frequentes"}
            </button>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onPreOrderClick();
            }}
            className="w-full text-center py-3 px-5 rounded-full bg-gradient-to-r from-cyan-500 via-rose-500 to-amber-500 text-white font-semibold text-sm shadow-md transition-all active:scale-95 mt-2"
          >
            Reservar AÉRON X
          </button>
        </div>
      )}
    </header>
  );
}
