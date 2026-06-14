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

export async function GET(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json([]);
    }

    await ensureUser(userId);

    const resumes = await db.resume.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' },
    });

    return NextResponse.json(resumes);
  } catch (error) {
    console.error('Get resumes error:', error);
    return NextResponse.json([]);
  }
}

export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    await ensureUser(userId);

    const body = await req.json();
    const { title, template, data } = body;

    if (!title || !data) {
      return NextResponse.json({ error: 'العنوان والبيانات مطلوبان' }, { status: 400 });
    }

    const resume = await db.resume.create({
      data: {
        title,
        template: template || 'medical-infographic',
        data: JSON.stringify(data),
        userId,
      },
    });

    return NextResponse.json(resume);
  } catch (error) {
    console.error('Create resume error:', error);
    return NextResponse.json({ error: 'حدث خطأ في الخادم' }, { status: 500 });
  }
}
