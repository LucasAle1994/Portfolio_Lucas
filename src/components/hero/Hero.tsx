'use client';

export default function Hero() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-black">
      {/* Animated background particles */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-2 h-2 bg-white/30 rounded-full animate-ping delay-1000" />
        <div className="absolute top-40 left-20 w-3 h-3 bg-white/20 rounded-full animate-pulse delay-2000" />
        <div className="absolute bottom-40 right-40 w-4 h-4 bg-white/25 rounded-full animate-bounce delay-3000" />
        <div className="absolute bottom-20 left-32 w-1.5 h-1.5 bg-white/35 rounded-full animate-ping" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center text-white">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 bg-gradient-to-r from-white via-gray-100 to-blue-100 bg-clip-text text-transparent drop-shadow-2xl animate-float">
            LUCAS EZEQUIEL ALE
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl font-light mb-12 max-w-2xl mx-auto leading-relaxed opacity-95 drop-shadow-lg">
            Full Stack Developer crafting innovative digital experiences
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/projects"
              className="group px-10 py-6 bg-white/10 backdrop-blur-sm text-white rounded-3xl font-semibold text-lg border border-white/20 shadow-2xl hover:shadow-white/40 hover:bg-white/20 hover:scale-105 transition-all duration-500 flex items-center gap-3"
            >
              Explore Work
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="/contact"
              className="px-10 py-6 border-2 border-white/30 rounded-3xl font-semibold text-lg hover:bg-white hover:text-gray-900 hover:shadow-2xl hover:scale-105 transition-all duration-500 backdrop-blur-sm shadow-xl"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}

