import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import User from '@/models/User';
import RecycleRequest from '@/models/RecycleRequest';

export async function GET(request) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const dbUser = await User.findById(user._id);
    const requests = await RecycleRequest.find({ user: user._id, status: 'Completed' });

    const totalRecycled = requests.reduce((acc, r) => acc + r.quantity, 0);
    const totalEarnings = requests.reduce((acc, r) => acc + r.estimatedPrice, 0);

    return NextResponse.json(
      {
        success: true,
        data: {
          ecoPoints: dbUser?.ecoPoints || 0,
          totalRecycled,
          totalEarnings,
        },
      },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
