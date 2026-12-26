import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import User from '@/models/User';

export async function PUT(request) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const dbUser = await User.findById(user._id);
    if (!dbUser) {
      return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });
    }

    dbUser.isOnline = !dbUser.isOnline;
    await dbUser.save();

    return NextResponse.json({ success: true, data: dbUser }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
