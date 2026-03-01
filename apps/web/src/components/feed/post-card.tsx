'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Avatar } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatRelativeTime, truncate } from '@/lib/utils';
import {
  ThumbsUp,
  Heart,
  Lightbulb,
  PartyPopper,
  MessageCircle,
  Repeat2,
  Send,
  MoreHorizontal,
  Globe,
} from 'lucide-react';

interface PostCardProps {
  post: {
    id: string;
    content: string;
    mediaUrls?: string[];
    visibility: string;
    createdAt: string;
    author: {
      id: string;
      firstName: string;
      lastName: string;
      profile?: {
        avatarUrl?: string;
        headline?: string;
      };
    };
    _count?: {
      reactions: number;
      comments: number;
    };
    userReaction?: string | null;
  };
  onReact?: (postId: string, type: string) => void;
}

const reactions = [
  { type: 'LIKE', icon: ThumbsUp, label: 'Like', color: 'text-blue-500' },
  { type: 'LOVE', icon: Heart, label: 'Love', color: 'text-red-500' },
  { type: 'INSIGHTFUL', icon: Lightbulb, label: 'Insightful', color: 'text-yellow-500' },
  { type: 'CELEBRATE', icon: PartyPopper, label: 'Celebrate', color: 'text-green-500' },
];

export function PostCard({ post, onReact }: PostCardProps) {
  const [showReactions, setShowReactions] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const isLong = post.content.length > 280;

  return (
    <Card className="overflow-hidden">
      {/* Header */}
      <div className="flex items-start justify-between p-4 pb-0">
        <div className="flex gap-3">
          <Link href={`/profile/${post.author.id}`}>
            <Avatar
              src={post.author.profile?.avatarUrl}
              firstName={post.author.firstName}
              lastName={post.author.lastName}
              size="md"
            />
          </Link>
          <div>
            <Link href={`/profile/${post.author.id}`} className="font-semibold text-sm hover:underline">
              {post.author.firstName} {post.author.lastName}
            </Link>
            <p className="text-xs text-gray-500 line-clamp-1">
              {post.author.profile?.headline}
            </p>
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <span>{formatRelativeTime(post.createdAt)}</span>
              <span>·</span>
              <Globe className="w-3 h-3" />
            </div>
          </div>
        </div>
        <button className="p-1 text-gray-400 hover:text-gray-600 rounded">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="px-4 py-3">
        <p className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
          {isLong && !expanded ? truncate(post.content, 280) : post.content}
        </p>
        {isLong && !expanded && (
          <button
            onClick={() => setExpanded(true)}
            className="text-sm text-gray-500 hover:text-brand-500 font-medium mt-1"
          >
            ...see more
          </button>
        )}
      </div>

      {/* Media */}
      {post.mediaUrls && post.mediaUrls.length > 0 && (
        <div className="border-t border-b border-gray-100">
          <img
            src={post.mediaUrls[0]}
            alt="Post media"
            className="w-full max-h-[500px] object-cover"
          />
        </div>
      )}

      {/* Stats */}
      <div className="flex items-center justify-between px-4 py-2 text-xs text-gray-500">
        <div className="flex items-center gap-1">
          <div className="flex -space-x-1">
            <span className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
              <ThumbsUp className="w-2.5 h-2.5 text-white" />
            </span>
            <span className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
              <Heart className="w-2.5 h-2.5 text-white" />
            </span>
          </div>
          <span>{post._count?.reactions ?? 0}</span>
        </div>
        <span>{post._count?.comments ?? 0} comments</span>
      </div>

      {/* Actions */}
      <div className="flex items-center border-t border-gray-100 px-2">
        <div
          className="relative flex-1"
          onMouseEnter={() => setShowReactions(true)}
          onMouseLeave={() => setShowReactions(false)}
        >
          <button
            onClick={() => onReact?.(post.id, 'LIKE')}
            className={`w-full flex items-center justify-center gap-2 py-3 text-sm font-medium rounded hover:bg-gray-50 transition ${
              post.userReaction ? 'text-brand-500' : 'text-gray-600'
            }`}
          >
            <ThumbsUp className="w-5 h-5" />
            <span className="hidden sm:inline">Like</span>
          </button>

          {/* Reaction picker */}
          {showReactions && (
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 flex gap-1 bg-white border rounded-full shadow-lg px-2 py-1">
              {reactions.map((r) => (
                <button
                  key={r.type}
                  onClick={() => onReact?.(post.id, r.type)}
                  className={`p-2 hover:scale-125 transition-transform ${r.color}`}
                  title={r.label}
                >
                  <r.icon className="w-5 h-5" />
                </button>
              ))}
            </div>
          )}
        </div>

        <button className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium text-gray-600 rounded hover:bg-gray-50 transition">
          <MessageCircle className="w-5 h-5" />
          <span className="hidden sm:inline">Comment</span>
        </button>

        <button className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium text-gray-600 rounded hover:bg-gray-50 transition">
          <Repeat2 className="w-5 h-5" />
          <span className="hidden sm:inline">Repost</span>
        </button>

        <button className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium text-gray-600 rounded hover:bg-gray-50 transition">
          <Send className="w-5 h-5" />
          <span className="hidden sm:inline">Send</span>
        </button>
      </div>
    </Card>
  );
}
