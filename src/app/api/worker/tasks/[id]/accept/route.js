import { NextResponse } from 'next/server';
import { getAuthUser, authorizeRoles } from '@/lib/auth';
import WorkerTask from '@/models/WorkerTask';
import Complaint from '@/models/Complaint';
import Notification from '@/models/Notification';

export async function PUT(request, context) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const roleError = authorizeRoles(user, 'worker');
    if (roleError) return roleError;

    const { id } = await context.params;
    const { estimatedTime } = await request.json();

    const task = await WorkerTask.findById(id);
    if (!task) {
      return NextResponse.json({ success: false, error: 'Task not found' }, { status: 404 });
    }
    if (task.worker.toString() !== user._id.toString()) {
      return NextResponse.json({ success: false, error: 'Not authorized' }, { status: 403 });
    }

    task.status = 'Accepted';
    task.estimatedTime = estimatedTime;
    task.estimatedArrival = new Date(Date.now() + estimatedTime * 60000);
    await task.save();

    const complaint = await Complaint.findById(task.complaint);
    if (complaint) {
      complaint.status = 'Assigned';
      await complaint.save();

      await Notification.create({
        user: complaint.reportedBy,
        title: 'Worker Accepted Task',
        message: `Worker will arrive in approx ${estimatedTime} minutes.`,
        type: 'Info',
      });
    }

    return NextResponse.json({ success: true, data: task }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
