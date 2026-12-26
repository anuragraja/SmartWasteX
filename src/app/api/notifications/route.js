import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import Notification from '@/models/Notification';

export async function GET(request) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const notifications = await Notification.find({ user: user._id }).sort('-createdAt');
    return NextResponse.json({ success: true, data: notifications }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}

export async function POST(request) {
  try {
    const { errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const { userId, title, message, type } = await request.json();
    const notification = await Notification.create({
      user: userId,
      title,
      message,
      type: type || 'Alert',
    });

    return NextResponse.json({ success: true, data: notification }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
