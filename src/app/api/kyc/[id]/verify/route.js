import { NextResponse } from 'next/server';
import { getAuthUser, authorizeRoles } from '@/lib/auth';
import KYC from '@/models/KYC';
import User from '@/models/User';
import Notification from '@/models/Notification';

export async function PUT(request, context) {
  try {
    const { user: authUser, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const roleError = authorizeRoles(authUser, 'admin');
    if (roleError) return roleError;

    const { id } = await context.params;
    const { status } = await request.json();

    if (!['approved', 'rejected'].includes(status)) {
      return NextResponse.json(
        { success: false, error: 'Status must be approved or rejected' },
        { status: 400 }
      );
    }

    const kyc = await KYC.findById(id);
    if (!kyc) {
      return NextResponse.json({ success: false, error: 'KYC not found' }, { status: 404 });
    }

    kyc.status = status;
    kyc.verifiedAt = Date.now();
    await kyc.save();

    if (status === 'approved') {
      const kycUser = await User.findById(kyc.user);
      if (kycUser) {
        kycUser.kycVerified = true;
        kycUser.profileImage = kyc.profilePhotoUrl;
        await kycUser.save();
      }
    }

    await Notification.create({
      user: kyc.user,
      title: status === 'approved' ? 'KYC Approved ✅' : 'KYC Rejected ❌',
      message:
        status === 'approved'
          ? 'Your KYC has been verified successfully.'
          : 'Your KYC was rejected. Please re-submit.',
      type: 'Approval',
    });

    return NextResponse.json({ success: true, data: kyc }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
