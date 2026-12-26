import { NextResponse } from 'next/server';
import { getAuthUser, authorizeRoles } from '@/lib/auth';
import PendingRequest from '@/models/PendingRequest';
import User from '@/models/User';
import Notification from '@/models/Notification';

export async function POST(request, context) {
  try {
    const { user: authUser, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const roleError = authorizeRoles(authUser, 'admin');
    if (roleError) return roleError;

    const { id } = await context.params;
    const { action } = await request.json();

    if (!['approve', 'reject'].includes(action)) {
      return NextResponse.json(
        { success: false, error: 'Action must be approve or reject' },
        { status: 400 }
      );
    }

    const pendingReq = await PendingRequest.findById(id);
    if (!pendingReq) {
      return NextResponse.json({ success: false, error: 'Request not found' }, { status: 404 });
    }
    if (pendingReq.status !== 'Pending') {
      return NextResponse.json({ success: false, error: 'Request already processed' }, { status: 400 });
    }

    if (action === 'approve') {
      const exists = await User.findOne({ email: pendingReq.email });
      if (exists) {
        pendingReq.status = 'Approved';
        await pendingReq.save();
        return NextResponse.json({ success: true, data: pendingReq }, { status: 200 });
      }

      const newUser = await User.create({
        name: pendingReq.name,
        email: pendingReq.email,
        password: 'PLACEHOLDER',
        role: pendingReq.role,
        area: pendingReq.area,
        isApproved: true,
      });

      await User.findByIdAndUpdate(newUser._id, { password: pendingReq.password });

      pendingReq.status = 'Approved';
      await pendingReq.save();

      await Notification.create({
        user: newUser._id,
        title: 'Account Approved ✅',
        message: `Your ${pendingReq.role.replace('_', ' ')} account has been approved by the Admin. You can now log in.`,
        type: 'Approval',
      });
    } else {
      pendingReq.status = 'Rejected';
      await pendingReq.save();
    }

    return NextResponse.json({ success: true, data: pendingReq }, { status: 200 });
  } catch (err) {
    console.error('handleRequest error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
