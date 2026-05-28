import { useState } from "react";
import { Camera, Sliders, RefreshCw, Sparkles, Filter, Maximize, Crop } from "lucide-react";

interface LensMode {
  id: string;
  name: string;
  description: string;
  cssStyle: string;
  exposure: number;
  saturation: number;
  blur: number;
}

const SHUTTER_MODES: LensMode[] = [
  {
    id: "raw",
    name: "AÉRON RAW Pro",
    description: "Cores autênticas, sem processamento artificial e alcance dinâmico de 16-bits para edição posterior.",
    cssStyle: "",
    exposure: 100,
    saturation: 100,
    blur: 0,
  },
  {
    id: "night",
    name: "Noturno Extremo 4.0",
    description: "Multi-exposição com IA local que eleva a iluminação em até 400% mantendo nitidez absoluta.",
    cssStyle: "brightness-125 contrast-110 saturate-110 hue-rotate-[5deg]",
    exposure: 135,
    saturation: 110,
    blur: 0,
  },
  {
    id: "space",
    name: "Astrofotografia",
    description: "Alinhamento orbital automático e longa exposição simulada para capturar galáxias e constelações.",
    cssStyle: "brightness-110 contrast-135 saturate-125 saturate-150 hue-rotate-[#10deg] shadow-blue-500",
    exposure: 110,
    saturation: 140,
    blur: 0,
  },
  {
    id: "cinema",
    name: "Fita Analógica (35mm)",
    description: "Colorimetria cinematográfica nostálgica com pretos levemente lavados e tons quentes orgânicos.",
    cssStyle: "sepia-[25%] contrast-95 saturate-[85%] brightness-105",
    exposure: 105,
    saturation: 85,
    blur: 1,
  },
  {
    id: "macro",
    name: "Macro Magnificado 5x",
    description: "Aproveita o sensor de refração infinita para aproximar objetos a 1.2cm com desfoque de fundo extremo.",
    cssStyle: "contrast-115 saturate-105 brightness-100",
    exposure: 100,
    saturation: 105,
    blur: 6, // Focus blur simulated
  }
];

export default function CameraShowcase() {
  const [activeMode, setActiveMode] = useState<LensMode>(SHUTTER_MODES[0]);
  const [exposureSlider, setExposureSlider] = useState<number>(100);
  const [saturationSlider, setSaturationSlider] = useState<number>(100);
  const [blurSlider, setBlurSlider] = useState<number>(0);

  const resetControls = () => {
    setExposureSlider(activeMode.exposure);
    setSaturationSlider(activeMode.saturation);
    setBlurSlider(activeMode.blur);
  };

  const handleModeChange = (mode: LensMode) => {
    setActiveMode(mode);
    setExposureSlider(mode.exposure);
    setSaturationSlider(mode.saturation);
    setBlurSlider(mode.blur);
  };

  // Computes the CSS filters directly linked to sliders + active lens modes
  const getFilterStyle = () => {
    const brightnessVal = exposureSlider / 100;
    const saturationVal = saturationSlider / 100;
    
    // Base filters
    let filterString = `brightness(${brightnessVal}) saturate(${saturationVal})`;
    
    // Add additional filters based on Mode preset
    if (activeMode.id === "night") {
      filterString += ` contrast(1.15) hue-rotate(6deg)`;
    } else if (activeMode.id === "space") {
      filterString += ` contrast(1.3) hue-rotate(12deg)`;
    } else if (activeMode.id === "cinema") {
      filterString += ` sepia(0.2) contrast(0.95)`;
    } else if (activeMode.id === "macro") {
      filterString += ` contrast(1.1) `;
    }

    return filterString;
  };

  // Outer blur to simulate selective macro focus depth-of-field
  const activeBlurClass = blurSlider > 0 ? "scale-105" : "scale-100";

  return (
    <section id="camera" className="py-24 bg-zinc-950 border-t border-zinc-900 relative overflow-hidden">
      
      {/* Background colored blur rings */}
      <div className="absolute top-[30%] right-[10%] w-[500px] h-[500px] rounded-full bg-rose-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[5%] w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-rose-400 tracking-wider">
            <Camera className="w-3.5 h-3.5" />
            <span>SISTEMA ÓPTICO DE REFRAÇÃO INFINITA</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-sans font-bold text-white tracking-tight">
            Seus olhos merecem o infinito.
          </h2>
          <p className="text-base text-zinc-400 mt-2">
            Apresentamos um sensor óptico gigante empilhado de 1/0.92&quot; que capta a luz de forma tridimensional, entregando fidelidade cromática equiparável a sistemas de cinema profissional.
          </p>
        </div>

        {/* Dashboard layout - visual rendering is left, tools controls on the right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* COLUMN LEFT: Live interactive picture preview viewport */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex items-center justify-between px-2 text-zinc-400">
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
                <span className="text-zinc-300 font-bold uppercase tracking-wider">VISUALIZADOR EM TEMPO REAL [AÉRON-VIEW]</span>
              </div>
              <div className="text-xs font-sans">
                Sensor: <span className="text-white font-mono">150MP Ultra-Dynamic</span>
              </div>
            </div>

            {/* Simulated viewfinder area */}
            <div className="relative aspect-square md:aspect-[4/3] rounded-3xl bg-zinc-900 border border-zinc-850 overflow-hidden shadow-2xl flex items-center justify-center p-1 group">
              
              {/* Corner focus reticle elements mimicking a professional camera viewfinder */}
              <div className="absolute top-6 left-6 w-5 h-5 border-t-2 border-l-2 border-white/60 pointer-events-none z-20" />
              <div className="absolute top-6 right-6 w-5 h-5 border-t-2 border-r-2 border-white/60 pointer-events-none z-20" />
              <div className="absolute bottom-6 left-6 w-5 h-5 border-b-2 border-l-2 border-white/60 pointer-events-none z-20" />
              <div className="absolute bottom-6 right-6 w-5 h-5 border-b-2 border-r-2 border-white/60 pointer-events-none z-20" />
              
              {/* Center focus area circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 border border-white/30 rounded-full flex items-center justify-center pointer-events-none z-20 animate-pulse">
                <div className="w-1.5 h-1.5 bg-rose-500 rounded-full" />
              </div>

              {/* The high-fidelity camera asset we generated */}
              <div className={`w-full h-full rounded-2xl overflow-hidden relative ${activeBlurClass} transition-transform duration-500`}>
                
                {/* CSS blur filter container overlay for macro simulation */}
                {blurSlider > 0 && (
                  <div 
                    className="absolute inset-0 z-10 pointer-events-none backdrop-blur-md transition-all duration-300"
                    style={{ 
                      maskImage: "radial-gradient(circle, transparent 40%, black 100%)",
                      WebkitMaskImage: "radial-gradient(circle, transparent 40%, black 100%)",
                      backdropFilter: `blur(${blurSlider}px)`
                    }}
                  />
                )}

                <img
                  src="/src/assets/images/smartphone_camera_1780006180252.png"
                  alt="AÉRON SENSOR PHOTO SIMULATOR"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-all duration-300 select-none"
                  style={{ filter: getFilterStyle() }}
                />
              </div>

              {/* Technical active overlay bar */}
              <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between px-4 py-2 bg-black/75 backdrop-blur-md rounded-xl border border-zinc-800 text-[10px] font-mono tracking-widest text-zinc-400">
                <div className="flex items-center gap-1.5">
                  <span className="text-white">F/1.4</span>
                  <span>|</span>
                  <span>ISO {Math.round(exposureSlider * 4)}</span>
                  <span>|</span>
                  <span>{activeMode.name}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-rose-500 font-bold">RAW-M</span>
                  <span>16-BIT</span>
                </div>
              </div>

            </div>
          </div>

          {/* COLUMN RIGHT: Interactivity controls dashboard */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            
            {/* LENS PRESETS CHOOSER */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-mono font-bold tracking-wider uppercase text-zinc-400">Modos de Obturação</span>
                </div>
                <button 
                  onClick={resetControls}
                  className="inline-flex items-center gap-1 text-[11px] text-zinc-500 hover:text-white transition-colors cursor-pointer font-mono"
                >
                  <RefreshCw className="w-3 h-3" />
                  Resetar Níveis
                </button>
              </div>

              <div className="flex flex-col gap-2.5">
                {SHUTTER_MODES.map((mode) => {
                  const isSelected = activeMode.id === mode.id;
                  return (
                    <button
                      key={mode.id}
                      onClick={() => handleModeChange(mode)}
                      className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${
                        isSelected 
                          ? "bg-gradient-to-r from-zinc-900 to-zinc-900 border-rose-500/40 text-white" 
                          : "bg-zinc-900/30 hover:bg-zinc-900/60 border-zinc-900 text-zinc-400"
                      }`}
                    >
                      <div>
                        <div className="text-sm font-bold flex items-center gap-2">
                          {isSelected && <span className="w-1.5 h-1.5 bg-rose-500 rounded-full" />}
                          <span className={isSelected ? "text-white" : "group-hover:text-zinc-200"}>{mode.name}</span>
                        </div>
                        <p className="text-xs text-zinc-500 mt-1 max-w-sm line-clamp-1">{mode.description}</p>
                      </div>
                      <span className="text-[10px] font-mono pr-1 text-zinc-600 group-hover:text-zinc-400 transition-colors">
                        {mode.id === "raw" ? "FLAT" : mode.id.toUpperCase()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* FINE SLIDER ADJUSTMENTS */}
            <div className="mt-8 bg-zinc-900/40 border border-zinc-900 rounded-3xl p-5 flex flex-col gap-5">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-rose-400" />
                <span className="text-xs font-mono font-bold tracking-wider uppercase text-zinc-400">Calibração Manual</span>
              </div>

              {/* Slider 1: Exposure */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-xs text-zinc-400">
                  <span>Exposição (Brilho do Obturador)</span>
                  <span className="text-white font-mono">{exposureSlider}%</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="180"
                  value={exposureSlider}
                  onChange={(e) => setExposureSlider(Number(e.target.value))}
                  className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-cyan-500 focus:outline-none"
                />
              </div>

              {/* Slider 2: Saturation */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-xs text-zinc-400">
                  <span>Saturação Cromática</span>
                  <span className="text-white font-mono">{saturationSlider}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="180"
                  value={saturationSlider}
                  onChange={(e) => setSaturationSlider(Number(e.target.value))}
                  className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-rose-500 focus:outline-none"
                />
              </div>

              {/* Slider 3: Bokeh blur simulation */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-xs text-zinc-400">
                  <span>Profundidade (Desfoque de Fundo)</span>
                  <span className="text-white font-mono">
                    {blurSlider === 0 ? "Foco Total" : `${(blurSlider * 0.2).toFixed(1)}m Simulado`}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={blurSlider}
                  onChange={(e) => setBlurSlider(Number(e.target.value))}
                  className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-purple-500 focus:outline-none"
                />
              </div>

              <p className="text-[10px] text-zinc-500 leading-relaxed font-mono">
                * As modificações alteram dinamicamente a captação de fótons do chip Neural G1, otimizando o processamento antes do disparo real da foto.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
