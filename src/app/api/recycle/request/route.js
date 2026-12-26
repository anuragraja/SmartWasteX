import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import { processUploadedFile } from '@/lib/upload';
import RecycleRequest from '@/models/RecycleRequest';
import Notification from '@/models/Notification';

export async function POST(request) {
  try {
    const { user, errorResponse } = await getAuthUser(request);
    if (errorResponse) return errorResponse;

    const formData = await request.formData();
    const recyclerId = formData.get('recyclerId');
    const wasteType = formData.get('wasteType');
    const quantity = Number(formData.get('quantity'));
    const pickupAddress = formData.get('pickupAddress');
    const lat = formData.get('lat') ? Number(formData.get('lat')) : undefined;
    const lng = formData.get('lng') ? Number(formData.get('lng')) : undefined;
    const estimatedPrice = Number(formData.get('estimatedPrice'));
    const notes = formData.get('notes');
    const file = formData.get('image');

    let imageUrl =
      'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=500&auto=format&fit=crop&q=60';
    if (file && typeof file !== 'string' && file.size > 0) {
      const processed = await processUploadedFile(file, 'smartwaste-recycle');
      imageUrl = processed.url;
    }

    const recycleReq = await RecycleRequest.create({
      user: user._id,
      recycler: recyclerId,
      wasteType,
      quantity,
      image: imageUrl,
      pickupAddress,
      location: { lat, lng },
      estimatedPrice,
      notes,
    });

    await Notification.create({
      user: recyclerId,
      title: 'New Recycle Request',
      message: `${quantity}kg of ${wasteType} ready for pickup at ${pickupAddress}.`,
      type: 'Alert',
    });

    return NextResponse.json({ success: true, data: recycleReq }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
