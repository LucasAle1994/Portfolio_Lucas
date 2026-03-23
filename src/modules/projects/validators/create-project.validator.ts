import { CreateProjectDto } from '../dtos/create-project.dto';

export function validateCreateProject(data: unknown): CreateProjectDto {
  if (typeof data !== 'object' || data === null) {
    throw new Error('Data must be an object');
  }

  const { title, description, images, githubUrl, demoUrl } = data as Record<string, unknown>;

  if (typeof title !== 'string' || title.trim().length === 0) {
    throw new Error('Title is required and must be a non-empty string');
  }

  if (typeof description !== 'string' || description.trim().length === 0) {
    throw new Error('Description is required and must be a non-empty string');
  }

  if (!Array.isArray(images) || images.length === 0) {
    throw new Error('Images must be a non-empty array');
  }

  for (const image of images) {
    if (typeof image !== 'string') {
      throw new Error('All images must be strings');
    }
  }

  if (githubUrl !== undefined && typeof githubUrl !== 'string') {
    throw new Error('githubUrl must be a string or undefined');
  }

  if (demoUrl !== undefined && typeof demoUrl !== 'string') {
    throw new Error('demoUrl must be a string or undefined');
  }

  return {
    title: title.trim(),
    description: description.trim(),
    images,
    githubUrl,
    demoUrl,
  } as CreateProjectDto;
}
