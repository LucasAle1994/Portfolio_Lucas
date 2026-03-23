import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/hero/Hero';
import { Suspense } from 'react';

interface TechStack {
  name: string;
  color: string;
}

export default function Home() {
  const techStack: TechStack[] = [
    { name: 'Next.js', color: 'from-black to-gray-900' },
    { name: 'TypeScript', color: 'from-blue-600 to-blue-700' },
    { name: 'Tailwind', color: 'from-emerald-500 to-teal-600' },
    { name: 'Prisma', color: 'from-pink-500 to-rose-600' },
    { name: 'React', color: 'from-indigo-500 to-purple-600' },
  ];

  return (
    <>
      <Navbar />
      <Suspense fallback={<div className="h-screen bg-gradient-to-b from-gray-950 to-black flex items-center justify-center"><div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin" /></div>}>
        <Hero />
      </Suspense>
      
      {/* Rest of content below hero */}
      <main className="relative -mt-24 pb-24">
        <div className="max-w-6xl mx-auto px-4">
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mb-24 pt-16">
            <div className="text-center group bg-white/50 dark:bg-black/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 dark:border-gray-800/50 hover:shadow-xl hover:shadow-black/10 transition-all">
              <div className="text-4xl md:text-5xl font-black text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                10+
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-medium">Projects</p>
            </div>
            <div className="text-center group bg-white/50 dark:bg-black/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 dark:border-gray-800/50 hover:shadow-xl hover:shadow-black/10 transition-all">
              <div className="text-4xl md:text-5xl font-black text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
                2+
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-medium">Years Exp</p>
            </div>
            <div className="text-center group bg-white/50 dark:bg-black/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 dark:border-gray-800/50 hover:shadow-xl hover:shadow-black/10 transition-all">
              <div className="text-4xl md:text-5xl font-black text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                100%
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-medium">Satisfaction</p>
            </div>
            <div className="text-center group bg-white/50 dark:bg-black/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 dark:border-gray-800/50 hover:shadow-xl hover:shadow-black/10 transition-all">
              <div className="text-4xl md:text-5xl font-black text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                24/7
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-medium">Available</p>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="max-w-4xl mx-auto mb-32">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 bg-gradient-to-r from-gray-900 via-black to-blue-900 bg-clip-text text-transparent">
              Tech Stack
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
              {techStack.map((tech, i) => (
                <div key={i} className="group p-8 rounded-3xl bg-gradient-to-b from-white/60 to-white/30 dark:from-black/40 dark:to-black/20 backdrop-blur-sm border border-gray-200/40 dark:border-gray-800/40 hover:shadow-2xl hover:shadow-gray-900/20 hover:-translate-y-3 transition-all duration-500 cursor-pointer hover:bg-white/80 dark:hover:bg-black/50">
                  <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${tech.color} rounded-2xl flex items-center justify-center shadow-2xl shadow-gray-400/30 dark:shadow-gray-900/50`}>
                    <span className="text-2xl font-black text-white drop-shadow-2xl">{tech.name.charAt(0)}</span>
                  </div>
                  <h3 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-3">{tech.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 text-center leading-tight">
                    Expert level • Daily driver
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

