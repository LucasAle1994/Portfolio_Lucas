import { ProjectRepository, type ProjectType } from '../repositories/projectRepository';

export class AppError extends Error {
  constructor(message: string, public code = 'ERROR') {
    super(message);
    this.name = 'AppError';
  }
}

export class ProjectService {
  private repository = new ProjectRepository();

  async create(data: any): Promise<ProjectType> {
    if (!data.title || data.title.trim().length === 0) {
      throw new AppError('Title is required');
    }

    if (!data.description || data.description.trim().length === 0) {
      throw new AppError('Description is required');
    }

    if (!Array.isArray(data.images) || data.images.length === 0) {
      throw new AppError('Images array is required and cannot be empty');
    }

    return this.repository.create(data);
  }

  async findAll(): Promise<ProjectType[]> {
    return this.repository.findAll();
  }

  async findById(id: string): Promise<ProjectType | null> {
    if (!id) {
      throw new AppError('ID is required');
    }

    const project = await this.repository.findById(id);

    if (!project) {
      throw new AppError('Project not found', 'NOT_FOUND');
    }

    return project;
  }

  async update(id: string, data: any): Promise<ProjectType> {
    if (!id) {
      throw new AppError('ID is required');
    }

    if (data.title && data.title.trim().length === 0) {
      throw new AppError('Title cannot be empty');
    }

    if (data.description && data.description.trim().length === 0) {
      throw new AppError('Description cannot be empty');
    }

    return this.repository.update(id, data);
  }

  async delete(id: string): Promise<ProjectType> {
    if (!id) {
      throw new AppError('ID is required');
    }

    return this.repository.delete(id);
  }
}