'use client';

import api from '@/config/api';
import { useContext, useEffect, useState, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { Bell, LogOut, Settings, ChevronDown } from 'lucide-react';
import { AuthContext } from '@/context/AuthContext';
import toast from 'react-hot-toast';

const Topbar = () => {
  const { user, logout, token } = useContext(AuthContext);
  const router = useRouter();
  const pathname = usePathname();
  const [unreadCount, setUnreadCount] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const prevLatestIdRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!user || !token) return;

    const fetchNotifications = async (showToastOnNew = false) => {
      try {
        const res = await api.get(`/api/notifications`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const list = res.data.data || [];
        const unread = list.filter((n) => !n.isRead).length;
        setUnreadCount(unread);

        if (list.length > 0) {
          const latest = list[0];
          if (showToastOnNew && prevLatestIdRef.current && latest._id !== prevLatestIdRef.current && !latest.isRead) {
            toast(latest.message, {
              icon: latest.type === 'Task' ? '🚧' : '🔔',
              style: {
                borderRadius: '4px',
                background: '#fff',
                color: '#111827',
                border: '1px solid #E5E7EB',
              },
            });
          }
          prevLatestIdRef.current = latest._id;
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchNotifications(false);
    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') {
        fetchNotifications(true);
      }
    }, 60000);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        fetchNotifications(true);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [user, token]);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const getPageTitle = () => {
    const path = pathname?.split('/')[1] || 'Dashboard';
    return path.charAt(0).toUpperCase() + path.slice(1).replace('-', ' ');
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-10">
      <div className="flex items-center min-w-0">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight truncate">{getPageTitle()}</h2>
      </div>

      <div className="flex items-center space-x-6">
        <Link href="/notifications" className="relative text-gray-500 hover:text-gray-900 transition-colors">
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
          )}
        </Link>

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center space-x-2 focus:outline-none group"
          >
            <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center text-gray-600 border border-gray-200 uppercase text-sm font-semibold group-hover:border-gray-300 transition-colors">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-sm border border-gray-200 py-1 z-50">
              <div className="px-4 py-2 border-b border-gray-100 mb-1">
                <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
                <p className="text-xs text-gray-500 capitalize">{user?.role?.replace('_', ' ')}</p>
              </div>
              <Link
                href="/settings"
                onClick={() => setIsDropdownOpen(false)}
                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                <Settings className="w-4 h-4 mr-2 text-gray-400" />
                Settings
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
