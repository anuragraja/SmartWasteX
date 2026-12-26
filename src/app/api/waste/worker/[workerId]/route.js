import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import WasteUpload from '@/models/WasteUpload';

export async function GET(request, context) {
  try {
    const { errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const { workerId } = await context.params;
    const uploads = await WasteUpload.find({ uploadedBy: workerId }).populate('uploadedBy', 'name');
    return NextResponse.json({ success: true, data: uploads }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
