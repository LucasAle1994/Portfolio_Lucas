'use client';

import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/hero/Hero';
import AnimatedSection from '@/components/ui/AnimatedSection';
import MotionButton from '@/components/ui/MotionButton';
import { Suspense } from 'react';
import { motion } from 'framer-motion';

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
      <Suspense fallback={
        <div className="h-screen bg-gradient-to-b from-gray-950 to-black flex items-center justify-center">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full"
          />
        </div>
      }>
        <Hero />
      </Suspense>
      
      <AnimatedSection delay={0.2} className="relative -mt-24 pb-24">
        <div className="max-w-6xl mx-auto px-4">
          
          {/* Stats */}
          <AnimatedSection delay={0.4}>
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mb-24 pt-16"
            >
              <motion.div 
                className="text-center group bg-white/50 dark:bg-black/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 dark:border-gray-800/50 hover:shadow-xl hover:shadow-black/10 cursor-default" 
                whileHover={{ scale: 1.05, y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-4xl md:text-5xl font-black text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300"
                >
                  10+
                </motion.div>
                <p className="text-gray-600 dark:text-gray-400 font-medium">Projects</p>
              </motion.div>

              <motion.div 
                className="text-center group bg-white/50 dark:bg-black/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 dark:border-gray-800/50 hover:shadow-xl hover:shadow-black/10 cursor-default" 
                whileHover={{ scale: 1.05, y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-4xl md:text-5xl font-black text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors duration-300"
                >
                  2+
                </motion.div>
                <p className="text-gray-600 dark:text-gray-400 font-medium">Years Exp</p>
              </motion.div>

              <motion.div 
                className="text-center group bg-white/50 dark:bg-black/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 dark:border-gray-800/50 hover:shadow-xl hover:shadow-black/10 cursor-default" 
                whileHover={{ scale: 1.05, y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-4xl md:text-5xl font-black text-gray-900 mb-2 group-hover:text-purple-600 transition-colors duration-300"
                >
                  100%
                </motion.div>
                <p className="text-gray-600 dark:text-gray-400 font-medium">Satisfaction</p>
              </motion.div>

              <motion.div 
                className="text-center group bg-white/50 dark:bg-black/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 dark:border-gray-800/50 hover:shadow-xl hover:shadow-black/10 cursor-default" 
                whileHover={{ scale: 1.05, y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-4xl md:text-5xl font-black text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors duration-300"
                >
                  24/7
                </motion.div>
                <p className="text-gray-600 dark:text-gray-400 font-medium">Available</p>
              </motion.div>
            </motion.div>
          </AnimatedSection>

          {/* Tech Stack */}
          <AnimatedSection delay={0.6}>
            <div className="max-w-4xl mx-auto mb-32">
              <motion.h2 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-bold text-center mb-20 bg-gradient-to-r from-gray-900 via-black to-blue-900 bg-clip-text text-transparent"
              >
                Tech Stack
              </motion.h2>
              <motion.div 
                className="grid grid-cols-2 md:grid-cols-5 gap-8"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                {techStack.map((tech, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="group p-8 rounded-3xl bg-gradient-to-b from-white/60 to-white/30 dark:from-black/40 dark:to-black/20 backdrop-blur-sm border border-gray-200/40 dark:border-gray-800/40 hover:shadow-2xl hover:shadow-gray-900/20 hover:-translate-y-3 cursor-pointer hover:bg-white/80 dark:hover:bg-black/50 transition-all duration-500"
                    whileHover={{ scale: 1.05, rotateY: 5 }}
                  >
                    <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${tech.color} rounded-2xl flex items-center justify-center shadow-2xl shadow-gray-400/30 dark:shadow-gray-900/50`}>
                      <motion.span 
                        className="text-2xl font-black text-white drop-shadow-2xl"
                        whileHover={{ scale: 1.1, rotate: 360 }}
                        transition={{ duration: 0.4 }}
                      >
                        {tech.name.charAt(0)}
                      </motion.span>
                    </div>
                    <motion.h3 
                      className="text-xl font-bold text-center text-gray-900 dark:text-white mb-3"
                      whileHover={{ color: '#3B82F6' }}
                    >
                      {tech.name}
                    </motion.h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 text-center leading-tight">
                      Expert level • Daily driver
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </AnimatedSection>
    </>
  );
}

