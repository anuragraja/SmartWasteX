import jwt from 'jsonwebtoken';
import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';

export async function getAuthUser(request) {
  const authHeader = request.headers.get('authorization');
  let token;

  if (authHeader && authHeader.startsWith('Bearer')) {
    token = authHeader.split(' ')[1];
  }

  if (!token) {
    return {
      user: null,
      errorResponse: NextResponse.json(
        { success: false, error: 'Not authorized to access this route' },
        { status: 401 }
      ),
    };
  }

  try {
    await connectDB();
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) {
      return {
        user: null,
        errorResponse: NextResponse.json(
          { success: false, error: 'Not authorized to access this route' },
          { status: 401 }
        ),
      };
    }
    return { user, errorResponse: null };
  } catch (err) {
    return {
      user: null,
      errorResponse: NextResponse.json(
        { success: false, error: 'Not authorized to access this route' },
        { status: 401 }
      ),
    };
  }
}

export function authorizeRoles(user, ...roles) {
  if (!user || !roles.includes(user.role)) {
    return NextResponse.json(
      {
        success: false,
        error: `User role ${user?.role} is not authorized to access this route`,
      },
      { status: 403 }
    );
  }
  return null;
}
