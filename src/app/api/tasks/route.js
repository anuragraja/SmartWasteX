import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import WorkerTask from '@/models/WorkerTask';

export async function GET(request) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const query = {};
    if (user.role === 'worker') {
      query.worker = user._id;
    } else if (user.role === 'society_head') {
      if (user.area) {
        query.area = { $regex: new RegExp(`^${user.area}$`, 'i') };
      }
    }

    const tasks = await WorkerTask.find(query)
      .populate('complaint worker assignedBy')
      .sort('-createdAt');

    return NextResponse.json({ success: true, data: tasks }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
