'use client';

import { useState, useEffect } from 'react';

export default function PricingSection() {
  const [currentStake, setCurrentStake] = useState<number>(50);
  const [showComparison, setShowComparison] = useState<boolean>(false);
  const [monthlyStakeSpent, setMonthlyStakeSpent] = useState<number>(0);
  const [potentialProfit, setPotentialProfit] = useState<number>(0);

  useEffect(() => {
    // Calcular gasto mensal com stakes atuais (assumindo 15 apostas/mês)
    const monthlyBets = 15;
    const monthly = currentStake * monthlyBets;
    setMonthlyStakeSpent(monthly);

    // Calcular lucro potencial com Footi AI (94.7% taxa de acerto, odds 1.85)
    const hitRate = 0.947;
    const averageOdds = 1.85;
    const wins = monthlyBets * hitRate;
    const losses = monthlyBets * (1 - hitRate);
    const profit = (wins * currentStake * (averageOdds - 1)) - (losses * currentStake);
    setPotentialProfit(profit);
  }, [currentStake]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const handleRevealPricing = () => {
    setShowComparison(true);
  };

  return (
    <section id="precos" className="relative section-refined">
      <div className="container-refined">
        {/* Section Title refinado */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-refined-2xl font-bold text-white mb-4 sm:mb-6">
            {!showComparison ? (
              <>
                💰 <span className="gradient-text-green-refined">Análise Personalizada</span> 📊
              </>
            ) : (
              <>
                Planos{' '}
                <span className="gradient-text-accent-refined">
                  Transparentes
                </span>
              </>
            )}
          </h2>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            {!showComparison ? (
              <>🎯 Descubra quanto você <span className="text-cyan-400 font-semibold">economiza e lucra</span> com a Footi AI</>
            ) : (
              "Sem pegadinhas, sem taxas escondidas. Escolha o plano ideal para começar a lucrar hoje mesmo"
            )}
          </p>
        </div>

        {!showComparison ? (
          /* Interactive Stake Analysis */
          <div className="max-w-2xl mx-auto mb-12">
            <div className="glass-refined-heavy rounded-2xl p-8 hover-lift glow-refined-moderate">
              {/* Input Section */}
              <div className="text-center mb-8">
                <label className="block text-white text-xl font-semibold mb-6">
                  💵 <span className="text-cyan-400">Qual sua stake média atual por aposta?</span>
                </label>
                
                <div className="relative max-w-sm mx-auto mb-8">
                  <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                    R$
                  </span>
                  <input
                    type="number"
                    value={currentStake}
                    onChange={(e) => setCurrentStake(Number(e.target.value) || 0)}
                    className="w-full pl-12 pr-4 py-4 text-2xl font-bold text-center glass-refined border border-white/20 rounded-2xl text-white placeholder-gray-400 focus-refined transition-all duration-300"
                    placeholder="50"
                    min="10"
                    max="10000"
                  />
                  
                  <div className="mt-4">
                    <div className="inline-block px-3 py-1 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full">
                      <span className="text-xs text-blue-400 font-medium">
                        {currentStake >= 200 ? '🔥 Stakes altas!' : currentStake >= 100 ? '💪 Stakes médias!' : currentStake >= 50 ? '👍 Bom valor!' : '🚀 Vamos começar!'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ROI Highlight */}
              <div className="glass-refined-light rounded-xl p-6 mb-8 border border-cyan-500/20 text-center">
                <div className="flex items-center justify-center mb-4">
                  <span className="text-3xl mr-3">🚀</span>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Potencial de {((potentialProfit / monthlyStakeSpent) * 100).toFixed(0)}% de ROI
                    </h3>
                    <p className="text-cyan-400 text-sm">
                      Transforme {formatCurrency(monthlyStakeSpent)} gastos em {formatCurrency(potentialProfit)} lucros mensais
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA to reveal pricing */}
              <div className="text-center">
                <button 
                  onClick={handleRevealPricing}
                  className="btn-primary-refined text-white px-12 py-5 rounded-2xl text-xl font-bold hover-lift glow-refined-strong focus-refined"
                >
                  <span className="relative z-10">🎯 Ver Planos e Economizar Agora</span>
                </button>
                <p className="text-gray-400 text-sm mt-4">
                  ✨ Descubra como investir menos e lucrar mais
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* Original Pricing Cards - show after interaction */
          <div>
            {/* Pricing Cards refinados */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
          {/* Monthly Plan */}
          <div className="group relative">
            <div className="glass-refined-heavy rounded-2xl sm:rounded-3xl p-6 sm:p-8 hover-lift glow-refined-subtle hover:glow-refined-moderate h-full relative overflow-hidden">
              {/* Background pattern sutil */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-4 right-4 w-16 h-16 sm:w-20 sm:h-20 border border-white/10 rounded-2xl rotate-12"></div>
                <div className="absolute bottom-4 left-4 w-8 h-8 sm:w-12 sm:h-12 border border-white/5 rounded-full"></div>
              </div>

              {/* Plan Badge refinado */}
              <div className="inline-flex items-center glass-refined-light rounded-full px-4 py-2 mb-6 relative z-10 border border-white/5">
                <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
                <span className="text-white text-sm font-semibold">Plano Mensal</span>
              </div>

              {/* Price refinado */}
              <div className="mb-6 relative z-10">
                <div className="flex items-baseline mb-2">
                  <span className="text-4xl sm:text-5xl md:text-6xl font-bold text-white">R$ 69</span>
                  <span className="text-xl sm:text-2xl text-gray-400">,90</span>
                </div>
                <p className="text-gray-400 text-sm sm:text-base">por mês, sem compromisso</p>
              </div>

              {/* Comparison Box */}
              <div className="glass-refined-light rounded-xl p-4 mb-6 border border-green-500/20 relative z-10">
                <div className="text-center space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400">Lucro potencial:</span>
                    <span className="text-green-400 font-bold">{formatCurrency(potentialProfit)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400">Custo mensal:</span>
                    <span className="text-red-400 font-semibold">- R$ 69,90</span>
                  </div>
                  <div className="flex justify-between items-center text-sm pt-2 border-t border-white/10">
                    <span className="text-gray-400 font-semibold">Lucro líquido:</span>
                    <span className="text-green-400 font-bold">{formatCurrency(potentialProfit - 69.90)}</span>
                  </div>
                </div>
              </div>

              {/* Features refinadas */}
              <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-10 relative z-10">
                {[
                  "15+ Sinais diários de alta precisão",
                  "Gestão inteligente de banca",
                  "Análises em tempo real",
                  "Suporte especializado 24/7",
                  "Curso completo de apostas"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-4 h-4 sm:w-5 sm:h-5 glass-refined rounded-full flex items-center justify-center flex-shrink-0">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full"></div>
                    </div>
                    <span className="text-white text-sm sm:text-base">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button refinado */}
              <button className="w-full btn-refined text-white py-3 sm:py-4 px-6 rounded-xl sm:rounded-2xl font-bold text-base sm:text-lg hover-lift focus-refined relative z-10">
                Começar Agora
              </button>
            </div>
          </div>

          {/* Annual Plan */}
          <div className="group relative">
            <div className="glass-refined-heavy rounded-2xl sm:rounded-3xl p-6 sm:p-8 hover-lift glow-refined-moderate hover:glow-refined-strong h-full relative overflow-hidden border border-white/20">
              {/* Background pattern sutil */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-4 left-4 w-12 h-12 sm:w-16 sm:h-16 border border-white/15 rounded-2xl -rotate-12"></div>
                <div className="absolute bottom-4 right-4 w-18 h-18 sm:w-24 sm:h-24 border border-white/10 rounded-full"></div>
              </div>

              {/* Most Popular Badge dentro do card */}
              <div className="flex justify-between items-center mb-6 relative z-10">
                <div className="inline-flex items-center glass-refined-light rounded-full px-4 py-2 border border-white/10">
                  <div className="w-2 h-2 bg-gradient-to-r from-white to-gray-300 rounded-full mr-2"></div>
                  <span className="text-white text-sm font-semibold">Plano Anual</span>
                </div>
                <div className="glass-refined-heavy border border-white/20 text-white px-3 py-1 rounded-full font-bold text-xs glow-refined-moderate">
                  ⭐ MAIS POPULAR
                </div>
              </div>

              {/* Price refinado */}
              <div className="mb-6 relative z-10">
                <div className="flex items-baseline mb-3">
                  <span className="text-4xl sm:text-5xl md:text-6xl font-bold text-white">R$ 297</span>
                  <span className="text-xl sm:text-2xl text-gray-400">,00</span>
                </div>
                <div className="glass-refined-light rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/10 mb-4">
                  <p className="text-white font-semibold text-sm sm:text-base mb-1">
                    💰 Economia de 64% • Apenas R$ 24,75/mês
                  </p>
                  <p className="text-gray-400 text-xs sm:text-sm">
                    Economize R$ 541,80 por ano
                  </p>
                </div>
              </div>

              {/* Comparison Box Annual */}
              <div className="glass-refined-light rounded-xl p-4 mb-6 border border-green-500/20 relative z-10">
                <div className="text-center space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400">Lucro potencial/ano:</span>
                    <span className="text-green-400 font-bold">{formatCurrency(potentialProfit * 12)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400">Custo anual:</span>
                    <span className="text-red-400 font-semibold">- R$ 297,00</span>
                  </div>
                  <div className="flex justify-between items-center text-sm pt-2 border-t border-white/10">
                    <span className="text-gray-400 font-semibold">Lucro líquido/ano:</span>
                    <span className="text-green-400 font-bold">{formatCurrency((potentialProfit * 12) - 297)}</span>
                  </div>
                </div>
              </div>

              {/* Features refinadas */}
              <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-10 relative z-10">
                {[
                  "15+ Sinais diários de alta precisão",
                  "Gestão inteligente de banca",
                  "Análises em tempo real",
                  "Suporte especializado 24/7",
                  "Curso completo de apostas"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-4 h-4 sm:w-5 sm:h-5 glass-refined rounded-full flex items-center justify-center flex-shrink-0">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full"></div>
                    </div>
                    <span className="text-white text-sm sm:text-base">{feature}</span>
                  </div>
                ))}
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 glass-refined-light rounded-full flex items-center justify-center flex-shrink-0 border border-white/20">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gradient-to-r from-white to-gray-300 rounded-full"></div>
                  </div>
                  <span className="text-white font-semibold text-sm sm:text-base">🎁 4 meses de desconto</span>
                </div>
              </div>

              {/* CTA Button refinado */}
              <button className="w-full btn-primary-refined text-white py-3 sm:py-4 px-6 rounded-xl sm:rounded-2xl font-bold text-base sm:text-lg hover-lift focus-refined relative z-10">
                Garantir Desconto de 64%
              </button>
            </div>
          </div>
        </div>

        {/* Bottom guarantees refinadas */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {[
            {
              icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
              title: "Pagamento 100% Seguro",
              subtitle: "Criptografia SSL 256-bits"
            },
            {
              icon: "M13 10V3L4 14h7v7l9-11h-7z",
              title: "Acesso Instantâneo", 
              subtitle: "Comece a lucrar em 2 minutos"
            },
            {
              icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
              title: "Garantia de 7 Dias",
              subtitle: "Teste sem riscos"
            }
          ].map((item, index) => (
            <div key={index} className="glass-refined-light rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center hover-lift">
              <div className="w-10 h-10 sm:w-12 sm:h-12 glass-refined rounded-lg sm:rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4 hover-scale">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                </svg>
              </div>
              <p className="text-white font-semibold text-sm sm:text-base mb-1 sm:mb-2">{item.title}</p>
              <p className="text-gray-400 text-xs sm:text-sm">{item.subtitle}</p>
            </div>
          ))}
        </div>
          </div>
        )}
      </div>
    </section>
  );
}
