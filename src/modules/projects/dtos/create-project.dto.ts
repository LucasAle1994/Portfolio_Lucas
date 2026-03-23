export interface CreateProjectDto {
  title: string;
  description: string;
  images: string[];
  githubUrl?: string;
  demoUrl?: string;
}
