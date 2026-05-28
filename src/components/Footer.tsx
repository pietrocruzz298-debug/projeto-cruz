import { Smartphone, ShieldAlert, Heart, Github, Linkedin, MessageCircleCode } from "lucide-react";
import { PHONE_NAME } from "../data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 py-12 text-zinc-500 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper division grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-10 overflow-hidden">
          
          {/* Logo brand and metadata info (Cols 1 to 5) */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-2 text-white">
              <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                <Smartphone className="w-4.5 h-4.5 text-cyan-400" />
              </div>
              <span className="font-sans font-bold text-sm tracking-widest uppercase">
                {PHONE_NAME} LABS
              </span>
            </div>
            <p className="leading-relaxed text-zinc-400 max-w-sm">
              Liderando a fronteira de dispositivos móveis sob a premissa de que a engenharia requintada e metais nobres aeroespaciais moldam o amanhã.
            </p>
          </div>

          {/* Nav Links column 1 (Cols 6 to 8) */}
          <div className="md:col-span-3 flex flex-col gap-2">
            <span className="text-zinc-250 font-semibold font-mono uppercase tracking-wider text-[11px] mb-1">
              Links do Ecossistema
            </span>
            {[
              { name: "AÉRON Studio Pro", link: "#" },
              { name: "AÉRON Cloud Sync", link: "#" },
              { name: "Aether OS Developer Center", link: "#" },
              { name: "Mapeamento Global Satélite", link: "#" }
            ].map((eco, idx) => (
              <a 
                key={idx} 
                href={eco.link} 
                className="hover:text-white transition-colors py-0.5"
                onClick={(e) => e.preventDefault()}
              >
                {eco.name}
              </a>
            ))}
          </div>

          {/* Social icons / Support column 2 (Cols 9 to 12) */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="text-zinc-250 font-semibold font-mono uppercase tracking-wider text-[11px] mb-1">
              Contato e Ajuda
            </span>
            <p className="leading-relaxed">
              Atendimento de correspondência expressa prioritária: central.aeron@launch-device.com
            </p>
            
            {/* Social media icons simulation */}
            <div className="flex items-center gap-3.5 mt-2 text-zinc-400">
              <span className="p-2 rounded-lg bg-zinc-900 hover:text-white transition-colors cursor-pointer" title="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </span>
              <span className="p-2 rounded-lg bg-zinc-900 hover:text-white transition-colors cursor-pointer" title="GitHub">
                <Github className="w-4 h-4" />
              </span>
              <span className="p-2 rounded-lg bg-zinc-900 hover:text-white transition-colors cursor-pointer" title="Developer Forum">
                <MessageCircleCode className="w-4 h-4" />
              </span>
            </div>
          </div>

        </div>

        {/* Lower subdivision line section */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 text-[10.5px]">
            <span>&copy; {currentYear} {PHONE_NAME} Inc. Todos os direitos reservados.</span>
            <span className="hidden sm:inline-block text-zinc-800">|</span>
            <a href="#" className="hover:text-white transition-colors" onClick={(e) => e.preventDefault()}>Políticas de Segurança</a>
            <span className="hidden sm:inline-block text-zinc-800">|</span>
            <a href="#" className="hover:text-white transition-colors" onClick={(e) => e.preventDefault()}>Termos de Serviço</a>
          </div>

          <div className="flex items-center gap-1 text-[10px] text-zinc-650 bg-zinc-900/40 border border-zinc-900 px-3.5 py-1.5 rounded-full select-none">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>AI Studio Launch Prototype</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
