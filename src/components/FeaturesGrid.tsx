import { Cpu, Award, Zap, Battery, Sparkles, FlameKindling, Shield } from "lucide-react";

export default function FeaturesGrid() {
  const customFeatures = [
    {
      icon: <Cpu className="w-6 h-6 text-emerald-400" />,
      title: "Chip Neural G1",
      subtitle: "Arquitetura Revolucionária de 2nm",
      desc: "Mais Inteligente, mais veloz. Processamento local avançado com capacidade de rodar LLMs complexos de forma 100% offline direto no aparelho, reduzindo a latência a zero.",
      tag: "85 TOPS",
      bgBorder: "hover:border-emerald-500/30",
      iconBg: "bg-emerald-500/10"
    },
    {
      icon: <Zap className="w-6 h-6 text-cyan-400" />,
      title: "SuperCharge Magnético",
      subtitle: "120W Sem Fio em Tempo Recorde",
      desc: "Recarga ultrarrápida bidirecional que atinge 80% em 12 minutos e 100% em 18 minutos, com controle ativo de calor e tecnologia eletroquímica de vida longa.",
      tag: "120W Max",
      bgBorder: "hover:border-cyan-500/30",
      iconBg: "bg-cyan-500/10"
    },
    {
      icon: <Award className="w-6 h-6 text-rose-400" />,
      title: "Titânio Aeroespacial Grau 5",
      subtitle: "A mesma liga enviada a Marte",
      desc: "Sendo 40% mais leve do que o aço cirúrgico convencional, a carcaça de Titânio Forjado oferece proteção estrutural contra impactos de nível militar, pesando apenas 189g.",
      tag: "Ultra Leve",
      bgBorder: "hover:border-rose-500/30",
      iconBg: "bg-rose-500/10"
    },
    {
      icon: <Battery className="w-6 h-6 text-amber-400" />,
      title: "Célula Bio-Anódica 5500",
      subtitle: "Densidade Química Ampliada",
      desc: "Desenvolvida com eletrólitos híbridos e matrizes de silício-carbono. Proporciona até 48 horas de uso ininterrupto, suportando mais de 1600 ciclos de recarga sem degradação.",
      tag: "5500 mAh",
      bgBorder: "hover:border-amber-500/30",
      iconBg: "bg-amber-500/10"
    },
    {
      icon: <FlameKindling className="w-6 h-6 text-purple-400" />,
      title: "Câmara Vapor de Gelo",
      subtitle: "Dissipação de Grafite Bidirecional",
      desc: "Sistema avançado de refrigeração líquida com camada de grafeno que impede superaquecimento mesmo em sessões prolongadas de RayTracing ativo ou produções em 8K.",
      tag: "-12ºC Frio",
      bgBorder: "hover:border-purple-500/30",
      iconBg: "bg-purple-500/10"
    },
    {
      icon: <Shield className="w-6 h-6 text-blue-400" />,
      title: "Mapeamento Biométrico 3D+",
      subtitle: "Sensor Ultrassônico Subdérmico",
      desc: "Leitura instantânea de alta profundidade por ultrassom que detecta as pulsações sanguíneas em 0.05 segundos, garantindo segurança bancária absoluta sob qualquer clima.",
      tag: "Biometria 3D",
      bgBorder: "hover:border-blue-500/30",
      iconBg: "bg-blue-500/10"
    }
  ];

  return (
    <section id="features" className="relative py-24 bg-zinc-950 border-t border-zinc-900 overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title and Intro */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-cyan-400 tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ALTO DESEMPENHO</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-sans font-bold text-white tracking-tight">
            Engenharia que desafia o impossível.
          </h2>
          <p className="text-base text-zinc-400 mt-1 leading-relaxed">
            Reescrevemos o conceito de hardware. Cada milímetro do AÉRON X foi projetado para entregar desempenho insuperável sem abrir mão do conforto biométrico.
          </p>
        </div>

        {/* Dynamic Bento Grid of features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {customFeatures.map((item, index) => (
            <div
              key={index}
              className={`p-6 rounded-3xl bg-zinc-900/40 border border-zinc-900 hover:bg-zinc-900/80 transition-all duration-300 flex flex-col justify-between group h-full relative overflow-hidden backdrop-blur-sm ${item.bgBorder}`}
            >
              {/* Feature card border light element */}
              <div className="absolute -top-[10%] -left-[10%] w-[30%] h-[30%] bg-gradient-to-br from-white/5 to-transparent rounded-full blur-xl pointer-events-none" />

              <div>
                {/* Icon wrapper & Badge Tag */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.iconBg}`}>
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-mono py-1 px-2.5 bg-zinc-950 rounded-full border border-zinc-850 text-zinc-400 font-bold tracking-wider">
                    {item.tag}
                  </span>
                </div>

                {/* Typography */}
                <h3 className="text-lg font-bold text-white tracking-wide">
                  {item.title}
                </h3>
                <h4 className="text-xs font-semibold text-zinc-500 mt-1 mb-3">
                  {item.subtitle}
                </h4>
                <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>

              {/* Hover bottom line accent */}
              <div className="mt-6 w-full h-[1px] bg-zinc-850 group-hover:bg-gradient-to-r group-hover:from-transparent group-hover:via-zinc-500 group-hover:to-transparent transition-all" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
