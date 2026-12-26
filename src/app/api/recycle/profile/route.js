import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import RecyclerProfile from '@/models/RecyclerProfile';

export async function POST(request) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const { prices, companyName, address } = await request.json();
    let profile = await RecyclerProfile.findOne({ user: user._id });

    if (!profile) {
      profile = await RecyclerProfile.create({
        user: user._id,
        companyName: companyName || user.name,
        address: address || 'Default Address',
        prices: prices || {},
      });
    } else {
      if (prices) profile.prices = { ...profile.prices, ...prices };
      if (companyName) profile.companyName = companyName;
      if (address) profile.address = address;
      await profile.save();
    }

    return NextResponse.json({ success: true, data: profile }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
