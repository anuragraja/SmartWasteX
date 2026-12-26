import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import { processUploadedFile } from '@/lib/upload';
import { analyzeWasteImage } from '@/lib/aiAnalysisService';
import Complaint from '@/models/Complaint';
import WorkerTask from '@/models/WorkerTask';
import User from '@/models/User';
import Notification from '@/models/Notification';
import SocietyRanking from '@/models/SocietyRanking';

export async function POST(request) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const formData = await request.formData();
    const title = formData.get('title');
    const description = formData.get('description');
    const area = formData.get('area');
    const lat = Number(formData.get('lat'));
    const lng = Number(formData.get('lng'));
    const file = formData.get('image');

    let imageUrl =
      'https://images.unsplash.com/photo-1605600659873-d808a1d85715?w=500&auto=format&fit=crop&q=60';
    let aiAnalysis = {
      wasteLevel: 'Normal',
      priority: 'Normal',
      overflow: false,
      pollutionScore: 50,
      recyclable: false,
      estimatedSeverity: 'Normal',
    };

    if (file && typeof file !== 'string' && file.size > 0) {
      const processed = await processUploadedFile(file, 'smartwaste');
      imageUrl = processed.url;
      aiAnalysis = await analyzeWasteImage(processed.base64Data, processed.mimeType);
    }

    const complaint = await Complaint.create({
      title,
      description,
      image: imageUrl,
      area,
      location: { lat, lng },
      reportedBy: user._id,
      aiAnalysis,
    });

    let ranking = await SocietyRanking.findOne({ area: { $regex: new RegExp(`^${area}$`, 'i') } });
    if (!ranking) ranking = await SocietyRanking.create({ area });

    ranking.totalComplaints += 1;
    if (aiAnalysis.overflow) ranking.overflows += 1;
    ranking.score -= aiAnalysis.pollutionScore / 10;
    await ranking.save();

    const worker =
      (await User.findOne({ role: 'worker', area: { $regex: new RegExp(`^${area}$`, 'i') } })) ||
      (await User.findOne({ role: 'worker' }));

    if (worker) {
      const task = await WorkerTask.create({
        title: `Auto-Assigned: ${title}`,
        complaint: complaint._id,
        worker: worker._id,
        area,
        location: { lat, lng },
        priority: aiAnalysis.priority,
      });

      complaint.assignedTask = task._id;
      complaint.status = 'Assigned';
      await complaint.save();

      await Notification.create({
        user: worker._id,
        title: 'New Task Assigned',
        message: `New ${aiAnalysis.priority} priority task in ${area}`,
        type: 'Task',
      });

      if (['Emergency', 'High'].includes(aiAnalysis.priority)) {
        const admins = await User.find({ role: 'admin' });
        await Promise.all(
          admins.map((admin) =>
            Notification.create({
              user: admin._id,
              title: `${aiAnalysis.priority} Priority Alert`,
              message: `${aiAnalysis.priority} priority complaint reported in ${area}`,
              type: 'Alert',
            })
          )
        );
      }
    }

    return NextResponse.json({ success: true, data: complaint }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}

export async function GET(request) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const query = {};
    if (user.role === 'society_head') {
      if (user.area) {
        query.area = { $regex: new RegExp(`^${user.area}$`, 'i') };
      }
    } else if (user.role === 'public') {
      query.reportedBy = user._id;
    }

    const complaints = await Complaint.find(query)
      .populate('reportedBy', 'name email role')
      .populate({
        path: 'assignedTask',
        populate: { path: 'worker', select: 'name email phone' },
      })
      .sort('-createdAt');

    return NextResponse.json({ success: true, data: complaints }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
