'use client';

import ProtectedRoute from '@/components/ProtectedRoute';
import Layout from '@/layouts/Layout';

export default function DashboardLayout({ children }) {
  return (
    <ProtectedRoute>
      <Layout>{children}</Layout>
    </ProtectedRoute>
  );
}
