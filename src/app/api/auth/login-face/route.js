import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectDB from '@/lib/db';
import User from '@/models/User';

const euclideanDistance = (desc1, desc2) => {
  if (desc1.length !== desc2.length) return Infinity;
  let sum = 0;
  for (let i = 0; i < desc1.length; i++) {
    sum += Math.pow(desc1[i] - desc2[i], 2);
  }
  return Math.sqrt(sum);
};

export async function POST(request) {
  try {
    await connectDB();
    const { email, faceDescriptor } = await request.json();

    if (!email || !faceDescriptor || !Array.isArray(faceDescriptor)) {
      return NextResponse.json(
        { success: false, error: 'Email and face descriptor are required' },
        { status: 400 }
      );
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Invalid email or face descriptor' },
        { status: 401 }
      );
    }

    if (!user.isApproved) {
      return NextResponse.json(
        { success: false, error: 'Your account has not been approved yet. Please contact Admin.' },
        { status: 401 }
      );
    }

    if (!user.faceDescriptor || user.faceDescriptor.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'No face data registered for this account. Please login with password to register your face.',
        },
        { status: 400 }
      );
    }

    const distance = euclideanDistance(user.faceDescriptor, faceDescriptor);
    const THRESHOLD = 0.5;

    if (distance > THRESHOLD) {
      return NextResponse.json(
        { success: false, error: 'Face not recognized. Please try again or use password.' },
        { status: 401 }
      );
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    return NextResponse.json(
      {
        success: true,
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          area: user.area,
          isApproved: user.isApproved,
        },
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('Login Face Error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
