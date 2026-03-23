import { NextResponse } from 'next/server';
// import { ProjectController } from '@/modules/projects/controllers';

export async function GET() {
  // const controller = new ProjectController();
  // return controller.getAllProjects();
  
  return NextResponse.json({ message: 'Projects API - delegate to controller coming soon' });
}
