'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Avatar } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api';
import { formatRelativeTime } from '@/lib/utils';
import {
  Bell,
  ThumbsUp,
  MessageCircle,
  UserPlus,
  Briefcase,
  CheckCheck,
  Loader2,
} from 'lucide-react';
import Link from 'next/link';

const iconMap: Record<string, typeof Bell> = {
  REACTION: ThumbsUp,
  COMMENT: MessageCircle,
  CONNECTION_REQUEST: UserPlus,
  CONNECTION_ACCEPTED: UserPlus,
  JOB_APPLICATION: Briefcase,
};

export default function NotificationsPage() {
  const queryClient = useQueryClient();

  const { data: notifData, isLoading } = useQuery({
    queryKey: ['notifications'],
    queryFn: async () => {
      const res = await api.notifications.getAll({ page: 1, limit: 50 });
      return res.data;
    },
  });

  const { data: unreadCount } = useQuery({
    queryKey: ['notifications', 'unread'],
    queryFn: async () => {
      const res = await api.notifications.getUnreadCount();
      return res.data;
    },
  });

  const markAllRead = useMutation({
    mutationFn: () => api.notifications.markAllRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });

  const notifications: any[] = notifData?.items ?? [];

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <Bell className="w-6 h-6" />
          Notifications
          {(unreadCount?.count ?? 0) > 0 && (
            <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
              {unreadCount.count}
            </span>
          )}
        </h1>
        {(unreadCount?.count ?? 0) > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => markAllRead.mutate()}
          >
            <CheckCheck className="w-4 h-4 mr-1" /> Mark all read
          </Button>
        )}
      </div>

      {/* List */}
      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-brand-500" />
        </div>
      ) : notifications.length === 0 ? (
        <Card className="p-10 text-center">
          <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-sm text-gray-500">No notifications yet</p>
        </Card>
      ) : (
        <Card className="divide-y">
          {notifications.map((notif: any) => {
            const Icon = iconMap[notif.type] ?? Bell;
            return (
              <div
                key={notif.id}
                className={`flex items-start gap-3 p-4 transition hover:bg-gray-50 ${
                  !notif.read ? 'bg-blue-50/50' : ''
                }`}
              >
                <div className="flex-shrink-0">
                  {notif.actor ? (
                    <Link href={`/profile/${notif.actor.id}`}>
                      <Avatar
                        src={notif.actor.profile?.avatarUrl}
                        firstName={notif.actor.firstName}
                        lastName={notif.actor.lastName}
                        size="md"
                      />
                    </Link>
                  ) : (
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      <Icon className="w-5 h-5 text-gray-500" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-800">{notif.content}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {formatRelativeTime(notif.createdAt)}
                  </p>
                </div>
                {!notif.read && (
                  <div className="w-2 h-2 bg-brand-500 rounded-full flex-shrink-0 mt-2" />
                )}
              </div>
            );
          })}
        </Card>
      )}
    </div>
  );
}
