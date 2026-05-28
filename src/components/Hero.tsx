import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Eye, ShieldCheck, Sparkles, ShoppingBag, Palette, Compass, ArrowRight, Hourglass } from "lucide-react";
import { PHONE_NAME, PHONE_TAGLINE, PHONE_SUBTITLE, PHONE_COLORS, PHONE_COLORS as colors } from "../data";
import { PhoneColor } from "../types";

interface HeroProps {
  onPreOrderClick: () => void;
}

export default function Hero({ onPreOrderClick }: HeroProps) {
  const [selectedColor, setSelectedColor] = useState<PhoneColor>(colors[0]);
  const [timeLeft, setTimeLeft] = useState({
    dias: 18,
    horas: 14,
    minutos: 39,
    segundos: 52,
  });

  // Release countdown effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.segundos > 0) {
          return { ...prev, segundos: prev.segundos - 1 };
        } else if (prev.minutos > 0) {
          return { ...prev, minutos: prev.minutos - 1, segundos: 59 };
        } else if (prev.horas > 0) {
          return { ...prev, horas: prev.horas - 1, minutos: 59, segundos: 59 };
        } else if (prev.dias > 0) {
          return { ...prev, dias: prev.dias - 1, horas: 23, minutos: 59, segundos: 59 };
        }
        clearInterval(timer);
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden bg-zinc-950 text-white">
      {/* Dynamic Background Colored Aura matching selected swatch */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[40%] -left-[30%] w-[100%] h-[120%] rounded-full bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent blur-3xl opacity-60" />
        <div className="absolute -bottom-[20%] -right-[20%] w-[90%] h-[100%] rounded-full bg-gradient-to-tr from-cyan-500/5 via-teal-500/5 to-transparent blur-3xl opacity-60" />
        
        {/* Color Switcher Neon Backlight Glow */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[45%] w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] rounded-full blur-[130px] opacity-25 transition-all duration-1000"
          style={{ 
            background: `radial-gradient(circle, ${selectedColor.hex} 0%, rgba(0,0,0,0) 70%)` 
          }}
        />
        
        {/* Subtle grid accent */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f2333_1px,transparent_1px),linear-gradient(to_bottom,#1f1f2333_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Visual Phone Representation (Column 1 to 6 on lg) */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center order-2 lg:order-1">
            <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
              
              {/* Spinning Tech Orbit Rings */}
              <div className="absolute inset-0 flex items-center justify-center animate-[spin_40s_linear_infinite] opacity-40">
                <div className="w-[105%] h-[105%] rounded-full border border-dashed border-zinc-700/60" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center animate-[spin_25s_linear_infinite_reverse] opacity-20">
                <div className="w-[85%] h-[85%] rounded-full border border-zinc-800" />
              </div>
              
              {/* Floating Frame holding the masterpiece AI image we generated */}
              <motion.div 
                key={selectedColor.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative z-10 w-[94%] aspect-[16/9] md:w-full rounded-3xl bg-zinc-900/40 border border-zinc-800/10 p-2 shadow-2xl overflow-hidden backdrop-blur-md group"
              >
                {/* Visual Glass Reflect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
                
                <img
                  src="/src/assets/images/smartphone_hero_1780006161568.png"
                  alt={`Smartphone ${PHONE_NAME} - Visualização Premium`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-2xl filter brightness-95 contrast-105"
                />

                {/* Simulated AR Swatch overlay tag */}
                <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-950/80 border border-zinc-800 backdrop-blur-sm shadow-md text-xs font-mono">
                  <Palette className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Edição: {selectedColor.name}</span>
                </div>
              </motion.div>

              {/* Specs Badge Overlay */}
              <div className="absolute -top-4 -right-4 bg-zinc-900/95 border border-zinc-800 rounded-2xl px-4 py-3 shadow-xl backdrop-blur-md flex items-center gap-3 animate-bounce">
                <div className="p-2 rounded-lg bg-emerald-500/10">
                  <Cpu className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <div className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">Chip Neural</div>
                  <div className="text-xs font-bold font-sans text-white">G1 Extreme 2nm</div>
                </div>
              </div>

              {/* Spec 2: Titanium Weight Gauge */}
              <div className="absolute -bottom-4 -left-4 bg-zinc-900/95 border border-zinc-800 rounded-2xl px-4 py-3 shadow-xl backdrop-blur-md flex items-center gap-3">
                <div className="p-2 rounded-lg bg-cyan-500/10">
                  <Compass className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <div className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">Peso Leve</div>
                  <div className="text-xs font-bold font-sans text-white">Grau 5 Aerospace (189g)</div>
                </div>
              </div>
            </div>

            {/* Premium Swatch Color Picker Selector */}
            <div id="colors" className="mt-12 w-full max-w-sm text-center">
              <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">Escolha o seu acabamento</span>
              <div className="mt-3 flex items-center justify-center gap-3">
                {PHONE_COLORS.map((item) => {
                  const isActive = selectedColor.id === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setSelectedColor(item)}
                      className={`relative w-10 h-10 rounded-full flex items-center justify-center p-1 transition-all focus:outline-none cursor-pointer ${
                        isActive ? "scale-110 ring-2 ring-white" : "hover:scale-105 ring-1 ring-zinc-800"
                      }`}
                      style={{ backgroundColor: item.hex }}
                      title={item.name}
                    >
                      {isActive && (
                        <div className="w-2.5 h-2.5 rounded-full bg-white mix-blend-difference" />
                      )}
                    </button>
                  );
                })}
              </div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedColor.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                  className="mt-3 text-sm text-zinc-400"
                >
                  <p className="font-semibold text-zinc-200">{selectedColor.name}</p>
                  <p className="text-xs mt-1 text-zinc-500 max-w-xs mx-auto leading-relaxed">{selectedColor.description}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Copy Writing details (Column 7 to 12 on lg) */}
          <div className="lg:col-span-6 flex flex-col gap-6 lg:pl-6 order-1 lg:order-2">
            
            {/* Launching Hype Tag */}
            <div className="inline-flex self-start items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs font-mono tracking-wider text-emerald-400 uppercase">PRÉ-VENDA OFICIAL ATIVA</span>
            </div>

            {/* Catchy Main Title */}
            <div className="flex flex-col gap-3">
              <h1 className="text-5xl md:text-6xl font-sans font-extrabold tracking-tight leading-none text-white">
                O Novo <span className="bg-gradient-to-r from-cyan-400 via-rose-400 to-amber-400 bg-clip-text text-transparent">{PHONE_NAME}</span>
              </h1>
              <p className="text-lg md:text-xl font-medium text-zinc-300">
                {PHONE_TAGLINE}
              </p>
            </div>

            {/* Description */}
            <p className="text-base text-zinc-400 leading-relaxed max-w-xl">
              {PHONE_SUBTITLE}
            </p>

            {/* Visual Specs Icons Row */}
            <div className="grid grid-cols-3 gap-4 border-y border-zinc-900 py-6">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5 text-zinc-400 text-xs">
                  <Eye className="w-4 h-4 text-cyan-400" />
                  <span>Tela Nano-OLED</span>
                </div>
                <span className="text-lg font-bold font-sans">180Hz Super</span>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5 text-zinc-400 text-xs">
                  <Palette className="w-4 h-4 text-rose-400" />
                  <span>Câmera Principal</span>
                </div>
                <span className="text-lg font-bold font-sans">150 Megapixels</span>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5 text-zinc-400 text-xs">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>Estrutura</span>
                </div>
                <span className="text-lg font-bold font-sans">Titânio Aero</span>
              </div>
            </div>

            {/* Interactive countdown clock */}
            <div className="bg-zinc-900/50 border border-zinc-900 rounded-2xl p-4 max-w-lg">
              <div className="flex items-center gap-2 mb-3 text-xs font-mono text-zinc-500 uppercase">
                <Hourglass className="w-4 h-4 text-amber-500 animate-spin" />
                <span>Expiração do Preço de Lançamento em:</span>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-center flex-1 py-1.5 bg-zinc-950/80 rounded-xl border border-zinc-900">
                  <span className="text-2xl font-bold text-white font-mono">{timeLeft.dias}</span>
                  <span className="text-[9px] uppercase tracking-widest text-zinc-500">Dias</span>
                </div>
                <div className="flex flex-col items-center flex-1 py-1.5 bg-zinc-950/80 rounded-xl border border-zinc-900">
                  <span className="text-2xl font-bold text-white font-mono">{timeLeft.horas.toString().padStart(2, "0")}</span>
                  <span className="text-[9px] uppercase tracking-widest text-zinc-500">Horas</span>
                </div>
                <div className="flex flex-col items-center flex-1 py-1.5 bg-zinc-950/80 rounded-xl border border-zinc-900">
                  <span className="text-2xl font-bold text-white font-mono">{timeLeft.minutos.toString().padStart(2, "0")}</span>
                  <span className="text-[9px] uppercase tracking-widest text-zinc-500">Mins</span>
                </div>
                <div className="flex flex-col items-center flex-1 py-1.5 bg-zinc-950/80 rounded-xl border border-zinc-900">
                  <span className="text-2xl font-bold text-emerald-400 font-mono">{timeLeft.segundos.toString().padStart(2, "0")}</span>
                  <span className="text-[9px] uppercase tracking-widest text-zinc-500">Segs</span>
                </div>
              </div>
            </div>

            {/* Button call out */}
            <div className="flex flex-col sm:flex-row gap-4 mt-2">
              <button
                onClick={onPreOrderClick}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white text-zinc-950 font-bold text-sm tracking-wide shadow-xl hover:bg-zinc-100 transition-all select-none active:scale-95 cursor-pointer"
              >
                <ShoppingBag className="w-4.5 h-4.5 text-rose-500" />
                Reservar Meu AÉRON X
                <ArrowRight className="w-4.5 h-4.5 ml-1 text-zinc-600" />
              </button>
              
              <button
                onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-zinc-900 text-zinc-300 hover:text-white hover:bg-zinc-850 border border-zinc-800 font-medium text-sm transition-all cursor-pointer"
              >
                Conhecer Tecnologias
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
