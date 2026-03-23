// src/modules/projects/types/project.ts
export interface ProjectType {
  id: string;
  title: string;
  description: string;
  images: string[];
  githubUrl?: string;
  demoUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}
