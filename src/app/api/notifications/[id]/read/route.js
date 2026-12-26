import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import Notification from '@/models/Notification';

export async function PUT(request, context) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const { id } = await context.params;
    const notification = await Notification.findById(id);

    if (!notification || notification.user.toString() !== user._id.toString()) {
      return NextResponse.json({ success: false, error: 'Notification not found' }, { status: 404 });
    }

    notification.isRead = true;
    await notification.save();

    return NextResponse.json({ success: true, data: notification }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
