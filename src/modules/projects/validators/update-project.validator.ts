import { UpdateProjectDto } from '../dtos/update-project.dto';

export function validateUpdateProject(data: unknown): UpdateProjectDto {
  if (typeof data !== 'object' || data === null) {
    throw new Error('Data must be an object');
  }

  const { title, description, images, githubUrl, demoUrl } = data as Record<string, unknown>;
  const result: UpdateProjectDto = {};

  // Title (optional)
  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim().length === 0) {
      throw new Error('Title must be a non-empty string or undefined');
    }
    result.title = title.trim();
  }

  // Description (optional)
  if (description !== undefined) {
    if (typeof description !== 'string' || description.trim().length === 0) {
      throw new Error('Description must be a non-empty string or undefined');
    }
    result.description = description.trim();
  }

  // Images (optional)
  if (images !== undefined) {
    if (!Array.isArray(images) || images.length === 0) {
      throw new Error('Images must be a non-empty array of strings or undefined');
    }
    for (const image of images) {
      if (typeof image !== 'string') {
        throw new Error('All images must be strings');
      }
    }
    result.images = images;
  }

  // githubUrl (optional)
  if (githubUrl !== undefined) {
    if (typeof githubUrl !== 'string') {
      throw new Error('githubUrl must be a string or undefined');
    }
    result.githubUrl = githubUrl;
  }

  // demoUrl (optional)
  if (demoUrl !== undefined) {
    if (typeof demoUrl !== 'string') {
      throw new Error('demoUrl must be a string or undefined');
    }
    result.demoUrl = demoUrl;
  }

  return result as UpdateProjectDto;
}
