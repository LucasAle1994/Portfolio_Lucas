import Navbar from '@/components/layout/Navbar';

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
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-24">
        <div className="text-center">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black bg-gradient-to-r from-black via-gray-900 to-blue-900 bg-clip-text text-transparent mb-8 leading-tight">
            Lucas
          </h1>
          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-2xl md:text-3xl lg:text-4xl font-light text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
              Full Stack Developer building innovative web experiences with{' '}
              <span className="font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Next.js 15
              </span>
              , React, TypeScript, Tailwind & modern architecture.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="/projects"
                className="group px-10 py-6 bg-black text-white rounded-3xl font-semibold text-lg shadow-2xl shadow-black/20 hover:shadow-black/30 hover:scale-[1.02] transition-all duration-500 flex items-center gap-3"
              >
                View My Work
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="/contact"
                className="px-10 py-6 border-2 border-black rounded-3xl font-semibold text-lg hover:bg-black hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Get In Touch
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mb-24">
            <div className="text-center group">
              <div className="text-4xl md:text-5xl font-black text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                10+
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-medium">Projects</p>
            </div>
            <div className="text-center group">
              <div className="text-4xl md:text-5xl font-black text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
                2+
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-medium">Years Exp</p>
            </div>
            <div className="text-center group">
              <div className="text-4xl md:text-5xl font-black text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                100%
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-medium">Satisfaction</p>
            </div>
            <div className="text-center group">
              <div className="text-4xl md:text-5xl font-black text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                24/7
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-medium">Available</p>
            </div>
          </div>

          {/* Tech Stack Preview */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-black via-gray-900 to-blue-900 bg-clip-text text-transparent">
              Tech I Love
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {techStack.map((tech, i) => (
                <div key={i} className="group p-8 rounded-3xl bg-white/30 dark:bg-black/30 backdrop-blur-sm border border-gray-200/30 dark:border-gray-800/30 hover:shadow-2xl hover:shadow-black/10 hover:bg-white/50 dark:hover:bg-black/50 transition-all duration-500 hover:-translate-y-2">
                  <div className={`w-20 h-20 mx-auto mb-4 bg-gradient-to-br ${tech.color} rounded-2xl flex items-center justify-center`}>
                    <span className="text-2xl font-bold text-white drop-shadow-lg">{tech.name.charAt(0)}</span>
                  </div>
                  <h3 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-2">{tech.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 text-center leading-tight">
                    Daily driver for modern web development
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

