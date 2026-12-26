import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import User from '@/models/User';

export async function GET(request) {
  try {
    const { errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const topUsers = await User.find({ role: 'public' })
      .sort('-ecoPoints')
      .limit(3)
      .select('name ecoPoints area');

    return NextResponse.json({ success: true, data: topUsers }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
