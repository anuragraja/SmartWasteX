'use client';

import dynamic from 'next/dynamic';
import ProtectedRoute from '@/components/ProtectedRoute';

const HeatmapClient = dynamic(() => import('@/components/HeatmapClient'), {
  ssr: false,
  loading: () => (
    <div className="h-[calc(100vh-6rem)] flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-green-200 border-t-[#10B981] rounded-full animate-spin"></div>
    </div>
  ),
});

export default function HeatmapPage() {
  return (
    <ProtectedRoute allowedRoles={['admin', 'society_head']}>
      <HeatmapClient />
    </ProtectedRoute>
  );
}
