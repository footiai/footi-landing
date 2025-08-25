'use client';
import { useState, useEffect } from 'react';

export default function Header() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    // Check if popup was already shown
    const popupShown = sessionStorage.getItem('popup-shown');
    
    if (!popupShown) {
      // Show popup after 3 seconds
      const timer = setTimeout(() => {
        setShowPopup(true);
      }, 3000);

      // Hide popup after 8 seconds and mark as shown
      const hideTimer = setTimeout(() => {
        setShowPopup(false);
        sessionStorage.setItem('popup-shown', 'true');
      }, 11000);

      return () => {
        clearTimeout(timer);
        clearTimeout(hideTimer);
      };
    }
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 glass-refined-heavy">
        <div className="container-refined">
          <div className="flex justify-between items-center h-16 sm:h-20">
            {/* Logo refinado */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 glass-refined-light rounded-xl flex items-center justify-center hover-scale">
                <div className="w-4 h-4 sm:w-5 sm:h-5 bg-gradient-to-br from-white via-gray-200 to-gray-400 rounded-lg"></div>
              </div>
              <div className="text-lg sm:text-xl md:text-2xl font-bold gradient-text-refined">
                Footi AI
              </div>
            </div>
            
            {/* Navigation refinada */}
            <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
              <a href="#como-funciona" className="text-sm lg:text-base text-gray-300 hover:text-white transition-all duration-300 font-medium hover-lift">
                Como Funciona
              </a>
              <a href="#resultados" className="text-sm lg:text-base text-gray-300 hover:text-white transition-all duration-300 font-medium hover-lift">
                Resultados
              </a>
              <a href="#precos" className="text-sm lg:text-base text-gray-300 hover:text-white transition-all duration-300 font-medium hover-lift">
                Preços
              </a>
            </nav>
            
            {/* CTA Button refinado */}
            <button className="btn-primary-refined text-white px-4 py-2 sm:px-6 sm:py-3 rounded-xl font-semibold text-sm sm:text-base hover-lift glow-refined-subtle focus-refined">
              <span className="relative z-10">Começar</span>
            </button>
          </div>
        </div>
      </header>

      {/* Popup refinado que aparece e desaparece automaticamente */}
      {showPopup && (
        <div className="fixed top-20 sm:top-24 right-3 sm:right-4 z-40 popup-auto-hide-refined max-w-xs sm:max-w-sm">
          <div className="glass-refined-heavy rounded-2xl p-4 sm:p-5 border-l-2 border-white/30 glow-refined-moderate">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-green-400 rounded-full mt-2 animate-pulse flex-shrink-0"></div>
              <div className="min-w-0">
                <h4 className="text-white font-semibold text-xs sm:text-sm mb-1 leading-tight">
                  🔥 Novo Cliente Ativo
                </h4>
                <p className="text-gray-300 text-xs leading-relaxed">
                  <strong>Carlos M.</strong> acabou de se cadastrar e já lucrou R$ 2.847 em 3 dias
                </p>
                <div className="mt-2 text-xs text-gray-400 flex items-center space-x-2">
                  <span>São Paulo</span>
                  <span>•</span>
                  <span>Agora mesmo</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
