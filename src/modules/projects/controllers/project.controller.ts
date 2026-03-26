import { NextResponse } from 'next/server';
import { ProjectService } from '../services/projectService';
import { validateCreateProject } from '../validators/create-project.validator';
import { validateUpdateProject } from '../validators/update-project.validator';

export class ProjectController {
  private service = new ProjectService(); 

  async getAll() {
    try {
      const projects = await this.service.findAll();
      return NextResponse.json(projects);
    } catch (error: any) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }
  }

  async getById(id: string) {
    try {
      const project = await this.service.findById(id);
      return NextResponse.json(project);
    } catch (error: any) {
      return NextResponse.json(
        { error: error.message },
        { status: error.code === 'NOT_FOUND' ? 404 : 500 }
      );
    }
  }

  async create(request: Request) {
    try {
      const body = await request.json();
      const data = validateCreateProject(body);

      const project = await this.service.create(data);
      return NextResponse.json(project, { status: 201 });
    } catch (error: any) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }
  }

  async update(id: string, request: Request) {
    try {
      const body = await request.json();
      const data = validateUpdateProject(body);

      const project = await this.service.update(id, data);
      return NextResponse.json(project);
    } catch (error: any) {
      return NextResponse.json(
        { error: error.message },
        { status: error.code === 'NOT_FOUND' ? 404 : 400 }
      );
    }
  }

  async delete(id: string) {
    try {
      const project = await this.service.delete(id);
      return NextResponse.json(project);
    } catch (error: any) {
      return NextResponse.json(
        { error: error.message },
        { status: error.code === 'NOT_FOUND' ? 404 : 500 }
      );
    }
  }
}