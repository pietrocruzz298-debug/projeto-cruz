import { useState, useEffect, FormEvent } from "react";
import { Check, Sparkles, ShieldCheck, Ticket, Trash2, Calendar, ClipboardCheck, MessageSquareText, HelpCircle, Gift } from "lucide-react";
import { PHONE_COLORS, PHONE_NAME } from "../data";
import { PreOrderSubmission } from "../types";

export default function PreOrder() {
  const [activeReservation, setActiveReservation] = useState<PreOrderSubmission | null>(null);

  // Form Fields State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedColorId, setSelectedColorId] = useState(PHONE_COLORS[0].id);
  const [selectedStorageGb, setSelectedStorageGb] = useState<number>(256);
  const [laserEngraving, setLaserEngraving] = useState("");
  const [isVipPass, setIsVipPass] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Loading existing reservation upon start
  useEffect(() => {
    const saved = localStorage.getItem("aeron_x_pre_order_res");
    if (saved) {
      try {
        setActiveReservation(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Compute live price
  const basePrice = 7499;
  const storagePremium = selectedStorageGb === 512 ? 900 : selectedStorageGb === 1024 ? 1800 : 0;
  const vipPremium = isVipPass ? 250 : 0;
  const totalPrice = basePrice + storagePremium + vipPremium;

  const handleBooking = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      setErrorMessage("Por favor, preencha seu nome e e-mail para continuar de forma segura.");
      return;
    }
    setErrorMessage("");

    // Generate random alphanumeric booking serial
    const randomChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let token = "";
    for (let i = 0; i < 6; i++) {
      token += randomChars.charAt(Math.floor(Math.random() * randomChars.length));
    }
    const bookingCode = `ARN-${token}-2026`;

    const submission: PreOrderSubmission = {
      id: "res_" + Date.now(),
      fullName: fullName.trim(),
      email: email.trim(),
      colorId: selectedColorId,
      storageGb: selectedStorageGb,
      engraving: laserEngraving.trim() ? laserEngraving.trim() : undefined,
      isVipPass: isVipPass,
      timestamp: new Date().toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
      }),
      bookingCode: bookingCode
    };

    localStorage.setItem("aeron_x_pre_order_res", JSON.stringify(submission));
    setActiveReservation(submission);
  };

  const handleCancelReservation = () => {
    if (window.confirm("Deseja realmente cancelar sua reserva prioritária do AÉRON X?")) {
      localStorage.removeItem("aeron_x_pre_order_res");
      setActiveReservation(null);
      // Reset form variables
      setFullName("");
      setEmail("");
      setLaserEngraving("");
      setIsVipPass(false);
    }
  };

  // Find color item object
  const getColorObject = (id: string) => {
    return PHONE_COLORS.find(c => c.id === id) || PHONE_COLORS[0];
  };

  return (
    <section id="pre-order-section" className="py-24 bg-zinc-950 border-t border-zinc-900 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-cyan-400 tracking-wider">
            <Ticket className="w-3.5 h-3.5" />
            <span>ESTAÇÃO DE DESIGN DE PRÉ-VENDA</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-sans font-bold text-white tracking-tight">
            Configure seu AÉRON X.
          </h2>
          <p className="text-base text-zinc-400 mt-2 leading-relaxed">
            Personalize o acabamento de metal externo, armazene seus arquivos sem limites e grave sua assinatura a laser de forma exclusiva direto de fábrica.
          </p>
        </div>

        {activeReservation ? (
          /* DISPLAY STATE: Booking pass achieved with custom ticket card */
          <div className="max-w-2xl mx-auto">
            <div className="bg-zinc-900/40 border border-emerald-500/20 rounded-3xl p-6 md:p-8 backdrop-blur-sm relative overflow-hidden shadow-2xl shadow-emerald-950/5">
              
              {/* Green glow background accent */}
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-emerald-500/5 blur-[80px] pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <ClipboardCheck className="w-5 h-5 text-emerald-400 animate-pulse" />
                </div>
                <div>
                  <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest font-bold">Reserva Prioritária Confirmada</span>
                  <h3 className="text-lg font-bold text-white leading-tight">Você está no pool de elite do {PHONE_NAME}</h3>
                </div>
              </div>

              {/* TICKET WRAPPER STYLING */}
              <div className="relative bg-zinc-950 rounded-2xl border border-zinc-800/80 p-6 flex flex-col gap-6 md:grid md:grid-cols-12 md:gap-8 items-stretch overflow-hidden">
                
                {/* Visual side-notches for a cinema ticket appearance */}
                <div className="absolute top-1/2 -left-3 -translate-y-1/2 w-6 h-6 rounded-full bg-zinc-900 border-r border-zinc-800 hidden md:block" />
                <div className="absolute top-1/2 -right-3 -translate-y-1/2 w-6 h-6 rounded-full bg-zinc-900 border-l border-zinc-800 hidden md:block" />

                {/* Ticket main information (Cols 1 to 8) */}
                <div className="md:col-span-8 flex flex-col justify-between gap-6 border-b md:border-b-0 md:border-r border-zinc-900 pb-6 md:pb-0 md:pr-6">
                  
                  {/* Name and serial */}
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Titular da Reserva</span>
                    <h4 className="text-base font-bold text-white truncate max-w-full">{activeReservation.fullName}</h4>
                    <p className="text-xs text-zinc-400 font-mono mt-1 leading-none">{activeReservation.email}</p>
                  </div>

                  {/* Config details grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider block">Acabamento</span>
                      <span className="text-xs font-semibold text-zinc-200 flex items-center gap-1.5 mt-0.5">
                        <span 
                          className="w-2.5 h-2.5 rounded-full border border-zinc-700 inline-block"
                          style={{ backgroundColor: getColorObject(activeReservation.colorId).hex }}
                        />
                        {getColorObject(activeReservation.colorId).name}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider block">Armazenamento</span>
                      <span className="text-xs font-semibold text-zinc-250 mt-0.5 inline-block">
                        {activeReservation.storageGb === 1024 ? "1 Terabyte" : `${activeReservation.storageGb} Gigabytes`}
                      </span>
                    </div>
                  </div>

                  {/* Engraving */}
                  {activeReservation.engraving && (
                    <div className="p-2.5 rounded-xl bg-zinc-900 border border-dashed border-zinc-800">
                      <span className="text-[9px] font-mono text-zinc-500 uppercase block tracking-wider">Gravação a Laser</span>
                      <span className="text-xs font-mono text-amber-400 uppercase tracking-widest mt-0.5 font-bold">
                        &quot;{activeReservation.engraving}&quot;
                      </span>
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <Calendar className="w-4 h-4 text-zinc-500" />
                    <span>Gerado em: <span className="text-zinc-400 font-mono font-bold">{activeReservation.timestamp}</span></span>
                  </div>

                </div>

                {/* Ticket code and barcode (Cols 9 to 12) */}
                <div className="md:col-span-4 flex flex-col justify-center items-center gap-4 text-center md:pl-2">
                  
                  {/* VIP Pass check */}
                  {activeReservation.isVipPass ? (
                    <div className="px-3 py-1 bg-gradient-to-r from-amber-500 to-yellow-500 text-black text-[9px] font-black tracking-widest rounded-full uppercase scale-105 animate-pulse">
                      ⚡ VIP PASS
                    </div>
                  ) : (
                    <div className="px-3 py-1 bg-zinc-900 text-zinc-400 text-[9px] font-semibold tracking-wider rounded-full uppercase">
                      STANDARD
                    </div>
                  )}

                  <div>
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider block">Código Único</span>
                    <span className="text-sm font-bold font-mono text-cyan-400 uppercase mt-0.5 block">
                      {activeReservation.bookingCode}
                    </span>
                  </div>

                  {/* Barcode representation */}
                  <div className="flex flex-col items-center gap-1 opacity-75">
                    <div className="flex items-stretch h-9 gap-0.5">
                      {[1, 3, 2, 4, 1, 3, 1, 2, 3, 1, 4, 2, 1, 3, 2, 1, 3, 2].map((w, bi) => (
                        <div 
                          key={bi} 
                          className="bg-white" 
                          style={{ width: `${w * 1.5}px` }} 
                        />
                      ))}
                    </div>
                    <span className="text-[8px] font-mono text-zinc-600">AÉRON BIOMETRIC GATEWAY</span>
                  </div>

                </div>

              </div>

              {/* Warning box */}
              <div className="mt-8 p-4 bg-zinc-950 rounded-2xl border border-zinc-850 flex items-start gap-3">
                <div className="p-1 rounded-lg bg-cyan-500/10 text-cyan-400 mt-0.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-xs text-zinc-450 leading-relaxed">
                  <p className="font-semibold text-zinc-200">Qual o próximo passo?</p>
                  <p className="mt-1">Nossa equipe de vendas premium entrará em contato pelo e-mail fornecido nas próximas 24 horas para validar seu faturamento promocional. Seu dispositivo foi reservado e está garantido de fábrica.</p>
                </div>
              </div>

              {/* Action Buttons inside confirmation view */}
              <div className="mt-8 flex items-center justify-between gap-4">
                <button
                  onClick={() => window.print()}
                  className="px-6 py-2.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white font-medium text-xs tracking-wider uppercase cursor-pointer transition-colors"
                >
                  Imprimir Ticket
                </button>
                <button
                  onClick={handleCancelReservation}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-red-950/20 hover:bg-red-950/50 border border-red-900/40 text-red-400 font-semibold text-xs tracking-wider uppercase cursor-pointer transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                  Cancelar Reserva
                </button>
              </div>

            </div>
          </div>
        ) : (
          /* INPUT STATE: Editable interactive pre-order configurator form */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* COLUMN LEFT: Main customizable form options (Cols 1 to 7) */}
            <form onSubmit={handleBooking} className="lg:col-span-7 bg-zinc-900/30 border border-zinc-900 rounded-3xl p-6 md:p-8 backdrop-blur-sm flex flex-col gap-6">
              
              <h3 className="text-xl font-bold text-white border-b border-zinc-900 pb-4">
                Seu Cupom de Reserva
              </h3>

              {errorMessage && (
                <div className="p-3 bg-rose-950/40 border border-rose-900/50 rounded-xl text-rose-400 text-xs">
                  {errorMessage}
                </div>
              )}

              {/* Form details: Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-zinc-400 font-mono uppercase tracking-wider">Nome Completo</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Pedro de Alencar"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-zinc-400 font-mono uppercase tracking-wider">E-mail para Faturamento</label>
                  <input
                    type="email"
                    required
                    placeholder="Ex: pedro@exemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Color swatch selection */}
              <div className="flex flex-col gap-2">
                <label className="text-xs text-zinc-400 font-mono uppercase tracking-wider">Selecione o Acabamento Metálico</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {PHONE_COLORS.map((col) => {
                    const active = selectedColorId === col.id;
                    return (
                      <button
                        type="button"
                        key={col.id}
                        onClick={() => setSelectedColorId(col.id)}
                        className={`p-3 rounded-2xl text-left border cursor-pointer transition-all flex flex-col gap-2 ${
                          active 
                            ? "bg-zinc-950 border-cyan-500 shadow-md" 
                            : "bg-zinc-950/45 border-zinc-900 hover:bg-zinc-950 hover:border-zinc-850"
                        }`}
                      >
                        <span 
                          className="w-5 h-5 rounded-full border border-zinc-800"
                          style={{ backgroundColor: col.hex }}
                        />
                        <div className="flex flex-col leading-none">
                          <span className="text-xs font-bold text-white truncate">{col.name}</span>
                          <span className="text-[9px] text-zinc-500 mt-1 uppercase font-mono">Titanium</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Storage options configuration */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs text-zinc-400 font-mono uppercase tracking-wider">Módulo de Armazenamento</label>
                  <span className="text-[10px] text-zinc-500 font-mono">UFS 5.0 High Performance</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { gb: 256, label: "256 GB", premium: "Incluso", desc: "Perfeito para uso rotineiro." },
                    { gb: 512, label: "512 GB", premium: "+ R$ 900", desc: "Armazenamento ideal para vídeos em 4K." },
                    { gb: 1024, label: "1 TB S", premium: "+ R$ 1.800", desc: "Espaço total para gravações em 8K RAW." }
                  ].map((store) => {
                    const active = selectedStorageGb === store.gb;
                    return (
                      <button
                        type="button"
                        key={store.gb}
                        className={`p-4 rounded-2xl text-left border cursor-pointer transition-all flex flex-col justify-between gap-1.5 ${
                          active 
                            ? "bg-zinc-950 border-cyan-500 shadow-md"
                            : "bg-zinc-950/45 border-zinc-900 hover:bg-zinc-950 hover:border-zinc-850"
                        }`}
                        onClick={() => setSelectedStorageGb(store.gb)}
                      >
                        <div className="flex justify-between items-center w-full">
                          <span className="text-sm font-bold text-white">{store.label}</span>
                          <span className={`text-[10px] font-mono font-bold ${active ? "text-cyan-400" : "text-zinc-500"}`}>
                            {store.premium}
                          </span>
                        </div>
                        <p className="text-[10.5px] text-zinc-500 leading-normal">{store.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Laser Engraving Option */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs text-zinc-400 font-mono uppercase tracking-wider">Gravação Mecânica Personalizada a Laser (Grátis)</label>
                  <span className="text-[9px] text-emerald-400 uppercase tracking-widest font-mono">Exclusivo de Fábrica</span>
                </div>
                <input
                  type="text"
                  maxLength={18}
                  placeholder="EX: DESIGNED BY PIETRO (Máx. 18 Caracteres)"
                  value={laserEngraving}
                  onChange={(e) => setLaserEngraving(e.target.value.toUpperCase())}
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm font-mono text-white focus:outline-none transition-colors uppercase"
                />
                <p className="text-[10px] text-zinc-500 leading-none">
                  * Sua frase será gravada mecanicamente na lateral metálica em liga de titânio do aparelho.
                </p>
              </div>

              {/* VIP Priority queue key pass checkbox */}
              <div className="p-4 bg-zinc-950 rounded-2xl border border-zinc-850 hover:border-zinc-800 transition-all cursor-pointer select-none" onClick={() => setIsVipPass(!isVipPass)}>
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={isVipPass}
                    onChange={() => {}} // Controlled via card click
                    className="w-4 h-4 rounded mt-1 accent-cyan-500"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-bold text-white">Adicionar Chave VIP FastPass</span>
                      <span className="px-1.5 py-0.5 bg-rose-500/10 text-rose-400 text-[8px] font-bold font-mono tracking-widest rounded-full uppercase">Priority</span>
                    </div>
                    <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                      Garanta prioridade número 1 no primeiro carregamento de exportações diretamente do polo fabril para o seu endereço com frete aéreo blindado expresso incluso (+ R$ 250).
                    </p>
                  </div>
                </div>
              </div>

              {/* Button Submission Trigger */}
              <button
                type="submit"
                className="w-full py-4 rounded-full bg-gradient-to-r from-cyan-500 via-rose-500 to-amber-500 text-white font-bold text-sm tracking-wide shadow-xl transition-all cursor-pointer active:scale-95 text-center flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-white animate-spin" />
                Garantir Meu Lançamento Prioritário
              </button>

            </form>

            {/* COLUMN RIGHT: Live Price Summary Calculator & Engraving Card Visualizer (Cols 8 to 12) */}
            <div className="lg:col-span-5 flex flex-col gap-6 sticky top-28">
              
              {/* Dynamic Price Receipt Card */}
              <div className="bg-zinc-900/30 border border-zinc-900 rounded-3xl p-6 backdrop-blur-sm">
                <h4 className="text-sm font-mono text-zinc-400 uppercase tracking-widest font-bold mb-4">
                  Resumo de Valores Estimados
                </h4>

                <div className="flex flex-col gap-3 text-sm text-zinc-350 border-b border-zinc-900 pb-4 mb-4">
                  <div className="flex justify-between">
                    <span>AÉRON X Max (Valor Base)</span>
                    <span className="text-white font-mono">R$ 7.499,00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Armazenamento ({selectedStorageGb === 1024 ? "1 TB" : `${selectedStorageGb} GB`})</span>
                    <span className={storagePremium > 0 ? "text-cyan-400 font-mono" : "text-zinc-400"}>
                      {storagePremium > 0 ? `+ R$ ${storagePremium.toFixed(2)}` : "Incluso"}
                    </span>
                  </div>
                  {laserEngraving && (
                    <div className="flex justify-between text-xs text-emerald-400">
                      <span>Customização Mecânica a Laser</span>
                      <span className="font-mono uppercase">Grátis</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Seguro contra Acidentes (1 Ano)</span>
                    <span className="text-emerald-400 font-mono font-semibold uppercase text-xs">Bonificado</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxa FastPass VIP Express</span>
                    <span className={isVipPass ? "text-rose-400 font-mono" : "text-zinc-500"}>
                      {isVipPass ? "+ R$ 250,00" : "Não Selecionada"}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-5">
                  <span className="text-xs font-semibold uppercase text-zinc-400">Total Geral Previsto</span>
                  <div className="text-right">
                    <span className="text-2xl font-bold font-sans text-white bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                      R$ {totalPrice.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                    </span>
                    <span className="block text-[9px] text-zinc-500 font-mono mt-0.5 uppercase tracking-wider">Até 12x Sem Juros no Cartão</span>
                  </div>
                </div>

                <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-900 text-[11px] text-zinc-500 leading-relaxed flex gap-2">
                  <span className="text-indigo-400">✦</span>
                  <p>Inscritos na pré-venda garantem o adaptador de Nitreto de Gálio 120W de presente direto na embalagem ecológica sem custos extras.</p>
                </div>
              </div>

              {/* Laser Engraving Realtime visual rendering mock card */}
              <div className="bg-zinc-900/30 border border-zinc-900 rounded-3xl p-5 backdrop-blur-sm relative overflow-hidden flex flex-col gap-3">
                <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <Gift className="w-4 h-4 text-emerald-400" />
                  <span className="font-mono uppercase tracking-wider">Simulador de Gravação Física</span>
                </div>
                
                <p className="text-xs text-zinc-500 leading-normal">
                  Veja como ficará a sua assinatura mecânica gravada com alta precisão laser de CO2 na carcaça de titânio do smartphone:
                </p>

                {/* Vertical frame mockup visual */}
                <div className="bg-zinc-950 rounded-2xl p-4 border border-zinc-850 flex items-center justify-between text-zinc-400">
                  <div className="flex items-center gap-1.5">
                    <span 
                      className="w-4 h-4 rounded-full border border-zinc-800 shrink-0"
                      style={{ backgroundColor: getColorObject(selectedColorId).hex }}
                    />
                    <span className="text-xs text-zinc-200 font-sans ">{getColorObject(selectedColorId).name} EDITION</span>
                  </div>

                  {/* Laser rendering area */}
                  <div className="h-8 flex items-center justify-center px-4 py-1 border border-dashed border-zinc-800 rounded-lg min-w-[120px]">
                    {laserEngraving.trim() ? (
                      <span className="text-xs font-mono font-bold text-amber-500 uppercase tracking-widest pr-1 animate-pulse">
                        {laserEngraving}
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-zinc-650 uppercase">Sem Frase</span>
                    )}
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}
