import { useState } from "react";
import { Sparkles, Check, X, ShieldAlert, Award, ChevronRight, BarChart3 } from "lucide-react";
import { COMPARISON_DEVICES, PHONE_SPECS } from "../data";

export default function SpecsComparison() {
  const [highlightAdvantages, setHighlightAdvantages] = useState<boolean>(true);

  return (
    <section id="specs" className="py-24 bg-zinc-950 border-t border-zinc-900 relative">
      
      {/* Background decoration aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-cyan-400 tracking-wider">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>MÉTRICAS COMPARATIVAS</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-sans font-bold text-white tracking-tight">
            Transparência em foco.
          </h2>
          <p className="text-base text-zinc-400 mt-2">
            Compare honestamente o AÉRON X Max com os concorrentes de elite e decida com base em dados de engenharia puros.
          </p>
        </div>

        {/* SECTION 1: DETAILED TECHNICAL SHEET GRID */}
        <div className="mb-20">
          <h3 className="text-xl font-bold text-white mb-8 border-l-2 border-cyan-500 pl-3">
            Ficha Técnica Detalhada
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PHONE_SPECS.map((specCat, idx) => (
              <div 
                key={idx}
                className="p-6 bg-zinc-900/30 border border-zinc-900 rounded-3xl backdrop-blur-sm hover:border-zinc-800 transition-all flex flex-col gap-6"
              >
                <h4 className="text-md font-bold text-white tracking-wide border-b border-zinc-900 pb-3">
                  {specCat.category}
                </h4>

                <div className="flex flex-col gap-4">
                  {specCat.items.map((item, idItem) => (
                    <div key={idItem} className="flex flex-col gap-1 transition-all group">
                      <span className="text-xs text-zinc-500 group-hover:text-zinc-400 font-mono tracking-wide">
                        {item.label}
                      </span>
                      <span className={`text-sm ${
                        item.highlighted 
                          ? "text-cyan-400 font-semibold flex items-center gap-1.5" 
                          : "text-zinc-350"
                      }`}>
                        {item.highlighted && <Sparkles className="w-3.5 h-3.5 text-cyan-400" />}
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: INTERACTIVE FLAGSHIPS TABLE COMPARISON LIST */}
        <div id="compare" className="mt-24">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="text-xl font-bold text-white border-l-2 border-rose-500 pl-3">
                Comparativo Frente a Frente
              </h3>
              <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                Dados atualizados com base em benchmarks oficiais do mercado.
              </p>
            </div>
            
            {/* Action Switcher to highlight superiority points */}
            <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-850 p-2 rounded-2xl self-start">
              <span className="text-xs text-zinc-450 font-medium pl-2">Destacar Vantagens</span>
              <button
                onClick={() => setHighlightAdvantages(!highlightAdvantages)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                  highlightAdvantages ? "bg-emerald-500" : "bg-zinc-800"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    highlightAdvantages ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-zinc-900 bg-zinc-900/10 backdrop-blur-md">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-900 bg-zinc-950/60 font-mono text-xs tracking-wider text-zinc-400 uppercase">
                  <th className="p-5">Atributo</th>
                  {COMPARISON_DEVICES.map((dev, dIndex) => (
                    <th key={dIndex} className={`p-5 min-w-[200px] ${dev.isAero ? "text-cyan-400 font-bold" : ""}`}>
                      {dev.isAero && <span className="inline-block mr-1">👑</span>}
                      {dev.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900 text-sm">
                
                {/* Row: Screen */}
                <tr className="hover:bg-zinc-900/20 transition-colors">
                  <td className="p-5 text-zinc-500 font-mono text-xs uppercase font-medium">Painel & Frequência</td>
                  {COMPARISON_DEVICES.map((dev, i) => (
                    <td 
                      key={i} 
                      className={`p-5 font-normal ${
                        dev.isAero && highlightAdvantages 
                          ? "text-emerald-400 font-semibold bg-emerald-500/5" 
                          : "text-zinc-300"
                      }`}
                    >
                      {dev.screen}
                      {dev.isAero && highlightAdvantages && (
                        <span className="block text-[10px] text-emerald-500 font-mono mt-0.5">Taxa de Atualização Superior (180Hz) + Brilho de Pico de 4800 nits</span>
                      )}
                    </td>
                  ))}
                </tr>

                {/* Row: Camera */}
                <tr className="hover:bg-zinc-900/20 transition-colors">
                  <td className="p-5 text-zinc-500 font-mono text-xs uppercase font-medium">Módulo Óptico</td>
                  {COMPARISON_DEVICES.map((dev, i) => (
                    <td 
                      key={i} 
                      className={`p-5 font-normal ${
                        dev.isAero && highlightAdvantages 
                          ? "text-emerald-400 font-semibold bg-emerald-500/5" 
                          : "text-zinc-300"
                      }`}
                    >
                      {dev.camera}
                      {dev.isAero && highlightAdvantages && (
                        <span className="block text-[10px] text-emerald-500 font-mono mt-0.5">Sensor Gigante e Sistema de Refração Infinita contra flaring</span>
                      )}
                    </td>
                  ))}
                </tr>

                {/* Row: Processor */}
                <tr className="hover:bg-zinc-900/20 transition-colors">
                  <td className="p-5 text-zinc-500 font-mono text-xs uppercase font-medium">Nó do Processador (Chips)</td>
                  {COMPARISON_DEVICES.map((dev, i) => (
                    <td 
                      key={i} 
                      className={`p-5 font-normal ${
                        dev.isAero && highlightAdvantages 
                          ? "text-emerald-400 font-semibold bg-emerald-500/5" 
                          : "text-zinc-300"
                      }`}
                    >
                      {dev.processor}
                      {dev.isAero && highlightAdvantages && (
                        <span className="block text-[10px] text-emerald-500 font-mono mt-0.5">Primeiro do mundo em 2nm reais + IA avançada local</span>
                      )}
                    </td>
                  ))}
                </tr>

                {/* Row: Battery */}
                <tr className="hover:bg-zinc-900/20 transition-colors">
                  <td className="p-5 text-zinc-500 font-mono text-xs uppercase font-medium">Bateria & Recarga</td>
                  {COMPARISON_DEVICES.map((dev, i) => (
                    <td 
                      key={i} 
                      className={`p-5 font-normal ${
                        dev.isAero && highlightAdvantages 
                          ? "text-emerald-400 font-semibold bg-emerald-500/5" 
                          : "text-zinc-300"
                      }`}
                    >
                      {dev.battery}
                      {dev.isAero && highlightAdvantages && (
                        <span className="block text-[10px] text-emerald-500 font-mono mt-0.5">Carregamento Wireless de 120W (Completa em 18 minutos)</span>
                      )}
                    </td>
                  ))}
                </tr>

                {/* Row: Weight */}
                <tr className="hover:bg-zinc-900/20 transition-colors">
                  <td className="p-5 text-zinc-500 font-mono text-xs uppercase font-medium">Construção & Peso</td>
                  {COMPARISON_DEVICES.map((dev, i) => (
                    <td 
                      key={i} 
                      className={`p-5 font-normal ${
                        dev.isAero && highlightAdvantages 
                          ? "text-emerald-400 font-semibold bg-emerald-500/5" 
                          : "text-zinc-300"
                      }`}
                    >
                      {dev.weight}
                      {dev.isAero && highlightAdvantages && (
                        <span className="block text-[10px] text-emerald-500 font-mono mt-0.5">Extremamente Leve com liga militar aeroespacial legítima</span>
                      )}
                    </td>
                  ))}
                </tr>

                {/* Row: Price */}
                <tr className="hover:bg-zinc-900/20 transition-colors">
                  <td className="p-5 text-zinc-500 font-mono text-xs uppercase font-medium">Faixa de Custo Estimado</td>
                  {COMPARISON_DEVICES.map((dev, i) => (
                    <td 
                      key={i} 
                      className={`p-5 font-normal font-sans ${
                        dev.isAero && highlightAdvantages 
                          ? "text-cyan-400 font-bold bg-cyan-500/5" 
                          : "text-zinc-400"
                      }`}
                    >
                      {dev.price}
                      {dev.isAero && highlightAdvantages && (
                        <span className="block text-[9px] text-rose-400 uppercase font-bold tracking-widest mt-0.5">VALOR PROMOCIONAL DE PRÉ-VENDA ATIVA</span>
                      )}
                    </td>
                  ))}
                </tr>

              </tbody>
            </table>
          </div>

          {/* Quick legal foot details */}
          <p className="text-[10px] text-zinc-500 mt-4 font-mono text-right">
            * Dados de concorrentes apurados em Maio de 2026. Valores sujeitos a reajustes locais de tributação.
          </p>
        </div>

      </div>
    </section>
  );
}
