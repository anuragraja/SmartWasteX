import { NextResponse } from 'next/server';
import { getAuthUser, authorizeRoles } from '@/lib/auth';
import WorkerTask from '@/models/WorkerTask';
import WorkerAnalytics from '@/models/WorkerAnalytics';
import Complaint from '@/models/Complaint';
import Notification from '@/models/Notification';

export async function PUT(request, context) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const roleError = authorizeRoles(user, 'worker');
    if (roleError) return roleError;

    const { id } = await context.params;
    const { status } = await request.json();

    const task = await WorkerTask.findById(id);
    if (!task) {
      return NextResponse.json({ success: false, error: 'Task not found' }, { status: 404 });
    }
    if (task.worker.toString() !== user._id.toString()) {
      return NextResponse.json({ success: false, error: 'Not authorized' }, { status: 403 });
    }

    task.status = status;
    if (status === 'Completed') {
      task.completedAt = Date.now();

      let analytics = await WorkerAnalytics.findOne({ worker: user._id });
      if (!analytics) analytics = await WorkerAnalytics.create({ worker: user._id });
      analytics.completedTasks += 1;
      await analytics.save();

      const complaint = await Complaint.findById(task.complaint);
      if (complaint) {
        complaint.status = 'Resolved';
        await complaint.save();

        await Notification.create({
          user: complaint.reportedBy,
          title: 'Task Completed',
          message: `Your complaint in ${complaint.area} has been resolved!`,
          type: 'Success',
        });
      }
    }

    await task.save();
    return NextResponse.json({ success: true, data: task }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
