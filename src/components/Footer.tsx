export default function Footer() {
  return (
    <footer className="relative section-refined border-t border-white/5">
      <div className="container-refined">
        <div className="text-center space-y-8 sm:space-y-12">
          {/* Logo e Copyright refinados */}
          <div className="flex flex-col items-center space-y-4 sm:space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 glass-refined-light rounded-xl flex items-center justify-center">
                <div className="w-4 h-4 bg-gradient-to-br from-white via-gray-200 to-gray-400 rounded-lg"></div>
              </div>
              <div className="text-xl font-bold gradient-text-refined">
                Footi AI
              </div>
            </div>
            <p className="text-gray-400 text-sm sm:text-base">
              © 2025 Footi AI • Todos os direitos reservados
            </p>
          </div>

          {/* Links refinados */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
            {[
              "Política de Privacidade",
              "Termos de Uso", 
              "Suporte"
            ].map((link, index) => (
              <a 
                key={index}
                href="#" 
                className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-300 hover-lift"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Aviso Legal refinado */}
          <div className="max-w-4xl mx-auto">
            <div className="glass-refined-light rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-yellow-500/20">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 glass-refined rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-yellow-400 text-sm">⚠️</span>
                </div>
                <div>
                  <p className="text-yellow-400 font-semibold text-xs sm:text-sm mb-2">
                    Aviso Legal Importante
                  </p>
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                    Conteúdo exclusivo para maiores de 18 anos. Taxa de acerto refere-se a dados históricos e não garante resultados futuros. 
                    Aposte com responsabilidade usando no máximo 1-3% da sua banca por entrada.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Info Cards refinados */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {[
              {
                icon: "🔞",
                title: "+18 Anos", 
                subtitle: "Conteúdo adulto"
              },
              {
                icon: "⚖️",
                title: "Jogo Responsável",
                subtitle: "Aposte com consciência"
              },
              {
                icon: "🇧🇷", 
                title: "Empresa Brasileira",
                subtitle: "Suporte nacional"
              }
            ].map((item, index) => (
              <div key={index} className="glass-refined-light rounded-xl p-4 hover-lift">
                <div className="w-10 h-10 glass-refined rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-lg">{item.icon}</span>
                </div>
                <p className="text-white font-semibold text-xs sm:text-sm mb-1">{item.title}</p>
                <p className="text-gray-400 text-xs">{item.subtitle}</p>
              </div>
            ))}
          </div>

          {/* Linha final refinada */}
          <div className="pt-6 sm:pt-8 border-t border-white/5">
            <p className="text-gray-500 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
              Tecnologia de ponta para as melhores recomendações de apostas esportivas. 
              Desenvolvido no Brasil com IA avançada.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
