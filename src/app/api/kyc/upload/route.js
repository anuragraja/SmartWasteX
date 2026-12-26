import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import { processUploadedFile } from '@/lib/upload';

export async function POST(request) {
  try {
    const { errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const formData = await request.formData();
    const file = formData.get('file');

    if (!file || typeof file === 'string' || file.size === 0) {
      return NextResponse.json({ success: false, error: 'No file uploaded' }, { status: 400 });
    }

    const { url } = await processUploadedFile(file, 'smartwaste-kyc');
    return NextResponse.json({ success: true, url }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
