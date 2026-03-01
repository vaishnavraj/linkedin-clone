'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Users,
  Briefcase,
  MessageSquare,
  Bell,
  Search,
  GraduationCap,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Avatar } from '@/components/ui/avatar';
import { useAuthStore } from '@/stores/auth-store';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/feed', label: 'Home', icon: Home },
  { href: '/network', label: 'My Network', icon: Users },
  { href: '/jobs', label: 'Jobs', icon: Briefcase },
  { href: '/messaging', label: 'Messaging', icon: MessageSquare },
  { href: '/notifications', label: 'Notifications', icon: Bell },
  { href: '/learning', label: 'Learning', icon: GraduationCap },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Logo + Search */}
          <div className="flex items-center gap-2">
            <Link href="/feed" className="flex items-center gap-1.5 flex-shrink-0">
              <div className="w-8 h-8 bg-brand-500 rounded flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
            </Link>
            <div className="hidden sm:flex items-center bg-gray-100 rounded-md px-3 py-1.5 w-64">
              <Search className="w-4 h-4 text-gray-500 mr-2" />
              <input
                type="text"
                placeholder="Search"
                className="bg-transparent outline-none text-sm w-full"
              />
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const isActive = pathname?.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'flex flex-col items-center px-3 py-1 min-w-[80px] text-xs border-b-2 transition-colors',
                    isActive
                      ? 'border-brand-500 text-brand-600'
                      : 'border-transparent text-gray-500 hover:text-gray-900',
                  )}
                >
                  <Icon className="w-5 h-5 mb-0.5" />
                  <span className="whitespace-nowrap">{label}</span>
                </Link>
              );
            })}

            {/* Profile Dropdown */}
            <div className="relative ml-1">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex flex-col items-center px-3 py-1 text-xs text-gray-500 hover:text-gray-900"
              >
                <Avatar
                  src={user?.profile?.avatarUrl}
                  firstName={user?.firstName}
                  lastName={user?.lastName}
                  size="xs"
                />
                <span className="mt-0.5">Me ▾</span>
              </button>
              {profileOpen && (
                <div className="absolute right-0 top-full mt-1 w-64 bg-white border rounded-lg shadow-lg py-2 z-50">
                  <div className="px-4 py-3 border-b">
                    <div className="flex items-center gap-3">
                      <Avatar
                        src={user?.profile?.avatarUrl}
                        firstName={user?.firstName}
                        lastName={user?.lastName}
                        size="md"
                      />
                      <div>
                        <p className="font-semibold text-sm">
                          {user?.firstName} {user?.lastName}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {user?.profile?.headline ?? 'Add a headline'}
                        </p>
                      </div>
                    </div>
                    <Link
                      href={`/profile/${user?.id}`}
                      className="block mt-3 w-full text-center text-sm py-1 border border-brand-500 text-brand-500 rounded-full hover:bg-brand-50"
                      onClick={() => setProfileOpen(false)}
                    >
                      View Profile
                    </Link>
                  </div>
                  <div className="py-1">
                    <Link
                      href="/settings"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      onClick={() => setProfileOpen(false)}
                    >
                      Settings & Privacy
                    </Link>
                    <button
                      onClick={() => {
                        setProfileOpen(false);
                        logout();
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-gray-600"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <nav className="md:hidden py-3 border-t space-y-1">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const isActive = pathname?.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 rounded-lg text-sm',
                    isActive ? 'bg-brand-50 text-brand-600 font-medium' : 'text-gray-700 hover:bg-gray-50',
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {label}
                </Link>
              );
            })}
            <hr className="my-2" />
            <button
              onClick={() => { logout(); setMobileOpen(false); }}
              className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
            >
              Sign Out
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
