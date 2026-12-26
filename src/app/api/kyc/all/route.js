import { NextResponse } from 'next/server';
import { getAuthUser, authorizeRoles } from '@/lib/auth';
import KYC from '@/models/KYC';

export async function GET(request) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const roleError = authorizeRoles(user, 'admin');
    if (roleError) return roleError;

    const kycs = await KYC.find({}).populate('user', 'email name role').sort('-submittedAt');
    return NextResponse.json({ success: true, data: kycs }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
