'use client';

import { useState, useEffect } from 'react';

export default function SocialProofSection() {
  const [currentNotification, setCurrentNotification] = useState(0);
  
  const notifications = [
    "Lucas de São Paulo acabou de assinar",
    "Maria do Rio de Janeiro está lucrando R$ 3.2k",
    "João de Belo Horizonte fez +R$ 1.8k hoje",
    "Ana de Porto Alegre acabou de assinar",
    "Pedro de Salvador lucrou R$ 2.4k esta semana"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentNotification((prev) => (prev + 1) % notifications.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [notifications.length]);

  return (
    <section className="relative section-refined">
      <div className="container-refined">
        {/* Section Title refinado */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-refined-2xl font-bold text-white mb-4 sm:mb-6">
            <span className="gradient-text-accent-refined">
              Prova Social
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Veja os resultados reais dos nossos usuários
          </p>
        </div>

        {/* Real-time Notification refinado */}
        <div className="fixed bottom-4 sm:bottom-6 left-4 sm:left-6 z-40 max-w-xs">
          <div className="glass-refined-heavy rounded-xl p-3 sm:p-4 glow-refined-moderate hover-lift">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse flex-shrink-0"></div>
              <div className="min-w-0">
                <p className="text-green-400 text-xs font-semibold">🔥 Ativo agora</p>
                <p className="text-white text-xs leading-tight">
                  {notifications[currentNotification]}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Screenshots Grid refinado */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-12 sm:mb-16">
          {/* WhatsApp Screenshot 1 */}
          <div className="group">
            <div className="glass-refined-heavy rounded-xl sm:rounded-2xl p-4 sm:p-6 hover-lift glow-refined-subtle hover:glow-refined-moderate relative overflow-hidden">
              {/* Background pattern sutil */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-3 right-3 w-8 h-8 border border-white/10 rounded-full"></div>
                <div className="absolute bottom-3 left-3 w-4 h-4 border border-white/5 rounded-lg"></div>
              </div>

              <div className="relative z-10">
                <div className="glass-refined-light rounded-t-xl p-3 mb-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 glass-refined rounded-full flex items-center justify-center">
                      <span className="text-green-400 text-xs sm:text-sm">✓</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold text-xs sm:text-sm">Footi AI Signals</p>
                      <p className="text-gray-300 text-xs">online agora</p>
                    </div>
                  </div>
                </div>
                <div className="glass-refined rounded-b-xl p-3 space-y-2">
                  <div className="glass-refined-light p-2 rounded-lg text-xs sm:text-sm">
                    <p className="text-green-400 font-semibold mb-1">🎯 ENTRADA CONFIRMADA</p>
                    <p className="text-white">Chelsea x Arsenal</p>
                    <p className="text-gray-300">Over 2.5 gols • Odd: 1.85</p>
                  </div>
                  <div className="glass-refined-light p-2 rounded-lg text-xs sm:text-sm">
                    <p className="text-green-400 font-semibold">✅ GREEN! +R$ 1.850</p>
                  </div>
                  <p className="text-gray-400 text-xs">Hoje às 14:23</p>
                </div>
              </div>
            </div>
          </div>

          {/* WhatsApp Screenshot 2 */}
          <div className="group">
            <div className="glass-refined-heavy rounded-xl sm:rounded-2xl p-4 sm:p-6 hover-lift glow-refined-subtle hover:glow-refined-moderate relative overflow-hidden">
              {/* Background pattern sutil */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-3 left-3 w-6 h-6 border border-white/10 rounded-lg rotate-45"></div>
                <div className="absolute bottom-3 right-3 w-10 h-10 border border-white/5 rounded-full"></div>
              </div>

              <div className="relative z-10">
                <div className="glass-refined-light rounded-t-xl p-3 mb-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 glass-refined rounded-full flex items-center justify-center">
                      <span className="text-blue-400 text-xs sm:text-sm">V</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold text-xs sm:text-sm">Footi AI VIP</p>
                      <p className="text-gray-300 text-xs">online agora</p>
                    </div>
                  </div>
                </div>
                <div className="glass-refined rounded-b-xl p-3 space-y-2">
                  <div className="glass-refined-light p-2 rounded-lg text-xs sm:text-sm">
                    <p className="text-blue-400 font-semibold mb-1">🔥 MÚLTIPLA ESPECIAL</p>
                    <p className="text-white">3 jogos selecionados</p>
                    <p className="text-gray-300">Odd total: 4.2 | Confiança: 87%</p>
                  </div>
                  <div className="glass-refined-light p-2 rounded-lg text-xs sm:text-sm">
                    <p className="text-green-400 font-semibold">✅ ACERTOU! +R$ 4.200</p>
                  </div>
                  <p className="text-gray-400 text-xs">Ontem às 19:45</p>
                </div>
              </div>
            </div>
          </div>

          {/* Telegram Screenshot */}
          <div className="group">
            <div className="glass-refined-heavy rounded-xl sm:rounded-2xl p-4 sm:p-6 hover-lift glow-refined-subtle hover:glow-refined-moderate relative overflow-hidden">
              {/* Background pattern sutil */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-3 right-3 w-8 h-8 border border-white/10 rounded-full"></div>
                <div className="absolute bottom-3 left-3 w-6 h-6 border border-white/5 rounded-lg"></div>
              </div>

              <div className="relative z-10">
                <div className="glass-refined-light rounded-t-xl p-3 mb-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 glass-refined rounded-full flex items-center justify-center">
                      <span className="text-white text-xs sm:text-sm font-bold">F</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold text-xs sm:text-sm">Footi AI Premium</p>
                      <p className="text-gray-300 text-xs">1.2k membros</p>
                    </div>
                  </div>
                </div>
                <div className="glass-refined rounded-b-xl p-3 space-y-2">
                  <div className="glass-refined-light p-2 rounded-lg text-xs sm:text-sm">
                    <p className="text-blue-400 font-semibold mb-1">🚀 ANÁLISE COMPLETA</p>
                    <p className="text-white">Real Madrid vs Barcelona</p>
                    <p className="text-gray-300">Mais de 2.5 gols | Prob: 91%</p>
                  </div>
                  <div className="glass-refined-light p-2 rounded-lg text-xs sm:text-sm">
                    <p className="text-green-400 font-semibold">✅ Resultado: 3-1 | GREEN</p>
                  </div>
                  <p className="text-gray-400 text-xs">2 dias atrás</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats refinadas */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {[
            { number: "15.380", label: "Usuários Ativos" },
            { number: "94.7%", label: "Taxa de Acerto" },
            { number: "R$ 2.1M", label: "Lucro dos Usuários" }
          ].map((stat, index) => (
            <div key={index} className="glass-refined-light rounded-xl sm:rounded-2xl p-6 text-center hover-lift">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
                <span className="gradient-text-accent-refined">
                  {stat.number}
                </span>
              </div>
              <p className="text-gray-400 text-sm sm:text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
