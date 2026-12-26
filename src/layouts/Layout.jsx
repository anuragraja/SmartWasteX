'use client';

import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';

const Layout = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden text-gray-900">
      <div className="hidden md:block z-20">
        <Sidebar />
      </div>

      <div className="flex-1 flex flex-col overflow-hidden relative">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-4 pb-24 md:pb-6 md:p-8 relative z-0">
          {children}
        </main>
      </div>

      <div className="md:hidden z-20">
        <Sidebar mobile />
      </div>
    </div>
  );
};

export default Layout;
