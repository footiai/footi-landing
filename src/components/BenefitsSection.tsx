export default function BenefitsSection() {
  return (
    <section id="resultados" className="relative section-refined">
      <div className="container-refined">
        {/* Section Title refinado */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-refined-2xl font-bold text-white mb-4 sm:mb-6">
            Benefícios do{' '}
            <span className="gradient-text-accent-refined">
              Footi AI
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Tudo que você precisa para transformar apostas em lucro consistente
          </p>
        </div>

        {/* Benefits Grid refinado */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-12 sm:mb-16">
          {[
            {
              icon: "⚽",
              title: "15+ Recomendações Diárias",
              description: "Seleções com +94% de assertividade já prontas para copiar"
            },
            {
              icon: "🛡️", 
              title: "Gestão Inteligente",
              description: "Sistema automático para proteger e maximizar seu capital"
            },
            {
              icon: "📊",
              title: "Análises em Tempo Real", 
              description: "Dados atualizados constantemente para decisões precisas"
            },
            {
              icon: "🎯",
              title: "IA Insights",
              description: "Explicações detalhadas do porquê de cada recomendação"
            },
            {
              icon: "📱",
              title: "Acesso Mobile",
              description: "Plataforma otimizada para usar em qualquer dispositivo"
            },
            {
              icon: "🆘",
              title: "Suporte 24/7",
              description: "Atendimento especializado sempre disponível"
            }
          ].map((benefit, index) => (
            <div key={index} className="group">
              <div className="glass-refined-heavy rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 hover-lift glow-refined-subtle hover:glow-refined-moderate h-full relative overflow-hidden">
                {/* Background pattern sutil */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute top-3 right-3 w-8 h-8 sm:w-12 sm:h-12 border border-white/10 rounded-full"></div>
                  <div className="absolute bottom-3 left-3 w-4 h-4 sm:w-6 sm:h-6 border border-white/5 rounded-lg"></div>
                </div>

                {/* Icon refinado */}
                <div className="w-12 h-12 sm:w-16 sm:h-16 glass-refined-light rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6 hover-scale relative z-10">
                  <span className="text-xl sm:text-2xl md:text-3xl">{benefit.icon}</span>
                </div>
                
                {/* Title refinado */}
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-3 sm:mb-4 relative z-10 leading-tight">
                  {benefit.title}
                </h3>
                
                {/* Description refinado */}
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed relative z-10">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats refinadas */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {[
            { number: "94.7%", label: "Taxa de Acerto" },
            { number: "R$ 8.247", label: "Lucro Médio/Mês" },
            { number: "+15.380", label: "Clientes Ativos" },
            { number: "24/7", label: "Suporte Online" }
          ].map((stat, index) => (
            <div key={index} className="glass-refined-light rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center hover-lift">
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1 sm:mb-2">{stat.number}</div>
              <div className="text-xs sm:text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* CTA Button refinado */}
        <div className="text-center">
          <button className="btn-primary-refined text-white px-8 py-4 sm:px-12 sm:py-5 rounded-xl sm:rounded-2xl text-lg sm:text-xl md:text-2xl font-bold hover-lift glow-refined-strong focus-refined w-full sm:w-auto">
            <span className="relative z-10 flex items-center justify-center">
              <span>Ver Planos e Preços</span>
              <svg className="ml-2 sm:ml-3 w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
