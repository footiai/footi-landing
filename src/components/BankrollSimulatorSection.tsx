'use client';

import { useState, useEffect } from 'react';

export default function BankrollSimulatorSection() {
  const [bankroll, setBankroll] = useState<number>(1000);
  const [projections, setProjections] = useState({
    conservative: 0,
    moderate: 0,
    aggressive: 0
  });

  useEffect(() => {
    // Cálculos baseados em stakes de 1%, 2% e 3% com 94.7% de assertividade
    const monthlyBets = 15;
    const hitRate = 0.947;
    const averageOdds = 1.85;
    
    const calculateProjection = (stakePercentage: number) => {
      const stakeAmount = bankroll * (stakePercentage / 100);
      const wins = monthlyBets * hitRate;
      const losses = monthlyBets * (1 - hitRate);
      const profit = (wins * stakeAmount * (averageOdds - 1)) - (losses * stakeAmount);
      return profit;
    };

    setProjections({
      conservative: calculateProjection(1),
      moderate: calculateProjection(2),
      aggressive: calculateProjection(3)
    });
  }, [bankroll]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  return (
    <section className="relative section-refined">
      <div className="container-refined max-w-4xl">
        {/* Section Title refinado */}
        <div className="text-center mb-12 sm:mb-16 relative">
          {/* Efeitos decorativos de fundo */}
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <div className="w-32 h-32 bg-gradient-to-br from-green-500 to-cyan-500 rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative">
            <h2 className="text-refined-2xl font-bold text-white mb-4 sm:mb-6">
              💰 <span className="gradient-text-green-refined">
                Simulador de Banca
              </span> 🚀
            </h2>
            <p className="text-gray-300 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              🎯 Descubra quanto <span className="text-cyan-400 font-semibold">sua banca pode render</span> seguindo nossa gestão disciplinada
            </p>
            <div className="mt-4 flex justify-center">
              <div className="px-4 py-2 bg-gradient-to-r from-green-500/10 to-cyan-500/10 rounded-full border border-green-500/20">
                <span className="text-green-400 text-sm font-medium">✨ Taxa de acerto: 94.7%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Calculator refinado */}
        <div className="glass-refined-heavy rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-12 hover-lift glow-refined-moderate">
          {/* Input Section refinado */}
          <div className="text-center mb-8 sm:mb-12 relative">
            <label className="block text-white text-lg sm:text-xl font-semibold mb-6">
              💵 <span className="text-cyan-400">Qual o valor da sua banca inicial?</span>
            </label>
            
            <div className="relative max-w-sm mx-auto mb-12">
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                  R$
                </span>
                <input
                  type="number"
                  value={bankroll}
                  onChange={(e) => setBankroll(Number(e.target.value) || 0)}
                  className="w-full pl-12 pr-4 py-4 sm:py-5 text-2xl sm:text-3xl font-bold text-center glass-refined border border-white/20 rounded-2xl text-white placeholder-gray-400 focus-refined transition-all duration-300"
                  placeholder="1000"
                  min="100"
                  max="1000000"
                />
              </div>
              
              {/* Indicador de valor - mais afastado */}
              <div className="mt-6">
                <div className="inline-block px-3 py-1 bg-gradient-to-r from-green-500/20 to-cyan-500/20 rounded-full">
                  <span className="text-xs text-green-400 font-medium">
                    {bankroll >= 10000 ? '🔥 Banca robusta!' : bankroll >= 5000 ? '💪 Banca sólida!' : bankroll >= 1000 ? '👍 Bom início!' : '🚀 Vamos começar!'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Projections Grid refinado */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8">
            {[
              {
                type: "conservative",
                title: "Conservador",
                subtitle: "Stakes de 1%",
                icon: "🛡️",
                gradient: "from-blue-500/20 to-cyan-500/20",
                borderGradient: "from-blue-500 to-cyan-500",
                value: projections.conservative
              },
              {
                type: "moderate", 
                title: "Moderado",
                subtitle: "Stakes de 2%",
                icon: "⚡",
                gradient: "from-cyan-500/20 to-green-500/20",
                borderGradient: "from-cyan-500 to-green-500",
                value: projections.moderate
              },
              {
                type: "aggressive",
                title: "Agressivo", 
                subtitle: "Stakes de 3%",
                icon: "🚀",
                gradient: "from-green-500/20 to-emerald-500/20",
                borderGradient: "from-green-500 to-emerald-500",
                value: projections.aggressive
              }
            ].map((projection, index) => (
              <div key={index} className="text-center group">
                <div className="relative">
                  {/* Borda gradiente sutil */}
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${projection.borderGradient} rounded-2xl blur-sm opacity-0 group-hover:opacity-20 transition-all duration-700`}></div>
                  
                  <div className="relative glass-refined-light rounded-xl sm:rounded-2xl p-4 sm:p-6 hover-lift overflow-hidden border border-white/10 group-hover:border-white/15 transition-all duration-500">
                    {/* Background gradiente muito sutil */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${projection.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-500`}></div>
                    
                    {/* Elementos decorativos sutis */}
                    <div className="absolute inset-0 overflow-hidden">
                      <div className={`absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br ${projection.gradient} rounded-full blur-xl opacity-10 group-hover:opacity-15 transition-opacity duration-700`}></div>
                      <div className={`absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-tl ${projection.gradient} rounded-full blur-lg opacity-5 group-hover:opacity-10 transition-opacity duration-700`}></div>
                    </div>

                    <div className="relative z-10">
                      {/* Ícone com padrão do botão */}
                      <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto btn-primary-refined rounded-2xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-500">
                        <span className="text-2xl sm:text-3xl">{projection.icon}</span>
                      </div>
                      
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-2 transition-colors duration-500">{projection.title}</h3>
                      <p className="text-gray-400 text-sm mb-4 transition-colors duration-500">{projection.subtitle}</p>
                      
                      {/* Valor com gradiente elegante */}
                      <div className={`text-2xl sm:text-3xl font-bold mb-2 bg-gradient-to-r ${projection.borderGradient} bg-clip-text text-transparent transition-transform duration-500`}>
                        {formatCurrency(projection.value)}
                      </div>
                      
                      <p className="text-gray-400 text-xs uppercase tracking-wider font-medium transition-colors duration-500">
                        💰 Lucro Mensal Estimado
                      </p>
                      
                      {/* Barra de progresso elegante */}
                      <div className="mt-4 h-1 bg-gray-700 rounded-full overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r ${projection.borderGradient} rounded-full transition-all duration-1000`}
                          style={{ width: `${Math.min((projection.value / Math.max(...Object.values(projections))) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Disclaimer refinado */}
          <div className="glass-refined-light rounded-xl p-4 sm:p-6 mb-6 sm:mb-8 border border-yellow-500/20">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 glass-refined rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-yellow-400 text-sm">⚠️</span>
              </div>
              <div>
                <p className="text-yellow-400 font-semibold text-xs sm:text-sm mb-2">Importante:</p>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                  Projeção baseada em nossa taxa de acerto de 94.7% e odds médias de 1.85. 
                  Aposte com responsabilidade seguindo rigorosamente a gestão de banca.
                </p>
              </div>
            </div>
          </div>

          {/* Call to Action refinado */}
          <div className="text-center">
            <p className="text-gray-400 text-sm sm:text-base mb-6">
              Transforme sua banca em uma fonte de renda consistente
            </p>
            <button className="btn-primary-refined text-white px-8 py-4 sm:px-12 sm:py-5 rounded-xl text-lg sm:text-xl font-bold hover-lift glow-refined-strong focus-refined w-full sm:w-auto">
              <span className="relative z-10">🚀 Começar Agora</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
