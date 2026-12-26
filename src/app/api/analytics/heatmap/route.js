import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import Complaint from '@/models/Complaint';

export async function GET(request) {
  try {
    const { errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const complaints = await Complaint.find().select('location aiAnalysis.wasteLevel area title');
    const mapData = complaints.map((c) => ({
      _id: c._id,
      area: c.area,
      title: c.title,
      location: c.location,
      status: c.aiAnalysis.wasteLevel,
    }));

    return NextResponse.json({ success: true, data: mapData }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
