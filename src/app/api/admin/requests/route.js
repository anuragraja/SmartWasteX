import { NextResponse } from 'next/server';
import { getAuthUser, authorizeRoles } from '@/lib/auth';
import PendingRequest from '@/models/PendingRequest';

export async function GET(request) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const roleError = authorizeRoles(user, 'admin');
    if (roleError) return roleError;

    const requests = await PendingRequest.find({}).sort('-createdAt');
    return NextResponse.json({ success: true, data: requests }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
