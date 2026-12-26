import { NextResponse } from 'next/server';
import { getAuthUser, authorizeRoles } from '@/lib/auth';
import WorkerTask from '@/models/WorkerTask';

export async function GET(request) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const roleError = authorizeRoles(user, 'worker');
    if (roleError) return roleError;

    const tasks = await WorkerTask.find({ worker: user._id })
      .populate('complaint')
      .sort('-createdAt');

    return NextResponse.json({ success: true, data: tasks }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
