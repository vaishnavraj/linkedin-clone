'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { api } from '@/lib/api';
import {
  Users,
  Globe,
  Lock,
  Plus,
  UserPlus,
  LogOut,
  CalendarDays,
  Loader2,
  Search,
} from 'lucide-react';
import Link from 'next/link';

export default function GroupsPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');

  const { data: groups, isLoading } = useQuery({
    queryKey: ['groups', search],
    queryFn: async () => {
      const res = await api.groups.list({ search, page: 1, limit: 20 });
      return res.data;
    },
  });

  const joinGroup = useMutation({
    mutationFn: (groupId: string) => api.groups.join(groupId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['groups'] }),
  });

  const groupList: any[] = groups?.items ?? [];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Users className="w-7 h-7" /> Groups
        </h1>
        <Button size="sm">
          <Plus className="w-4 h-4 mr-1" /> Create Group
        </Button>
      </div>

      {/* Search */}
      <Card className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search groups"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
      </Card>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-brand-500" />
        </div>
      ) : groupList.length === 0 ? (
        <Card className="p-10 text-center">
          <Users className="w-10 h-10 text-gray-300 mx-auto mb-3" />
          <p className="text-sm text-gray-500">No groups found</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {groupList.map((group: any) => (
            <Card key={group.id} className="overflow-hidden hover:shadow-md transition">
              <div className="h-24 bg-gradient-to-r from-brand-500 to-teal-500" />
              <CardContent className="pt-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-sm">{group.name}</h3>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                      {group.isPrivate ? (
                        <span className="flex items-center gap-1">
                          <Lock className="w-3 h-3" /> Private
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <Globe className="w-3 h-3" /> Public
                        </span>
                      )}
                      <span>·</span>
                      <span>{group._count?.members ?? 0} members</span>
                    </div>
                  </div>
                  <Badge variant={group.isPrivate ? 'warning' : 'info'}>
                    {group.isPrivate ? 'Private' : 'Public'}
                  </Badge>
                </div>
                <p className="text-xs text-gray-600 line-clamp-2 mt-2">{group.description}</p>
                <div className="flex gap-2 mt-3">
                  {group.isMember ? (
                    <Button variant="outline" size="sm" className="flex-1">
                      <CalendarDays className="w-4 h-4 mr-1" /> View Group
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => joinGroup.mutate(group.id)}
                    >
                      <UserPlus className="w-4 h-4 mr-1" /> Join
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
