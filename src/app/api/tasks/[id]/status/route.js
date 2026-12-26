import { NextResponse } from 'next/server';
import { getAuthUser, authorizeRoles } from '@/lib/auth';
import WorkerTask from '@/models/WorkerTask';
import Complaint from '@/models/Complaint';
import Notification from '@/models/Notification';
import SocietyRanking from '@/models/SocietyRanking';

export async function PUT(request, context) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const roleError = authorizeRoles(user, 'worker', 'admin');
    if (roleError) return roleError;

    const { id } = await context.params;
    const { status } = await request.json();

    const task = await WorkerTask.findById(id);
    if (!task) {
      return NextResponse.json({ success: false, error: 'Task not found' }, { status: 404 });
    }

    if (user.role === 'worker' && task.worker.toString() !== user._id.toString()) {
      return NextResponse.json(
        { success: false, error: 'Not authorized to update this task' },
        { status: 403 }
      );
    }

    task.status = status;
    if (status === 'Completed') {
      task.completedAt = Date.now();

      if (task.complaint) {
        const complaint = await Complaint.findById(task.complaint);
        if (complaint) {
          complaint.status = 'Resolved';
          await complaint.save();

          const ranking = await SocietyRanking.findOne({
            area: { $regex: new RegExp(`^${task.area}$`, 'i') },
          });
          if (ranking) {
            ranking.cleanlinessReports += 1;
            ranking.score += 2;
            await ranking.save();
          }

          await Notification.create({
            user: complaint.reportedBy,
            title: 'Issue Resolved',
            message: `Your complaint for ${task.area} has been resolved by our worker.`,
            type: 'System',
          });
        }
      }
    }

    await task.save();
    return NextResponse.json({ success: true, data: task }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
