export default function WhyDifferentSection() {
  return (
    <section className="relative section-refined">
      <div className="container-refined">
        {/* Section Title refinado */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-refined-2xl font-bold text-white mb-4 sm:mb-6">
            Por que o{' '}
            <span className="gradient-text-accent-refined">
              Footi AI é diferente?
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            3 diferenciais que fazem toda a diferença nos seus resultados
          </p>
        </div>

        {/* Differentials Grid refinado */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-6 lg:gap-8 mb-12 sm:mb-16">
          {[
            {
              icon: "🔍",
              title: "Enxergamos além dos números",
              description: "A IA identifica padrões invisíveis ao olho humano, processando dados que outros ignoram"
            },
            {
              icon: "⚽",
              title: "Especialistas em gols",
              description: "Sabemos exatamente quando o placar explode e quando trava, com precisão cirúrgica"
            },
            {
              icon: "⏱️",
              title: "Vantagem de até 48h",
              description: "Receba previsões antes do ajuste de odds, garantindo as melhores cotações"
            }
          ].map((diff, index) => (
            <div key={index} className="group text-center">
              <div className="glass-refined-heavy rounded-xl sm:rounded-2xl p-6 sm:p-8 hover-lift glow-refined-subtle hover:glow-refined-moderate h-full relative overflow-hidden">
                {/* Background pattern sutil */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute top-4 right-4 w-12 h-12 sm:w-16 sm:h-16 border border-white/10 rounded-full"></div>
                  <div className="absolute bottom-4 left-4 w-6 h-6 sm:w-8 sm:h-8 border border-white/5 rounded-lg"></div>
                </div>

                {/* Icon refinado */}
                <div className="mb-6 sm:mb-8 relative z-10">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto glass-refined-light rounded-xl sm:rounded-2xl flex items-center justify-center hover-scale">
                    <span className="text-2xl sm:text-3xl md:text-4xl">{diff.icon}</span>
                  </div>
                </div>
                
                {/* Title refinado */}
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-4 sm:mb-6 relative z-10 leading-tight">
                  {diff.title}
                </h3>
                
                {/* Description refinado */}
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed relative z-10 mb-6">
                  {diff.description}
                </p>
                
                {/* Decorative line */}
                <div className="flex justify-center relative z-10">
                  <div className="w-8 h-0.5 bg-gradient-to-r from-blue-500 to-teal-400 rounded-full opacity-60"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom highlight refinado */}
        <div className="text-center">
          <div className="glass-refined-heavy rounded-xl sm:rounded-2xl p-6 sm:p-8 hover-lift glow-refined-moderate max-w-3xl mx-auto">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4">
              Resultado:{' '}
              <span className="gradient-text-accent-refined">94.7% de assertividade</span>
            </h3>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Enquanto outros apostadores lutam por 60%, nossa IA entrega consistência superior
            </p>
            
            {/* Mini stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6">
              {[
                { number: "94.7%", label: "Acerto" },
                { number: "48h", label: "Antecedência" },
                { number: "24/7", label: "Análise" },
                { number: "+15k", label: "Usuários" }
              ].map((stat, index) => (
                <div key={index} className="glass-refined-light rounded-lg p-3 text-center hover-scale">
                  <div className="text-sm sm:text-base font-bold text-white">{stat.number}</div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
