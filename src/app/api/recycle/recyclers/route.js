import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import RecyclerProfile from '@/models/RecyclerProfile';

export async function GET(request) {
  try {
    const { errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const recyclers = await RecyclerProfile.find().populate('user', 'name email phone');
    return NextResponse.json({ success: true, data: recyclers }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
