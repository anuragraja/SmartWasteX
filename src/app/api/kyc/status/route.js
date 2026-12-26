import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import KYC from '@/models/KYC';

export async function GET(request) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const kyc = await KYC.findOne({ user: user._id });
    if (!kyc) {
      return NextResponse.json({ success: true, data: null }, { status: 200 });
    }
    return NextResponse.json({ success: true, data: kyc }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
