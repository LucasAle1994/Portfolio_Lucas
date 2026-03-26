import { NextResponse, NextRequest } from 'next/server';
import { ProjectController } from '@/modules/projects/controllers';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
  const controller = new ProjectController();
  return controller.getAll();
}

export async function POST(request: Request) {
  const controller = new ProjectController();
  return controller.create(request);
}

