import { NextResponse, NextRequest } from 'next/server';
import { ProjectController } from '@/modules/projects/controllers';

const controller = new ProjectController();

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = params?.id;
  return controller.getById(id);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = params.id!;
  return controller.update(id, request);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = params.id!;
  return controller.delete(id);
}
