import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import RecycleRequest from '@/models/RecycleRequest';
import User from '@/models/User';
import Notification from '@/models/Notification';

export async function PUT(request, context) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const { id } = await context.params;
    const { status, scheduledDate, scheduledTime } = await request.json();

    const recycleReq = await RecycleRequest.findById(id);
    if (!recycleReq) {
      return NextResponse.json({ success: false, error: 'Request not found' }, { status: 404 });
    }

    if (user.role !== 'recycler' && user.role !== 'admin') {
      return NextResponse.json({ success: false, error: 'Not authorized' }, { status: 403 });
    }

    recycleReq.status = status;
    if (scheduledDate) recycleReq.scheduledDate = scheduledDate;
    if (scheduledTime) recycleReq.scheduledTime = scheduledTime;

    if (status === 'Completed') {
      recycleReq.ecoPointsEarned = Math.floor(recycleReq.quantity * 10);

      const userRecord = await User.findById(recycleReq.user);
      if (userRecord) {
        userRecord.ecoPoints = (userRecord.ecoPoints || 0) + recycleReq.ecoPointsEarned;
        await userRecord.save();
      }
    }

    await recycleReq.save();

    let message = `Your recycling request status is now ${status}.`;
    if (status === 'Scheduled') {
      message = `Pickup scheduled for ${new Date(scheduledDate).toLocaleDateString()} at ${scheduledTime}.`;
    } else if (status === 'Completed') {
      message = `Recycling completed! You earned ${recycleReq.ecoPointsEarned} EcoPoints.`;
    }

    await Notification.create({
      user: recycleReq.user,
      title: 'Recycle Request Update',
      message,
      type: status === 'Completed' ? 'Success' : 'Info',
    });

    return NextResponse.json({ success: true, data: recycleReq }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
