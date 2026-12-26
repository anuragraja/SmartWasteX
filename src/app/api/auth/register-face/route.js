import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import User from '@/models/User';

export async function POST(request) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const { faceDescriptor } = await request.json();
    if (!faceDescriptor || !Array.isArray(faceDescriptor)) {
      return NextResponse.json(
        { success: false, error: 'Valid face descriptor array is required' },
        { status: 400 }
      );
    }

    const dbUser = await User.findById(user._id);
    if (!dbUser) {
      return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });
    }

    dbUser.faceDescriptor = faceDescriptor;
    await dbUser.save();

    return NextResponse.json(
      { success: true, message: 'Face data registered successfully' },
      { status: 200 }
    );
  } catch (err) {
    console.error('Register Face Error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
