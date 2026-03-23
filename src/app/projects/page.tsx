import Navbar from '@/components/layout/Navbar';

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-24">
        <div className="text-center mb-24">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-black via-gray-900 to-blue-900 bg-clip-text text-transparent mb-6">
            Projects
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Showcasing my latest work and innovative projects built with modern technologies.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Placeholder project cards */}
          {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="group bg-white/50 dark:bg-black/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 dark:border-gray-800/50 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-2xl hover:shadow-black/10 transition-all duration-500 hover:-translate-y-2">
              <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-xl mb-6 group-hover:scale-105 transition-transform duration-300" />
              <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-black to-gray-800 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:to-purple-600 transition-all">
                Project {i}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                Innovative web application built with Next.js 15, TypeScript, Tailwind CSS and Prisma. 
                Featuring modern UI/UX design and scalable backend architecture.
              </p>
              <div className="flex gap-3">
                <span className="px-4 py-1 bg-black/10 dark:bg-white/10 text-sm rounded-full text-gray-700 dark:text-gray-300">
                  Next.js
                </span>
                <span className="px-4 py-1 bg-black/10 dark:bg-white/10 text-sm rounded-full text-gray-700 dark:text-gray-300">
                  TypeScript
                </span>
                <span className="px-4 py-1 bg-black/10 dark:bg-white/10 text-sm rounded-full text-gray-700 dark:text-gray-300">
                  Tailwind
                </span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-24">
          <a className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-black to-gray-900 text-white rounded-full font-semibold hover:shadow-xl hover:shadow-black/25 hover:scale-[1.02] transition-all duration-300">
            Load More Projects
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </main>
    </>
  );
}

