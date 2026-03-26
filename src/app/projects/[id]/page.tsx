import { notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import type { ProjectType } from '@/modules/projects/repositories/projectRepository';
import { ProjectService } from '@/modules/projects/services/projectService';
import MotionButton from '@/components/ui/MotionButton';

export const dynamic = 'force-dynamic';

interface ProjectPageProps {
  params: { id: string };
}

async function fetchProject(id: string): Promise<ProjectType | null> {
  try {
    const projectServiceInstance = new ProjectService(); // ✅ FIX
    return await projectServiceInstance.findById(id);
  } catch (error) {
    return null;
  }
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const project = await fetchProject(params.id);

  if (!project) {
    notFound();
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen py-20 px-4 md:px-8 lg:px-16 container mx-auto max-w-7xl"
    >
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
        {/* Hero Image */}
        <div className="w-full lg:w-1/2 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/5">
          {project.images && project.images.length > 0 ? (
            <div className="relative w-full aspect-video">
              <Image
                src={project.images[0]}
                alt={project.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
          ) : (
            <div className="w-full aspect-video bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
              <span className="text-gray-500 text-lg">Sin imágenes</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="w-full lg:w-1/2 flex flex-col gap-8">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-foreground to-primary/80 bg-clip-text text-transparent mb-6">
              {project.title}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            {project.githubUrl && (
              <MotionButton href={project.githubUrl} variant="secondary" className="gap-2 px-8 py-4 text-lg">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599 .111 .793-.261 .793-.577v-2.234c-3.338 .726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745 .083-.729 .083-.729 1.205 .084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492 .997 .107-.775 .418-1.305 .762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311 .469-2.381 1.236-3.221-.058-.303-.535-1.524 .117-3.176 0 0 1.008-.322 3.301 1.23 .957-.266 1.983-.399 3.003-.404 1.02 .005 2.047 .138 3.006 .404 2.291-1.552 3.297-1.23 3.297-1.23 .653 1.653 .176 2.873 .171 3.176 .768 .84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921 .43 .372 .823 1.102 .823 2.222v3.293c0 .319 .192 .694 .801 .576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                Código fuente
              </MotionButton>
            )}
            {project.demoUrl && (
              <MotionButton href={project.demoUrl} className="gap-2 px-8 py-4 text-lg">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                Demo en vivo
              </MotionButton>
            )}
          </div>

          <MotionButton href="/projects" variant="secondary" className="self-start text-muted-foreground hover:text-foreground transition-colors px-6 py-3 text-base">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Volver a proyectos
          </MotionButton>
        </div>
      </div>
    </motion.div>
  );
}

