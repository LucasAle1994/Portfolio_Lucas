import { NextResponse, NextRequest } from 'next/server';
import { ProjectController } from '@/modules/projects/controllers';

const controller = new ProjectController();

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!params?.id) {
    return NextResponse.json({ error: 'ID is required' }, { status: 400 });
  }
  return controller.getById(params.id);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!params?.id) {
    return NextResponse.json({ error: 'ID is required' }, { status: 400 });
  }
  return controller.update(params.id, request);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!params?.id) {
    return NextResponse.json({ error: 'ID is required' }, { status: 400 });
  }
  return controller.delete(params.id);
}
