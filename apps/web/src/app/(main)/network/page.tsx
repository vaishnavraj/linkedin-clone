'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { api } from '@/lib/api';
import { UserPlus, Users, Check, X, MessageSquare, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function NetworkPage() {
  const queryClient = useQueryClient();

  const { data: pending, isLoading: loadingPending } = useQuery({
    queryKey: ['network', 'pending'],
    queryFn: async () => {
      const res = await api.network.getPending();
      return res.data;
    },
  });

  const { data: connections } = useQuery({
    queryKey: ['network', 'connections'],
    queryFn: async () => {
      const res = await api.network.getConnections();
      return res.data;
    },
  });

  const { data: suggestions } = useQuery({
    queryKey: ['network', 'suggestions'],
    queryFn: async () => {
      const res = await api.network.getSuggestions();
      return res.data;
    },
  });

  const acceptRequest = useMutation({
    mutationFn: (connectionId: string) => api.network.accept(connectionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['network'] });
    },
  });

  const rejectRequest = useMutation({
    mutationFn: (connectionId: string) => api.network.reject(connectionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['network'] });
    },
  });

  const sendRequest = useMutation({
    mutationFn: (userId: string) => api.network.connect(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['network'] });
    },
  });

  const pendingList: any[] = pending ?? [];
  const connectionsList: any[] = connections ?? [];
  const suggestionsList: any[] = suggestions ?? [];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Pending Invitations */}
      {pendingList.length > 0 && (
        <Card>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-lg">
                Invitations ({pendingList.length})
              </h2>
            </div>
            <div className="space-y-3">
              {pendingList.map((conn: any) => {
                const sender = conn.requester;
                return (
                  <div
                    key={conn.id}
                    className="flex items-center justify-between py-3 border-b last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <Link href={`/profile/${sender.id}`}>
                        <Avatar
                          src={sender.profile?.avatarUrl}
                          firstName={sender.firstName}
                          lastName={sender.lastName}
                          size="md"
                        />
                      </Link>
                      <div>
                        <Link
                          href={`/profile/${sender.id}`}
                          className="font-medium text-sm hover:underline"
                        >
                          {sender.firstName} {sender.lastName}
                        </Link>
                        <p className="text-xs text-gray-500">
                          {sender.profile?.headline}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => rejectRequest.mutate(conn.id)}
                      >
                        <X className="w-4 h-4" /> Ignore
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => acceptRequest.mutate(conn.id)}
                      >
                        <Check className="w-4 h-4 mr-1" /> Accept
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* People You May Know */}
      <Card>
        <CardContent>
          <h2 className="font-semibold text-lg mb-4">People you may know</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {suggestionsList.length === 0 ? (
              <p className="text-sm text-gray-500 col-span-full text-center py-6">
                No suggestions right now. Grow your network by searching for people!
              </p>
            ) : (
              suggestionsList.map((person: any) => (
                <Card key={person.id} className="overflow-hidden text-center">
                  <div className="h-16 bg-gradient-to-r from-brand-500 to-sky-400" />
                  <div className="-mt-8 pb-4 px-4">
                    <Link href={`/profile/${person.id}`}>
                      <Avatar
                        src={person.profile?.avatarUrl}
                        firstName={person.firstName}
                        lastName={person.lastName}
                        size="lg"
                        className="border-2 border-white mx-auto"
                      />
                    </Link>
                    <Link
                      href={`/profile/${person.id}`}
                      className="block mt-2 font-semibold text-sm hover:underline"
                    >
                      {person.firstName} {person.lastName}
                    </Link>
                    <p className="text-xs text-gray-500 line-clamp-2 mt-0.5">
                      {person.profile?.headline ?? 'ProConnect Member'}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {person.mutualConnections ?? 0} mutual connections
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-3 w-full"
                      onClick={() => sendRequest.mutate(person.id)}
                    >
                      <UserPlus className="w-4 h-4 mr-1" /> Connect
                    </Button>
                  </div>
                </Card>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* My Connections */}
      <Card>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-lg">
              <Users className="w-5 h-5 inline mr-2" />
              Connections ({connectionsList.length})
            </h2>
          </div>
          {connectionsList.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-6">
              You haven&apos;t connected with anyone yet
            </p>
          ) : (
            <div className="space-y-3">
              {connectionsList.map((conn: any) => {
                const person = conn.receiver ?? conn.requester;
                return (
                  <div
                    key={conn.id}
                    className="flex items-center justify-between py-2 border-b last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <Link href={`/profile/${person.id}`}>
                        <Avatar
                          src={person.profile?.avatarUrl}
                          firstName={person.firstName}
                          lastName={person.lastName}
                          size="md"
                        />
                      </Link>
                      <div>
                        <Link
                          href={`/profile/${person.id}`}
                          className="font-medium text-sm hover:underline"
                        >
                          {person.firstName} {person.lastName}
                        </Link>
                        <p className="text-xs text-gray-500">
                          {person.profile?.headline}
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <MessageSquare className="w-4 h-4" /> Message
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
