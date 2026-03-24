import { prisma } from '../../../lib/prisma';
import type { ProjectType } from '../types';

export class ProjectRepository {
  async create(data: any): Promise<ProjectType> {
    const project = await prisma.project.create({ data });
    return mapToType(project);
  }

  async findAll(where?: any, orderBy?: any): Promise<ProjectType[]> {
    const projects = await prisma.project.findMany({ 
      where, 
      orderBy: orderBy ?? { createdAt: 'desc' }
    });
    return projects.map(mapToType);
  }

  async findById(id: string): Promise<ProjectType | null> {
    const project = await prisma.project.findUnique({ where: { id } });
    return project ? mapToType(project) : null;
  }

  async update(id: string, data: any): Promise<ProjectType> {
    const project = await prisma.project.update({ 
      where: { id }, 
      data 
    });
    return mapToType(project);
  }

  async delete(id: string): Promise<ProjectType> {
    const project = await prisma.project.delete({ where: { id } });
    return mapToType(project);
  }
}

function mapToType(project: any): ProjectType {
  return {
    id: project.id,
    title: project.title,
    description: project.description,
    images: project.images,
    githubUrl: project.githubUrl,
    demoUrl: project.demoUrl,
    createdAt: project.createdAt,
    updatedAt: project.updatedAt,
  };
}

export const projectRepository = new ProjectRepository();
