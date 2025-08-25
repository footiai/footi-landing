'use client';

import { useState } from 'react';

export default function FAQSection() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const faqs = [
    {
      question: "Preciso entender de futebol para usar?",
      answer: "Não. A IA faz a análise completa — você só copia e cola as entradas recomendadas."
    },
    {
      question: "Posso cancelar a qualquer momento?",
      answer: "Sim. O cancelamento é simples e instantâneo, sem custo adicional ou burocracias."
    },
    {
      question: "Qual o valor mínimo de aposta?",
      answer: "Recomendamos começar com R$ 50 para testar o sistema e ver os primeiros resultados."
    },
    {
      question: "Como recebo as recomendações?",
      answer: "Através do painel web otimizado e, opcionalmente, por notificações no Telegram."
    },
    {
      question: "Tem garantia de reembolso?",
      answer: "Sim. 7 dias para testar sem risco: use, aposte, lucre... Se não ficar satisfeito, reembolso total."
    }
  ];

  return (
    <section className="relative section-refined">
      <div className="container-refined max-w-4xl">
        {/* Section Title refinado */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-refined-2xl font-bold text-white mb-4 sm:mb-6">
            <span className="gradient-text-accent-refined">
              Perguntas Frequentes
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Tire suas dúvidas sobre o Footi AI
          </p>
        </div>

        {/* FAQ Items refinados */}
        <div className="space-y-3 sm:space-y-4 mb-12 sm:mb-16">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="glass-refined-heavy rounded-xl sm:rounded-2xl overflow-hidden hover-lift glow-refined-subtle hover:glow-refined-moderate"
            >
              <button
                className="w-full p-4 sm:p-6 text-left flex justify-between items-center focus-refined"
                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
              >
                <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white pr-4 leading-tight">
                  {faq.question}
                </h3>
                <div
                  className={`w-8 h-8 sm:w-10 sm:h-10 glass-refined-light rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                    openFAQ === index ? 'rotate-45 bg-white/10' : ''
                  }`}
                >
                  <span className="text-white text-lg sm:text-xl font-light">+</span>
                </div>
              </button>
              
              {openFAQ === index && (
                <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                  <div className="border-t border-white/10 pt-4">
                    <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA refinado */}
        <div className="text-center">
          <div className="glass-refined-heavy rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-white/10 hover-lift glow-refined-moderate">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4">
              Ainda tem dúvidas?
            </h3>
            <p className="text-gray-400 text-sm sm:text-base mb-6 leading-relaxed">
              Nossa equipe está disponível 24/7 para te ajudar
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <button className="btn-refined text-white px-6 py-3 sm:px-8 sm:py-4 rounded-xl font-semibold text-sm sm:text-base hover-lift focus-refined">
                💬 Falar com Suporte
              </button>
              <button className="btn-primary-refined text-white px-6 py-3 sm:px-8 sm:py-4 rounded-xl font-semibold text-sm sm:text-base hover-lift focus-refined">
                🚀 Começar Agora
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
