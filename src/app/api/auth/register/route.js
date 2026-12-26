import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/db';
import User from '@/models/User';
import PendingRequest from '@/models/PendingRequest';

function sendTokenResponse(user, statusCode) {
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
    { status: statusCode }
  );
}

export async function POST(request) {
  try {
    await connectDB();
    const { name, email, password, role = 'public', area } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, error: 'Name, email and password are required' },
        { status: 400 }
      );
    }

    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return NextResponse.json(
        { success: false, error: 'An account with this email already exists' },
        { status: 400 }
      );
    }

    if (role === 'public' || role === 'admin') {
      const user = await User.create({
        name,
        email: email.toLowerCase(),
        password,
        role,
        area: area || '',
        isApproved: true,
      });
      return sendTokenResponse(user, 201);
    }

    const pendingExists = await PendingRequest.findOne({ email: email.toLowerCase() });
    if (pendingExists) {
      return NextResponse.json(
        { success: false, error: 'A registration request with this email is already pending' },
        { status: 400 }
      );
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const pendingReq = await PendingRequest.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role,
      area: area || '',
    });

    return NextResponse.json(
      {
        success: true,
        message: `Your ${role.replace('_', ' ')} account request has been submitted. The Admin will review and approve your account.`,
        data: {
          id: pendingReq._id,
          name: pendingReq.name,
          email: pendingReq.email,
          role: pendingReq.role,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('Register error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
