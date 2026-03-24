'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ProjectType } from '@/modules/projects/types/project';

interface ProjectCardProps {
  project: ProjectType;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const firstImage = project.images[0] || '/placeholder-project.jpg';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="group cursor-pointer bg-white/70 dark:bg-black/70 backdrop-blur-sm rounded-3xl p-8 border border-white/50 dark:border-black/50 hover:border-blue-300/50 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 hover:-translate-y-3 h-full"
      whileHover={{ scale: 1.02, rotateX: 1 }}
    >
      <div className="relative h-56 rounded-2xl overflow-hidden mb-6 group-hover:scale-105 transition-transform duration-500">
        <img
          src={firstImage}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      <motion.h3 
        className="text-2xl font-bold mb-4 text-gray-900 dark:text-white leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
        whileHover={{ y: -2 }}
      >
        {project.title}
      </motion.h3>

      <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed line-clamp-3">
        {project.description}
      </p>

      <div className="flex gap-4">
        {project.githubUrl && (
          <Link
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 bg-gray-900/90 dark:bg-white/10 text-white dark:text-gray-200 backdrop-blur-sm rounded-xl font-medium hover:bg-gray-800 dark:hover:bg-white/20 transition-all duration-300 border border-white/20 dark:border-black/40 hover:shadow-lg hover:shadow-gray-900/20"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.058-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.176 2.873.171 3.176.768.84 1.239 1.91 1.239 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386-.001-6.627-5.376-12.001-12.002-12.001z"/>
            </svg>
            GitHub
          </Link>
        )}

        {project.demoUrl && (
          <Link
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white backdrop-blur-sm rounded-xl font-medium hover:from-blue-700 hover:to-purple-700 hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300"
          >
            Live Demo
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>
        )}
      </div>
    </motion.div>
  );
}

