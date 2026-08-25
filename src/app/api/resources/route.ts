import { NextResponse } from 'next/server';
import { fetchResources, createResource } from '@/lib/db';
import { ResourceInput } from '@/lib/types';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const includeInactive = searchParams.get('all') === 'true';
    const data = await fetchResources(includeInactive);
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ResourceInput;
    if (!body.title || !body.target_link || !body.category) {
      return NextResponse.json(
        { error: 'Tiêu đề, danh mục và link đích là bắt buộc.' },
        { status: 400 }
      );
    }
    const created = await createResource(body);
    return NextResponse.json(created, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
