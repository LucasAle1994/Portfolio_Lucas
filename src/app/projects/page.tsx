'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/ui/AnimatedSection';
import MotionButton from '@/components/ui/MotionButton';
import ProjectList from '@/components/projects/ProjectList';
import { ProjectType } from '@/modules/projects/types/project';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<ProjectType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProjects() {
      try {
        setLoading(true);
        const res = await fetch('/api/projects', {
          next: { revalidate: 60 },
        });
        
        if (!res.ok) {
          throw new Error('Failed to fetch projects');
        }

        const data = await res.json();
        setProjects(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong');
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  if (loading) {
    return (
      <div className="flex-1 w-full max-w-6xl mx-auto px-4 py-24">
        <AnimatedSection delay={0.2} className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full mx-auto"
          />
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading projects...</p>
        </AnimatedSection>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 w-full max-w-6xl mx-auto px-4 py-24">
        <AnimatedSection delay={0.2} className="text-center">
          <div className="text-red-500 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Error loading projects</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">{error}</p>
          <MotionButton onClick={() => window.location.reload()}>
            Try Again
          </MotionButton>
        </AnimatedSection>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full max-w-6xl mx-auto px-4 py-24">
      <AnimatedSection delay={0.2} className="text-center mb-24">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-black via-gray-900 to-blue-900 bg-clip-text text-transparent mb-6"
        >
          Projects
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed"
        >
          {projects.length > 0 
            ? `Showcasing my latest ${projects.length} project${projects.length === 1 ? '' : 's'}.` 
            : 'No projects yet. Stay tuned!'
          }
        </motion.p>
      </AnimatedSection>

      <AnimatedSection delay={0.4}>
        {projects.length > 0 ? (
          <ProjectList projects={projects} />
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-32"
          >
            <svg className="w-24 h-24 text-gray-300 dark:text-gray-600 mx-auto mb-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">No projects yet</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
              I'm working on some amazing projects. Check back soon for updates!
            </p>
            <MotionButton variant="secondary">
              View Source on GitHub
            </MotionButton>
          </motion.div>
        )}
      </AnimatedSection>

      {projects.length > 0 && (
        <AnimatedSection delay={0.6} className="text-center mt-24">
          <MotionButton variant="primary">
            View All Projects
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </MotionButton>
        </AnimatedSection>
      )}
    </div>
  );
}

