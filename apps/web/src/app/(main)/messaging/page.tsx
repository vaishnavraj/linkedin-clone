'use client';

import { useState, useEffect, useRef } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Avatar } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth-store';
import { formatRelativeTime } from '@/lib/utils';
import { Search, Send, Phone, Video, MoreHorizontal, Smile, Paperclip, Loader2 } from 'lucide-react';

export default function MessagingPage() {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [messageText, setMessageText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: conversations, isLoading: loadingConvos } = useQuery({
    queryKey: ['conversations'],
    queryFn: async () => {
      const res = await api.messaging.getConversations();
      return res.data;
    },
  });

  const { data: messages, isLoading: loadingMessages } = useQuery({
    queryKey: ['messages', selectedId],
    queryFn: async () => {
      if (!selectedId) return null;
      const res = await api.messaging.getMessages(selectedId);
      return res.data;
    },
    enabled: !!selectedId,
  });

  const sendMessage = useMutation({
    mutationFn: async (content: string) => {
      return api.messaging.sendMessage(selectedId!, content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages', selectedId] });
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
      setMessageText('');
    },
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const convoList: any[] = conversations ?? [];
  const selectedConvo = convoList.find((c: any) => c.id === selectedId);

  const getOtherParticipant = (convo: any) => {
    return convo?.participants?.find((p: any) => p.userId !== user?.id)?.user;
  };

  const handleSend = () => {
    if (!messageText.trim() || !selectedId) return;
    sendMessage.mutate(messageText);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <Card className="grid grid-cols-1 md:grid-cols-3 h-[calc(100vh-120px)] overflow-hidden">
        {/* Conversation list */}
        <div className="border-r border-gray-200 flex flex-col">
          <div className="p-3 border-b">
            <h2 className="font-semibold mb-2">Messaging</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search messages"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-gray-100 rounded-md text-sm outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {loadingConvos ? (
              <div className="flex justify-center py-10">
                <Loader2 className="w-6 h-6 animate-spin text-brand-500" />
              </div>
            ) : convoList.length === 0 ? (
              <div className="text-center py-10 px-4">
                <p className="text-sm text-gray-500">No conversations yet</p>
              </div>
            ) : (
              convoList.map((convo: any) => {
                const other = getOtherParticipant(convo);
                const isActive = convo.id === selectedId;
                return (
                  <button
                    key={convo.id}
                    onClick={() => setSelectedId(convo.id)}
                    className={`w-full flex items-center gap-3 px-3 py-3 text-left hover:bg-gray-50 transition ${
                      isActive ? 'bg-blue-50' : ''
                    }`}
                  >
                    <Avatar
                      src={other?.profile?.avatarUrl}
                      firstName={other?.firstName}
                      lastName={other?.lastName}
                      size="md"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-sm truncate">
                          {other?.firstName} {other?.lastName}
                        </p>
                        <span className="text-xs text-gray-400 flex-shrink-0">
                          {convo.lastMessageAt && formatRelativeTime(convo.lastMessageAt)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 truncate">
                        {convo.lastMessage?.content ?? 'Start a conversation'}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Message area */}
        <div className="md:col-span-2 flex flex-col">
          {!selectedId ? (
            <div className="flex-1 flex items-center justify-center text-gray-400">
              <div className="text-center">
                <Send className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p className="text-sm">Select a conversation to start messaging</p>
              </div>
            </div>
          ) : (
            <>
              {/* Chat header */}
              <div className="flex items-center justify-between px-4 py-3 border-b">
                <div className="flex items-center gap-3">
                  <Avatar
                    src={getOtherParticipant(selectedConvo)?.profile?.avatarUrl}
                    firstName={getOtherParticipant(selectedConvo)?.firstName}
                    lastName={getOtherParticipant(selectedConvo)?.lastName}
                    size="sm"
                  />
                  <div>
                    <p className="font-semibold text-sm">
                      {getOtherParticipant(selectedConvo)?.firstName}{' '}
                      {getOtherParticipant(selectedConvo)?.lastName}
                    </p>
                    <p className="text-xs text-gray-500">
                      {getOtherParticipant(selectedConvo)?.profile?.headline}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
                    <Phone className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
                    <Video className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
                {loadingMessages ? (
                  <div className="flex justify-center py-10">
                    <Loader2 className="w-6 h-6 animate-spin text-brand-500" />
                  </div>
                ) : (
                  (messages?.items ?? []).map((msg: any) => {
                    const isOwn = msg.senderId === user?.id;
                    return (
                      <div
                        key={msg.id}
                        className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm ${
                            isOwn
                              ? 'bg-brand-500 text-white rounded-br-md'
                              : 'bg-gray-100 text-gray-800 rounded-bl-md'
                          }`}
                        >
                          <p>{msg.content}</p>
                          <p
                            className={`text-[10px] mt-1 ${
                              isOwn ? 'text-blue-100' : 'text-gray-400'
                            }`}
                          >
                            {formatRelativeTime(msg.createdAt)}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-3 border-t">
                <div className="flex items-center gap-2">
                  <button className="p-2 text-gray-400 hover:text-gray-600">
                    <Paperclip className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-600">
                    <Smile className="w-5 h-5" />
                  </button>
                  <input
                    type="text"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Write a message..."
                    className="flex-1 px-4 py-2 bg-gray-100 rounded-full text-sm outline-none focus:ring-2 focus:ring-brand-500"
                  />
                  <button
                    onClick={handleSend}
                    disabled={!messageText.trim() || sendMessage.isPending}
                    className="p-2 text-brand-500 hover:bg-brand-50 rounded-full disabled:opacity-50"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </Card>
    </div>
  );
}
