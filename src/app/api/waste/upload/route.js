import { NextResponse } from 'next/server';
import { getAuthUser, authorizeRoles } from '@/lib/auth';
import { processUploadedFile } from '@/lib/upload';
import { analyzeWasteImage } from '@/lib/aiService';
import WasteUpload from '@/models/WasteUpload';
import WorkerTracking from '@/models/WorkerTracking';

const FILL_TO_STATUS = { Empty: 'Empty', Low: 'Empty', Medium: 'Medium', Full: 'Full', Overflow: 'Overflow' };
const FILL_TO_QTY = { Empty: 5, Low: 20, Medium: 50, Full: 80, Overflow: 100 };

export async function POST(request) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const roleError = authorizeRoles(user, 'worker', 'admin');
    if (roleError) return roleError;

    const formData = await request.formData();
    const area = formData.get('area');
    const lat = Number(formData.get('lat'));
    const lng = Number(formData.get('lng'));
    const file = formData.get('image');

    let image =
      'https://images.unsplash.com/photo-1605600659873-d808a1d85715?w=500&auto=format&fit=crop&q=60';
    let aiResult = { fillLevel: 'Medium', confidence: null, reason: null };

    if (file && typeof file !== 'string' && file.size > 0) {
      const processed = await processUploadedFile(file, 'smartwaste');
      image = processed.url;
      aiResult = await analyzeWasteImage(processed.base64Data, processed.mimeType);
    }

    const status = FILL_TO_STATUS[aiResult.fillLevel] ?? 'Medium';
    const quantity = FILL_TO_QTY[aiResult.fillLevel] ?? 50;

    const upload = await WasteUpload.create({
      image,
      area,
      status,
      quantity,
      uploadedBy: user._id,
      location: { lat, lng },
    });

    let tracking = await WorkerTracking.findOne({ worker: user._id });
    if (!tracking) {
      tracking = await WorkerTracking.create({
        worker: user._id,
        areasCovered: [area],
        uploadsCount: 1,
      });
    } else {
      if (!tracking.areasCovered.includes(area)) {
        tracking.areasCovered.push(area);
      }
      tracking.uploadsCount += 1;
      tracking.lastActive = Date.now();
      await tracking.save();
    }

    return NextResponse.json(
      {
        success: true,
        data: upload,
        aiAnalysis: {
          status,
          quantity,
          confidence: aiResult.confidence,
          reason: aiResult.reason,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
