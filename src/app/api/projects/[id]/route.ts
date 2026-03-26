import { NextResponse, NextRequest } from 'next/server';
import { ProjectController } from '@/modules/projects/controllers';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const controller = new ProjectController();
  return controller.getById(params.id);
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const controller = new ProjectController();
  return controller.update(params.id, req);
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const controller = new ProjectController();
  return controller.delete(params.id);
}