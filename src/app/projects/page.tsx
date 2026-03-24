import Navbar from '@/components/layout/Navbar';
import AnimatedSection from '@/components/ui/AnimatedSection';
import MotionButton from '@/components/ui/MotionButton';
import { motion } from 'framer-motion';

export default function ProjectsPage() {
  return (
    <>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-24">
        <AnimatedSection delay={0.2} className="text-center mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-black via-gray-900 to-blue-900 bg-clip-text text-transparent mb-6"
          >
            Projects
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed"
          >
            Showcasing my latest work and innovative projects built with modern technologies.
          </motion.p>
        </AnimatedSection>
        
        <AnimatedSection delay={0.4}>
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {[1,2,3,4,5,6].map((i, index) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white/50 dark:bg-black/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 dark:border-gray-800/50 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-2xl hover:shadow-black/10 hover:-translate-y-4 cursor-pointer transition-all duration-500"
                whileHover={{ scale: 1.02, rotateX: 2 }}
              >
                <motion.div 
                  className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-xl mb-6 overflow-hidden relative"
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 opacity-0"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
                <motion.h3 
                  className="text-2xl font-bold mb-3 bg-gradient-to-r from-black to-gray-800 bg-clip-text text-transparent cursor-text"
                  whileHover={{ backgroundImage: 'linear-gradient(to right, #2563eb, #9333ea)' }}
                >
                  Project {i}
                </motion.h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  Innovative web application built with Next.js 15, TypeScript, Tailwind CSS and Prisma. 
                  Featuring modern UI/UX design and scalable backend architecture.
                </p>
                <div className="flex gap-3 flex-wrap">
                  <motion.span 
                    className="px-4 py-1 bg-black/10 dark:bg-white/10 text-sm rounded-full text-gray-700 dark:text-gray-300 cursor-default"
                    whileHover={{ scale: 1.05 }}
                  >
                    Next.js
                  </motion.span>
                  <motion.span 
                    className="px-4 py-1 bg-black/10 dark:bg-white/10 text-sm rounded-full text-gray-700 dark:text-gray-300 cursor-default"
                    whileHover={{ scale: 1.05 }}
                  >
                    TypeScript
                  </motion.span>
                  <motion.span 
                    className="px-4 py-1 bg-black/10 dark:bg-white/10 text-sm rounded-full text-gray-700 dark:text-gray-300 cursor-default"
                    whileHover={{ scale: 1.05 }}
                  >
                    Tailwind
                  </motion.span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatedSection>
        
        <AnimatedSection delay={0.6} className="text-center mt-24">
          <MotionButton href="/projects" variant="primary">
            Load More Projects
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </MotionButton>
        </AnimatedSection>
      </main>
    </>
  );
}

