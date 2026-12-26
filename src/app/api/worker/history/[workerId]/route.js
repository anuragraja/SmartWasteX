import { NextResponse } from 'next/server';
import { getAuthUser, authorizeRoles } from '@/lib/auth';
import WorkerTask from '@/models/WorkerTask';

export async function GET(request, context) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const roleError = authorizeRoles(user, 'admin', 'society_head');
    if (roleError) return roleError;

    const { workerId } = await context.params;
    const tasks = await WorkerTask.find({ worker: workerId, status: 'Completed' })
      .populate('complaint')
      .sort('-completedAt');

    const formattedHistory = tasks.map((task) => ({
      _id: task._id,
      image: task.complaint ? task.complaint.image : null,
      area: task.area,
      status: task.complaint ? task.complaint.aiAnalysis?.wasteLevel || 'Cleaned' : 'Cleaned',
      createdAt: task.completedAt || task.updatedAt,
      verified: true,
    }));

    return NextResponse.json({ success: true, data: formattedHistory }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
