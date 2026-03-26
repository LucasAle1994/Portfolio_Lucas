import type { ProjectType } from '@/modules/projects/types/project';

// Base API path
const API_BASE = '/api/projects';

// Cloudinary config - UPDATE WITH YOUR VALUES
const CLOUDINARY_CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'demo';
const UPLOAD_PRESET = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'ml_default'; // your unsigned preset
const CLOUDINARY_URL = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;

export type Project = ProjectType;

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}

export const projectService = {
  async getProjects(): Promise<Project[]> {
    const res = await fetch(API_BASE, { 
      method: 'GET',
      cache: 'no-store'
    });
    if (!res.ok) throw new Error('Failed to fetch projects');
    const json: ApiResponse<Project[]> = await res.json();
    return json.data || [];
  },

  async createProject(projectData: Partial<Project> & { images: string[]; title: string; description: string }): Promise<Project> {
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(projectData),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to create project');
    }
    return (await res.json()).data;
  },

  async updateProject(id: string, projectData: Partial<Project>): Promise<Project> {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(projectData),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to update project');
    }
    return (await res.json()).data;
  },

  async deleteProject(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to delete project');
    }
  },

  // Upload multiple images to Cloudinary, return URLs
  async uploadImages(files: File[]): Promise<string[]> {
    const uploadPromises = files.map(async (file) => {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', UPLOAD_PRESET);
      formData.append('folder', 'portfolio-projects'); // organize

      const res = await fetch(CLOUDINARY_URL, {
        method: 'POST',
        body: formData,
      });
      if (!res.ok) throw new Error(`Upload failed for ${file.name}`);
      const data = await res.json();
      return data.secure_url as string;
    });
    return Promise.all(uploadPromises);
  },
};

