import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import Complaint from '@/models/Complaint';
import WorkerTask from '@/models/WorkerTask';

export async function GET(request) {
  try {
    const { errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const totalComplaints = await Complaint.countDocuments();
    const resolvedComplaints = await Complaint.countDocuments({ status: 'Resolved' });
    const pendingTasks = await WorkerTask.countDocuments({
      status: { $in: ['Pending', 'Accepted', 'In Progress'] },
    });
    const emergencies = await Complaint.countDocuments({ 'aiAnalysis.priority': 'Emergency' });

    return NextResponse.json(
      {
        success: true,
        data: {
          totalComplaints,
          resolvedComplaints,
          pendingTasks,
          emergencies,
        },
      },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
