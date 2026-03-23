export default function Home() {
  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-[80vh] text-center">
      <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-black via-gray-900 to-black bg-clip-text text-transparent mb-6">
        Lucas
      </h1>
      <p className="text-2xl md:text-3xl font-semibold text-gray-600 dark:text-gray-400 mb-8 max-w-2xl leading-relaxed">
        Full Stack Developer crafting innovative web experiences with Next.js, React, Tailwind CSS &amp; more.
      </p>
      <nav className="flex flex-col sm:flex-row gap-4">
        <a
          href="/about"
          className="px-8 py-4 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-all duration-300"
        >
          About Me
        </a>
        <a
          href="/projects"
          className="px-8 py-4 border-2 border-black rounded-full font-medium hover:bg-black hover:text-white transition-all duration-300"
        >
          View Projects
        </a>
      </nav>
      <p className="mt-12 text-sm text-gray-500 dark:text-gray-500">
        Portfolio 2026 &copy; Lucas
      </p>
    </main>
  );
}
