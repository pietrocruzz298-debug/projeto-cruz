import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, ChevronDown, Sparkles } from "lucide-react";
import { FAQS } from "../data";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-zinc-950 border-t border-zinc-900 relative">
      
      {/* Background soft glow */}
      <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-cyan-400 tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>CENTRAL DE INFORMAÇÕES</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-sans font-bold text-white tracking-tight">
            Perguntas Frequentes
          </h2>
          <p className="text-base text-zinc-400 mt-2">
            Esclareça suas dúvidas técnicas, operacionais e de faturamento sobre o programa oficial de pré-vendas do dispositivo.
          </p>
        </div>

        {/* Dynamic Accordions Wrapper */}
        <div className="flex flex-col gap-4">
          {FAQS.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div 
                key={index}
                className="bg-zinc-900/30 border border-zinc-900 rounded-2xl overflow-hidden backdrop-blur-sm transition-all"
              >
                
                {/* Header click bar */}
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full text-left p-5 md:p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="text-sm md:text-base font-bold text-zinc-100 hover:text-white transition-colors pr-2">
                    {faq.question}
                  </span>
                  <div className={`p-1.5 rounded-full bg-zinc-950 border border-zinc-850 hover:bg-zinc-900 text-zinc-450 transition-transform duration-300 shrink-0 ${
                    isOpen ? "rotate-180 text-cyan-400 border-cyan-500/30" : ""
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Body rollout inside framer-motion container */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-5 pb-6 md:px-6 md:pb-7 text-sm text-zinc-400 leading-relaxed border-t border-zinc-950 pt-4">
                        <p>{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>

        {/* Small inline support call out */}
        <div className="mt-12 text-center p-6 bg-zinc-900/10 border border-zinc-900 rounded-3xl max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left text-xs text-zinc-400 leading-normal">
            <span className="font-semibold text-white block">Não encontrou o que procurava?</span>
            Nossos consultores técnicos de atendimento estão disponíveis 24/7 via chat corporativo prioritário.
          </div>
          <button 
            onClick={() => alert("Simulador de conversa ativa: Atendimento indisponível fora do horário de pico.")}
            className="px-5 py-2.5 rounded-full bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-xs font-semibold text-zinc-200 cursor-pointer transition-colors"
          >
            Falar com Especialista
          </button>
        </div>

      </div>
    </section>
  );
}
