import { NextResponse, NextRequest } from 'next/server';
import { ProjectController } from '@/modules/projects/controllers';

const controller = new ProjectController();

export async function GET() {
  return controller.getAll();
}

export async function POST(request: NextRequest) {
  return controller.create(request);
}


