import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

async function ensureUser(userId: string) {
  try {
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
  } catch {
    // Database unavailable - return null
    return null;
  }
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

    const user = await ensureUser(userId);
    
    // If database is unavailable, return a mock response
    if (!user) {
      const body = await req.json();
      return NextResponse.json({
        id: Date.now().toString(),
        title: body.title,
        template: body.template || 'medical-infographic',
        data: body.data,
        userId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    }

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
    // Fallback for serverless environments
    try {
      const body = await req.json();
      return NextResponse.json({
        id: Date.now().toString(),
        title: body.title,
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
