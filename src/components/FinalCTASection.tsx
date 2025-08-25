export default function FinalCTASection() {
  return (
    <section className="relative section-refined">
      <div className="container-refined max-w-4xl">
        {/* Main CTA Card refinado */}
        <div className="glass-refined-heavy rounded-xl sm:rounded-2xl p-8 sm:p-12 md:p-16 text-center relative overflow-hidden hover-lift glow-refined-moderate">
          {/* Background pattern sutil */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-6 right-6 w-20 h-20 border border-white/10 rounded-full"></div>
            <div className="absolute bottom-6 left-6 w-16 h-16 border border-white/5 rounded-2xl rotate-12"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-white/3 rounded-full"></div>
          </div>

          <div className="relative z-10 space-y-8 sm:space-y-12">
            {/* Headline principal */}
            <div>
              <h2 className="text-refined-2xl font-bold text-white mb-4 sm:mb-6 leading-tight">
                Pronto para começar a{' '}
                <span className="gradient-text-accent-refined">
                  lucrar consistentemente?
                </span>
              </h2>
              <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                Junte-se aos milhares de usuários que já transformaram o futebol em uma fonte de renda
              </p>
            </div>

            {/* Stats principais */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-2xl mx-auto">
              {[
                { number: "15.380", label: "Usuários Ativos" },
                { number: "94.7%", label: "Taxa de Acerto" },
                { number: "R$ 8.247", label: "Lucro Médio/Mês" },
                { number: "24/7", label: "Suporte" }
              ].map((stat, index) => (
                <div key={index} className="glass-refined-light rounded-xl p-4 hover-scale">
                  <div className="text-lg sm:text-xl font-bold text-white mb-1">{stat.number}</div>
                  <div className="text-xs sm:text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTA Principal */}
            <div className="space-y-6">
              <button className="btn-primary-refined text-white px-8 py-4 sm:px-12 sm:py-5 rounded-xl text-lg sm:text-xl font-bold hover-lift glow-refined-strong focus-refined w-full sm:w-auto">
                <span className="relative z-10">Começar a Lucrar Agora</span>
              </button>

              <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-sm text-gray-500">
                {[
                  "✓ Teste grátis por 7 dias",
                  "✓ Cancele quando quiser", 
                  "✓ Acesso instantâneo"
                ].map((item, index) => (
                  <span key={index} className="flex items-center">
                    <svg className="w-4 h-4 mr-1 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {item.replace('✓ ', '')}
                  </span>
                ))}
              </div>
            </div>

            {/* Benefícios finais */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              {[
                {
                  icon: "🚀",
                  title: "Acesso Imediato",
                  description: "Comece em menos de 2 minutos"
                },
                {
                  icon: "🛡️",
                  title: "Sem Riscos",
                  description: "Garantia de 7 dias"
                },
                {
                  icon: "📈",
                  title: "Resultados Comprovados",
                  description: "94.7% de assertividade"
                }
              ].map((benefit, index) => (
                <div key={index} className="glass-refined-light rounded-xl p-4 sm:p-6 hover-lift">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 glass-refined rounded-lg flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <span className="text-lg sm:text-xl">{benefit.icon}</span>
                  </div>
                  <h3 className="text-white font-semibold text-sm sm:text-base mb-1 sm:mb-2">{benefit.title}</h3>
                  <p className="text-gray-400 text-xs sm:text-sm">{benefit.description}</p>
                </div>
              ))}
            </div>

            {/* Mensagem final */}
            <div className="glass-refined-light rounded-xl p-4 sm:p-6 max-w-2xl mx-auto">
              <p className="text-white text-sm sm:text-base font-medium mb-2">
                Esta é sua oportunidade de transformar o futebol em renda
              </p>
              <p className="text-gray-400 text-xs sm:text-sm">
                Tecnologia de ponta, resultados comprovados e suporte completo
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
