import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

async function ensureUser(userId: string) {
  let user = await db.user.findUnique({ where: { id: userId } });
  if (!user) {
    user = await db.user.create({
      data: {
        id: userId,
        email: `demo-${userId}@seerahpro.com`,
        name: 'مستخدم تجريبي',
      },
    });
  }
  return user;
}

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

    await ensureUser(userId);

    const { id } = await params;
    const body = await req.json();

    const existing = await db.resume.findFirst({ where: { id, userId } });
    if (!existing) {
      return NextResponse.json({ error: 'السيرة الذاتية غير موجودة' }, { status: 404 });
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
    return NextResponse.json({ error: 'حدث خطأ في الخادم' }, { status: 500 });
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
    const existing = await db.resume.findFirst({ where: { id, userId } });
    if (!existing) {
      return NextResponse.json({ error: 'السيرة الذاتية غير موجودة' }, { status: 404 });
    }

    await db.resume.delete({ where: { id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete resume error:', error);
    return NextResponse.json({ error: 'حدث خطأ في الخادم' }, { status: 500 });
  }
}
