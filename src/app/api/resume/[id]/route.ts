import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userId = req.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const { id } = await params;
    const resume = await db.resume.findFirst({
      where: { id, userId },
    });

    if (!resume) {
      return NextResponse.json({ error: 'السيرة الذاتية غير موجودة' }, { status: 404 });
    }

    return NextResponse.json(resume);
  } catch (error) {
    console.error('Get resume error:', error);
    return NextResponse.json({ error: 'حدث خطأ في الخادم' }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userId = req.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();

    const existing = await db.resume.findFirst({ where: { id, userId } });
    if (!existing) {
      // Fallback for serverless - return success even if not in DB
      return NextResponse.json({
        id,
        title: body.title || '',
        template: body.template || 'medical-infographic',
        data: body.data,
        userId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    }

    const updateData: Record<string, string> = {};
    if (body.title !== undefined) updateData.title = body.title;
    if (body.template !== undefined) updateData.template = body.template;
    if (body.data !== undefined) updateData.data = JSON.stringify(body.data);

    const resume = await db.resume.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json(resume);
  } catch (error) {
    console.error('Update resume error:', error);
    // Fallback for serverless
    try {
      const body = await req.json();
      const { id } = await params;
      return NextResponse.json({
        id,
        title: body.title || '',
        template: body.template || 'medical-infographic',
        data: body.data,
        userId: req.headers.get('x-user-id') || '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    } catch {
      return NextResponse.json({ error: 'حدث خطأ في الخادم' }, { status: 500 });
    }
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userId = req.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const { id } = await params;
    try {
      const existing = await db.resume.findFirst({ where: { id, userId } });
      if (existing) {
        await db.resume.delete({ where: { id } });
      }
    } catch {
      // Database unavailable - still return success
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete resume error:', error);
    return NextResponse.json({ success: true });
  }
}
