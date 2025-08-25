export default function TechPartnersSection() {
  return (
    <section className="relative z-10 py-16 px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
            Parceiros de{' '}
            <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
              Tecnologia
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            Tecnologia de ponta para resultados excepcionais
          </p>
        </div>

        {/* Partners Carousel */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 overflow-hidden">
          <div className="relative">
            {/* Gradient overlays for smooth edges */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-black/20 to-transparent z-10"></div>
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-black/20 to-transparent z-10"></div>
            
            {/* Scrolling container */}
            <div className="flex animate-scroll space-x-12 md:space-x-16">
              {/* Logo placeholders - First set */}
              <div className="flex-shrink-0 flex items-center justify-center w-32 h-16 bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
                <span className="text-white font-bold text-sm">ChatGPT</span>
              </div>
              <div className="flex-shrink-0 flex items-center justify-center w-32 h-16 bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
                <span className="text-white font-bold text-sm">Claude</span>
              </div>
              <div className="flex-shrink-0 flex items-center justify-center w-32 h-16 bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
                <span className="text-white font-bold text-sm">FIFA</span>
              </div>
              <div className="flex-shrink-0 flex items-center justify-center w-32 h-16 bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
                <span className="text-white font-bold text-sm">Google</span>
              </div>
              <div className="flex-shrink-0 flex items-center justify-center w-32 h-16 bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
                <span className="text-white font-bold text-sm">CONMEBOL</span>
              </div>
              <div className="flex-shrink-0 flex items-center justify-center w-32 h-16 bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
                <span className="text-white font-bold text-sm">UEFA</span>
              </div>
              
              {/* Duplicate set for seamless loop */}
              <div className="flex-shrink-0 flex items-center justify-center w-32 h-16 bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
                <span className="text-white font-bold text-sm">ChatGPT</span>
              </div>
              <div className="flex-shrink-0 flex items-center justify-center w-32 h-16 bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
                <span className="text-white font-bold text-sm">Claude</span>
              </div>
              <div className="flex-shrink-0 flex items-center justify-center w-32 h-16 bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
                <span className="text-white font-bold text-sm">FIFA</span>
              </div>
              <div className="flex-shrink-0 flex items-center justify-center w-32 h-16 bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
                <span className="text-white font-bold text-sm">Google</span>
              </div>
              <div className="flex-shrink-0 flex items-center justify-center w-32 h-16 bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
                <span className="text-white font-bold text-sm">CONMEBOL</span>
              </div>
              <div className="flex-shrink-0 flex items-center justify-center w-32 h-16 bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
                <span className="text-white font-bold text-sm">UEFA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
