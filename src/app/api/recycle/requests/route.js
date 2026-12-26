import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import RecycleRequest from '@/models/RecycleRequest';

export async function GET(request) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const query = {};
    if (user.role === 'recycler') {
      query.recycler = user._id;
    } else {
      query.user = user._id;
    }

    const requests = await RecycleRequest.find(query)
      .populate('user', 'name email phone')
      .populate('recycler', 'name email phone')
      .sort('-createdAt');

    return NextResponse.json({ success: true, data: requests }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
