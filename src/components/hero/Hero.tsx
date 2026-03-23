'use client';

import { Canvas } from '@react-three/fiber';
import Scene from './Scene';
import { Suspense } from 'react';

export default function Hero() {
  return (
    <div className="relative h-[100vh] w-full overflow-hidden">
      {/* 3D Canvas */}
      <Canvas
        className="absolute inset-0 z-0"
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ alpha: true, antialias: true }}
        shadows
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>

      {/* Content overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center text-white backdrop-blur-sm">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 bg-gradient-to-r from-white via-gray-200 to-white/80 bg-clip-text text-transparent drop-shadow-2xl">
            LUCAS
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl font-light mb-12 max-w-2xl mx-auto leading-relaxed opacity-95 drop-shadow-lg">
            Full Stack Developer crafting innovative digital experiences in the{' '}
            <span className="font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              3D Web Era
            </span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/projects"
              className="group px-10 py-6 bg-white/20 backdrop-blur-sm text-white rounded-3xl font-semibold text-lg border border-white/30 shadow-2xl hover:shadow-white/50 hover:bg-white/30 hover:scale-[1.05] transition-all duration-500 flex items-center gap-3 hover:backdrop-blur-md"
            >
              Explore Work
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="/contact"
              className="px-10 py-6 border-2 border-white/40 rounded-3xl font-semibold text-lg hover:bg-white hover:text-gray-900 transition-all duration-300 backdrop-blur-sm shadow-xl hover:shadow-2xl hover:scale-[1.05]"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-5 pointer-events-none bg-gradient-to-b from-black/20 via-transparent to-black/40" />
    </div>
  );
}

