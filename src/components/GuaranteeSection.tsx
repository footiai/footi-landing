'use client';
import { useState } from 'react';

export default function GuaranteeSection() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="relative section-refined">
      <div className="container-refined max-w-4xl">
        {/* Section Title refinado */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-refined-xl font-bold text-white mb-3 sm:mb-4">
            <span className="gradient-text-accent-refined">
              Garantia de 7 Dias
            </span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Teste sem riscos e veja os resultados
          </p>
        </div>

        {/* Guarantee Card compacto e interativo */}
        <div 
          className="glass-refined-heavy rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center relative overflow-hidden hover-lift glow-refined-subtle hover:glow-refined-moderate cursor-pointer transition-all duration-500"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Background pattern sutil */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-4 right-4 w-16 h-16 border border-white/10 rounded-full"></div>
            <div className="absolute bottom-4 left-4 w-12 h-12 border border-white/5 rounded-lg rotate-45"></div>
          </div>

          {/* Guarantee Badge interativo */}
          <div className="relative z-10 mb-6">
            <div className={`inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 glass-refined-light rounded-2xl mb-4 transition-all duration-300 ${isHovered ? 'scale-110' : ''}`}>
              <div className="text-center">
                <div className="text-white font-bold text-lg sm:text-xl">7</div>
                <div className="text-gray-300 text-xs font-semibold">DIAS</div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 space-y-4 sm:space-y-6">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
              Reembolso Total se Não Lucrar
            </h3>
            
            <p className="text-gray-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Siga nossa gestão por 7 dias. Se ficar no vermelho, devolvemos{' '}
              <span className="text-white font-semibold">100% do seu dinheiro</span>
            </p>

            {/* Features compactas */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-6">
              {[
                { icon: "⚡", title: "Sem Burocracia" },
                { icon: "💰", title: "Reembolso 100%" },
                { icon: "🎯", title: "Total Confiança" }
              ].map((item, index) => (
                <div key={index} className="glass-refined-light rounded-lg p-3 sm:p-4 hover-scale">
                  <div className="text-lg sm:text-xl mb-1">{item.icon}</div>
                  <p className="text-white font-semibold text-xs sm:text-sm">{item.title}</p>
                </div>
              ))}
            </div>

            {/* CTA Button compacto */}
            <div className="mt-6">
              <button className="btn-primary-refined text-white px-6 py-3 sm:px-8 sm:py-4 rounded-xl text-base sm:text-lg font-bold hover-lift focus-refined w-full sm:w-auto">
                <span className="relative z-10 flex items-center justify-center">
                  <span>🛡️ Começar com Garantia</span>
                </span>
              </button>
            </div>

            {/* Disclaimer compacto */}
            <p className="text-gray-500 text-xs leading-relaxed max-w-lg mx-auto">
              * Válido seguindo nossa gestão de banca rigorosamente
            </p>
          </div>
        </div>

        {/* Stats de confiança */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6 sm:mt-8">
          {[
            { number: "7", label: "Dias Grátis" },
            { number: "100%", label: "Reembolso" },
            { number: "0", label: "Taxas" },
            { number: "24h", label: "Suporte" }
          ].map((stat, index) => (
            <div key={index} className="glass-refined-light rounded-lg p-3 sm:p-4 text-center hover-lift">
              <div className="text-lg sm:text-xl font-bold text-white mb-1">{stat.number}</div>
              <div className="text-xs sm:text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
