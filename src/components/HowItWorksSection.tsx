export default function HowItWorksSection() {
  return (
    <section id="como-funciona" className="relative section-refined">
      <div className="container-refined">
        {/* Section Title refinado */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-refined-2xl font-bold text-white mb-4 sm:mb-6">
            Como Funciona em{' '}
            <span className="gradient-text-accent-refined">
              3 Passos
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Nossa IA trabalha 24/7 para você ganhar dinheiro de forma consistente
          </p>
        </div>

        {/* Timeline Steps refinado */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-6 lg:gap-8 relative">
          {/* Step 1 */}
          <div className="group text-center relative">
            <div className="glass-refined-heavy rounded-2xl sm:rounded-3xl p-6 sm:p-8 hover-lift glow-refined-subtle hover:glow-refined-moderate relative overflow-hidden h-full">
              {/* Background pattern sutil */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-4 right-4 w-12 h-12 sm:w-16 sm:h-16 border border-white/10 rounded-full"></div>
                <div className="absolute bottom-4 left-4 w-6 h-6 sm:w-8 sm:h-8 border border-white/5 rounded-full"></div>
              </div>
              
              {/* Step Number refinado */}
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 glass-refined-light rounded-xl sm:rounded-2xl text-white font-bold text-lg sm:text-xl mb-4 sm:mb-6 relative z-10 hover-scale">
                <span className="gradient-text-refined">01</span>
              </div>
              
              {/* Step Icon refinado */}
              <div className="mb-4 sm:mb-6 relative z-10">
                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto glass-refined rounded-xl sm:rounded-2xl flex items-center justify-center group-hover:rotate-3 transition-transform duration-500">
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
              </div>
              
              {/* Step Title refinado */}
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-3 sm:mb-4 relative z-10">
                Conecte sua Conta
              </h3>
              
              {/* Step Description refinado */}
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed relative z-10">
                Vincule sua conta de apostas de forma 100% segura com criptografia bancária
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="group text-center relative">
            <div className="glass-refined-heavy rounded-2xl sm:rounded-3xl p-6 sm:p-8 hover-lift glow-refined-subtle hover:glow-refined-moderate relative overflow-hidden h-full">
              {/* Background pattern sutil */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-4 left-4 w-10 h-10 sm:w-12 sm:h-12 border border-white/10 rounded-lg rotate-45"></div>
                <div className="absolute bottom-4 right-4 w-4 h-4 sm:w-6 sm:h-6 border border-white/5 rounded-lg"></div>
              </div>
              
              {/* Step Number refinado */}
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 glass-refined-light rounded-xl sm:rounded-2xl text-white font-bold text-lg sm:text-xl mb-4 sm:mb-6 relative z-10 hover-scale">
                <span className="gradient-text-refined">02</span>
              </div>
              
              {/* Step Icon refinado */}
              <div className="mb-4 sm:mb-6 relative z-10">
                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto glass-refined rounded-xl sm:rounded-2xl flex items-center justify-center group-hover:-rotate-3 transition-transform duration-500">
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
              </div>
              
              {/* Step Title refinado */}
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-3 sm:mb-4 relative z-10">
                IA Seleciona os Melhores
              </h3>
              
              {/* Step Description refinado */}
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed relative z-10">
                Nossa IA analisa milhares de variáveis e seleciona apenas as oportunidades mais lucrativas
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="group text-center relative">
            <div className="glass-refined-heavy rounded-2xl sm:rounded-3xl p-6 sm:p-8 hover-lift glow-refined-subtle hover:glow-refined-moderate relative overflow-hidden h-full">
              {/* Background pattern sutil */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-4 right-4 w-8 h-8 sm:w-10 sm:h-10 border border-white/10 rounded-full"></div>
                <div className="absolute bottom-4 left-4 w-12 h-12 sm:w-14 sm:h-14 border border-white/5 rounded-full"></div>
              </div>
              
              {/* Step Number refinado */}
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 glass-refined-light rounded-xl sm:rounded-2xl text-white font-bold text-lg sm:text-xl mb-4 sm:mb-6 relative z-10 hover-scale">
                <span className="gradient-text-refined">03</span>
              </div>
              
              {/* Step Icon refinado */}
              <div className="mb-4 sm:mb-6 relative z-10">
                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto glass-refined rounded-xl sm:rounded-2xl flex items-center justify-center group-hover:rotate-6 transition-transform duration-500">
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
              </div>
              
              {/* Step Title refinado */}
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-3 sm:mb-4 relative z-10">
                Você Copia e Lucra
              </h3>
              
              {/* Step Description refinado */}
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed relative z-10">
                Simplesmente copie nossas recomendações e veja seus lucros crescerem automaticamente
              </p>
            </div>
          </div>

          {/* Connection Lines refinadas para Desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 -translate-y-1/2 pointer-events-none px-8 lg:px-12">
            <div className="flex justify-between items-center">
              <div className="w-16 lg:w-24 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"></div>
              <div className="w-16 lg:w-24 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"></div>
            </div>
          </div>
        </div>

        {/* CTA Section refinada */}
        <div className="text-center mt-12 sm:mt-16">
          <div className="glass-refined-light rounded-xl sm:rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto hover-lift">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4">
              Pronto para começar?
            </h3>
            <p className="text-gray-400 text-sm sm:text-base mb-6 leading-relaxed">
              Milhares de pessoas já estão lucrando com a Footi AI
            </p>
            <button className="btn-primary-refined px-6 py-3 sm:px-8 sm:py-4 rounded-xl text-base sm:text-lg font-semibold text-white hover-lift focus-refined w-full sm:w-auto">
              Teste Grátis por 7 Dias
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
