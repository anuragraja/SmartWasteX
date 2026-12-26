import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectDB from '@/lib/db';
import User from '@/models/User';
import PendingRequest from '@/models/PendingRequest';

export async function POST(request) {
  try {
    await connectDB();
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Please provide email and password' },
        { status: 400 }
      );
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

    if (!user) {
      const pending = await PendingRequest.findOne({ email: email.toLowerCase() });
      if (pending && pending.status === 'Pending') {
        return NextResponse.json(
          {
            success: false,
            error: 'Your account is pending Admin approval. You will be notified once approved.',
          },
          { status: 401 }
        );
      }
      if (pending && pending.status === 'Rejected') {
        return NextResponse.json(
          {
            success: false,
            error: 'Your account request was rejected. Please contact Admin.',
          },
          { status: 401 }
        );
      }
      return NextResponse.json(
        { success: false, error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return NextResponse.json(
        { success: false, error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    if (!user.isApproved) {
      return NextResponse.json(
        {
          success: false,
          error: 'Your account has not been approved yet. Please contact Admin.',
        },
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
    console.error('Login error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
