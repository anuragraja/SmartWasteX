'use client';

import { useContext, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { AuthContext } from '@/context/AuthContext';

const ProtectedRoute = ({ allowedRoles, children }) => {
  const { user, token, loading } = useContext(AuthContext);
  const router = useRouter();
  const pathname = usePathname();

  const needsKycRedirect =
    !loading &&
    token &&
    user &&
    (['worker', 'society_head'].includes(user.role) && !user.kycVerified
      ? pathname !== '/kyc'
      : pathname === '/kyc');

  useEffect(() => {
    if (loading) return;

    if (!token || !user) {
      router.replace('/login');
      return;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
      router.replace('/dashboard');
      return;
    }

    if (['worker', 'society_head'].includes(user.role) && !user.kycVerified) {
      if (pathname !== '/kyc') {
        router.replace('/kyc');
      }
    } else if (pathname === '/kyc') {
      router.replace('/dashboard');
    }
  }, [loading, token, user, allowedRoles, pathname, router]);

  if (loading || !token || !user || (allowedRoles && !allowedRoles.includes(user.role)) || needsKycRedirect) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 border-4 border-green-200 border-t-green-500 rounded-full animate-spin"></div>
          <p className="text-gray-500 font-medium">Loading SmartWasteX...</p>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
