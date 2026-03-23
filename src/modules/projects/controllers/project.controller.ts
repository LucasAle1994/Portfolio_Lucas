import { NextResponse } from 'next/server';
import { projectService } from '../services';
import { validateCreateProject } from '../validators/create-project.validator';
import { validateUpdateProject } from '../validators/update-project.validator';
import type { ProjectType } from '../types';

export class ProjectController {
  async getAll(): Promise<NextResponse> {
    try {
      const projects = await projectService.findAll();
      return NextResponse.json(projects);
    } catch (error: any) {
      return NextResponse.json(
        { error: error.message || 'Internal server error' },
        { status: error.code === 'NOT_FOUND' ? 404 : 500 }
      );
    }
  }

  async getById(id: string): Promise<NextResponse> {
    try {
      const project = await projectService.findById(id);
      if (!project) {
        return NextResponse.json({ error: 'Project not found' }, { status: 404 });
      }
      return NextResponse.json(project);
    } catch (error: any) {
      return NextResponse.json(
        { error: error.message || 'Internal server error' },
        { status: error.code === 'NOT_FOUND' ? 404 : 500 }
      );
    }
  }

  async create(request: Request): Promise<NextResponse> {
    try {
      const body = await request.json();
      const data = validateCreateProject(body);
      const project = await projectService.create(data);
      return NextResponse.json(project, { status: 201 });
    } catch (error: any) {
      console.error('Create project error:', error);
      return NextResponse.json(
        { error: error.message || 'Invalid data' },
        { status: 400 }
      );
    }
  }

  async update(id: string, request: Request): Promise<NextResponse> {
    try {
      const body = await request.json();
      const data = validateUpdateProject(body);
      const project = await projectService.update(id, data);
      return NextResponse.json(project);
    } catch (error: any) {
      console.error('Update project error:', error);
      return NextResponse.json(
        { error: error.message || 'Invalid data' },
        { status: error.code === 'NOT_FOUND' ? 404 : 400 }
      );
    }
  }

  async delete(id: string): Promise<NextResponse> {
    try {
      const project = await projectService.delete(id);
      return NextResponse.json(project);
    } catch (error: any) {
      return NextResponse.json(
        { error: error.message || 'Internal server error' },
        { status: error.code === 'NOT_FOUND' ? 404 : 500 }
      );
    }
  }
}
