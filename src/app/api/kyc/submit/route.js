import { NextResponse } from 'next/server';
import { getAuthUser, authorizeRoles } from '@/lib/auth';
import KYC from '@/models/KYC';

export async function POST(request) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const roleError = authorizeRoles(user, 'worker', 'society_head');
    if (roleError) return roleError;

    const { fullName, aadhaarNumber, address, mobile, area, profilePhotoUrl, documentUrl } =
      await request.json();

    const existingKyc = await KYC.findOne({ user: user._id });
    if (existingKyc && existingKyc.status !== 'rejected') {
      return NextResponse.json({ success: false, error: 'KYC already submitted' }, { status: 400 });
    }

    if (existingKyc && existingKyc.status === 'rejected') {
      existingKyc.fullName = fullName;
      existingKyc.aadhaarNumber = aadhaarNumber;
      existingKyc.address = address;
      existingKyc.mobile = mobile;
      existingKyc.area = area;
      existingKyc.profilePhotoUrl = profilePhotoUrl;
      existingKyc.documentUrl = documentUrl;
      existingKyc.status = 'pending';
      existingKyc.submittedAt = Date.now();
      await existingKyc.save();
      return NextResponse.json({ success: true, data: existingKyc }, { status: 200 });
    }

    const kyc = await KYC.create({
      user: user._id,
      fullName,
      aadhaarNumber,
      address,
      mobile,
      area,
      role: user.role,
      profilePhotoUrl,
      documentUrl,
    });

    return NextResponse.json({ success: true, data: kyc }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
