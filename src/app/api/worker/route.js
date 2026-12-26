import { NextResponse } from 'next/server';
import { getAuthUser, authorizeRoles } from '@/lib/auth';
import User from '@/models/User';
import WorkerTask from '@/models/WorkerTask';

export async function GET(request) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const roleError = authorizeRoles(user, 'admin', 'society_head');
    if (roleError) return roleError;

    const workers = await User.find({ role: 'worker' });

    let workerStats = await Promise.all(
      workers.map(async (worker) => {
        const tasks = await WorkerTask.find({ worker: worker._id });
        const completedTasks = tasks.filter((t) => t.status === 'Completed').length;
        const totalTasks = tasks.length;
        const performance = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 100;
        const areas = [...new Set(tasks.map((t) => t.area))];

        return {
          _id: worker._id,
          worker: { name: worker.name, email: worker.email },
          areasCovered: areas,
          uploadsCount: completedTasks,
          performance,
          lastActive: worker.createdAt,
        };
      })
    );

    workerStats.sort((a, b) => b.performance - a.performance || b.uploadsCount - a.uploadsCount);
    workerStats = workerStats.map((w, index) => ({ ...w, ranking: index + 1 }));

    return NextResponse.json({ success: true, data: workerStats }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
