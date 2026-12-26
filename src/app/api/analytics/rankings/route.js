import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import SocietyRanking from '@/models/SocietyRanking';

export async function GET(request) {
  try {
    const { errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const rankings = await SocietyRanking.find().sort('-score');
    return NextResponse.json({ success: true, data: rankings }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
