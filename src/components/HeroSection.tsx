export default function HeroSection() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center section-refined pt-16 sm:pt-20">
      <div className="container-refined">
        {/* Partículas flutuantes refinadas */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="floating-particle-refined absolute top-1/4 left-1/4 w-1 h-1 sm:w-1.5 sm:h-1.5 bg-white/20 rounded-full blur-sm"></div>
          <div className="floating-particle-refined absolute top-1/3 right-1/3 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white/15 rounded-full blur-sm"></div>
          <div className="floating-particle-refined absolute bottom-1/3 left-1/5 w-0.5 h-0.5 sm:w-1 sm:h-1 bg-white/25 rounded-full blur-sm"></div>
          <div className="floating-particle-refined absolute top-1/2 right-1/4 w-1 h-1 sm:w-1.5 sm:h-1.5 bg-white/18 rounded-full blur-sm"></div>
        </div>

        {/* Container principal refinado - Layout em duas colunas */}
        <div className="glass-refined-heavy rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 lg:p-16 max-w-7xl mx-auto glow-refined-moderate relative z-10">
          
          {/* Badge superior refinado */}
          <div className="flex justify-center mb-6 sm:mb-8">
            <div className="inline-flex items-center glass-refined-light rounded-full px-4 py-2 sm:px-6 sm:py-3 border border-white/10 hover-scale">
              <span className="text-xs sm:text-sm text-gray-300 font-medium">+2.847 usuários ativos hoje</span>
            </div>
          </div>

          {/* Layout responsivo - duas colunas em telas grandes */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
            
            {/* Coluna do conteúdo */}
            <div className="order-2 lg:order-1 space-y-6 sm:space-y-8">
              {/* Headline principal refinado */}
              <h1 className="text-refined-3xl font-bold text-white leading-tight text-center lg:text-left">
                Transforme o futebol na sua{' '}
                <span className="gradient-text-green-refined block mt-1 sm:mt-2">
                  máquina de lucro
                </span>
              </h1>
              
              {/* Subtítulo refinado */}
              <div className="text-center lg:text-left space-y-3 sm:space-y-4">
                <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 font-light">
                  A Footi AI analisa milhares de dados em tempo real
                </p>
                <p className="text-base sm:text-lg text-gray-400">
                  Você apenas copia nossas recomendações e lucra consistentemente
                </p>
              </div>
              
              {/* Stats refinadas - layout horizontal compacto */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                <div className="glass-refined-light rounded-xl p-3 sm:p-4 text-center hover-lift">
                  <div className="text-lg sm:text-xl font-bold text-white mb-1">94.7%</div>
                  <div className="text-xs text-gray-400">Taxa de Acerto</div>
                </div>
                <div className="glass-refined-light rounded-xl p-3 sm:p-4 text-center hover-lift">
                  <div className="text-lg sm:text-xl font-bold text-white mb-1">R$ 8.2K</div>
                  <div className="text-xs text-gray-400">Lucro/Mês</div>
                </div>
                <div className="glass-refined-light rounded-xl p-3 sm:p-4 text-center hover-lift">
                  <div className="text-lg sm:text-xl font-bold text-white mb-1">+15K</div>
                  <div className="text-xs text-gray-400">Clientes</div>
                </div>
              </div>
              
              {/* CTA principal refinado */}
              <div className="text-center lg:text-left space-y-4">
                <button className="group btn-primary-refined text-white px-8 py-4 sm:px-12 sm:py-5 rounded-xl sm:rounded-2xl text-lg sm:text-xl font-bold hover-lift glow-refined-strong focus-refined relative overflow-hidden w-full sm:w-auto">
                  <span className="relative z-10 flex items-center justify-center">
                    <span>Começar a Lucrar Agora</span>
                    <svg className="ml-2 sm:ml-3 w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </button>
                
                <div className="flex flex-wrap justify-center lg:justify-start items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-gray-500">
                  <span className="flex items-center">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Teste grátis por 7 dias
                  </span>
                  <span className="flex items-center">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Cancele quando quiser
                  </span>
                  <span className="flex items-center">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Suporte 24/7
                  </span>
                </div>
              </div>
            </div>

            {/* Coluna da imagem */}
            <div className="order-1 lg:order-2 relative">
              {/* Placeholder para imagem do app */}
              <div className="aspect-[3/4] bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl border border-white/5 flex items-center justify-center relative overflow-hidden">
                {/* Efeito de reflexo */}
                <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-white/10 to-transparent"></div>
                
                {/* Ícone placeholder */}
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl mx-auto flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-white/80">Preview do App</div>
                    <div className="text-xs text-gray-400">Adicione sua imagem aqui</div>
                  </div>
                </div>
                
                {/* Elementos decorativos internos */}
                <div className="absolute bottom-6 left-6 w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full opacity-60"></div>
                <div className="absolute bottom-4 left-6 w-14 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full opacity-40"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Elementos decorativos refinados */}
        <div className="absolute top-20 sm:top-32 left-4 sm:left-8 w-20 h-20 sm:w-32 sm:h-32 bg-gradient-to-br from-white/3 to-transparent rounded-full blur-2xl sm:blur-3xl"></div>
        <div className="absolute bottom-20 sm:bottom-40 right-6 sm:right-12 w-24 h-24 sm:w-40 sm:h-40 bg-gradient-to-tl from-white/2 to-transparent rounded-full blur-2xl sm:blur-3xl"></div>
        <div className="absolute top-1/2 left-8 sm:left-16 w-16 h-16 sm:w-24 sm:h-24 bg-white/3 rounded-full blur-xl sm:blur-2xl"></div>

        {/* Grid pattern sutil */}
        <div className="absolute inset-0 opacity-[0.015]" 
             style={{
               backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
               backgroundSize: '30px 30px'
             }}>
        </div>
      </div>
    </main>
  );
}
