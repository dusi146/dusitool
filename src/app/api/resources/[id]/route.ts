import { NextResponse } from 'next/server';
import { updateResource, deleteResource } from '@/lib/db';
import { ResourceInput } from '@/lib/types';

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id;
    const body = (await request.json()) as Partial<ResourceInput>;
    const updated = await updateResource(id, body);
    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id;
    await deleteResource(id);
    return NextResponse.json({ success: true, message: 'Đã xóa tài nguyên' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
