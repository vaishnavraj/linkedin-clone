'use client';

import Link from 'next/link';
import { Avatar } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { useAuthStore } from '@/stores/auth-store';
import { Bookmark, CalendarDays, Hash, Users } from 'lucide-react';

export function Sidebar() {
  const { user } = useAuthStore();

  return (
    <aside className="w-full space-y-3">
      {/* Profile Card */}
      <Card className="overflow-hidden">
        {/* Cover Image */}
        <div className="h-14 bg-gradient-to-r from-brand-500 to-brand-700" />
        <div className="px-4 pb-4 -mt-8 text-center">
          <Link href={`/profile/${user?.id}`}>
            <Avatar
              src={user?.profile?.avatarUrl}
              firstName={user?.firstName}
              lastName={user?.lastName}
              size="lg"
              className="border-2 border-white mx-auto"
            />
          </Link>
          <Link href={`/profile/${user?.id}`} className="block mt-2">
            <h3 className="font-semibold text-sm hover:underline">
              {user?.firstName} {user?.lastName}
            </h3>
          </Link>
          <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">
            {user?.profile?.headline ?? 'Add a headline to your profile'}
          </p>
        </div>

        {/* Stats */}
        <div className="border-t border-gray-100">
          <Link
            href="/network"
            className="flex items-center justify-between px-4 py-2 hover:bg-gray-50 text-xs"
          >
            <span className="text-gray-500">Connections</span>
            <span className="text-brand-500 font-semibold">
              {user?.profile?.connectionCount ?? 0}
            </span>
          </Link>
          <Link
            href={`/profile/${user?.id}`}
            className="flex items-center justify-between px-4 py-2 hover:bg-gray-50 text-xs"
          >
            <span className="text-gray-500">Who viewed your profile</span>
            <span className="text-brand-500 font-semibold">0</span>
          </Link>
        </div>
      </Card>

      {/* Quick Links */}
      <Card className="py-2">
        <Link
          href="/groups"
          className="flex items-center gap-3 px-4 py-2 text-xs text-gray-600 hover:bg-gray-50"
        >
          <Users className="w-4 h-4" />
          Groups
        </Link>
        <Link
          href="/events"
          className="flex items-center gap-3 px-4 py-2 text-xs text-gray-600 hover:bg-gray-50"
        >
          <CalendarDays className="w-4 h-4" />
          Events
        </Link>
        <Link
          href="/bookmarks"
          className="flex items-center gap-3 px-4 py-2 text-xs text-gray-600 hover:bg-gray-50"
        >
          <Bookmark className="w-4 h-4" />
          Saved Items
        </Link>
        <Link
          href="/hashtags"
          className="flex items-center gap-3 px-4 py-2 text-xs text-gray-600 hover:bg-gray-50"
        >
          <Hash className="w-4 h-4" />
          Followed Hashtags
        </Link>
      </Card>
    </aside>
  );
}
