'use client';

import { useState } from 'react';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useAuthStore } from '@/stores/auth-store';
import { Image, Video, FileText, BarChart3 } from 'lucide-react';

interface CreatePostProps {
  onSubmit: (data: { content: string; visibility: string }) => void;
  isSubmitting?: boolean;
}

export function CreatePost({ onSubmit, isSubmitting }: CreatePostProps) {
  const { user } = useAuthStore();
  const [content, setContent] = useState('');
  const [expanded, setExpanded] = useState(false);

  const handleSubmit = () => {
    if (!content.trim()) return;
    onSubmit({ content, visibility: 'PUBLIC' });
    setContent('');
    setExpanded(false);
  };

  return (
    <Card className="p-4">
      <div className="flex gap-3">
        <Avatar
          src={user?.profile?.avatarUrl}
          firstName={user?.firstName}
          lastName={user?.lastName}
          size="md"
        />
        <button
          onClick={() => setExpanded(true)}
          className="flex-1 text-left px-4 py-2.5 border border-gray-300 rounded-full text-sm text-gray-500 hover:bg-gray-50 transition"
        >
          Start a post
        </button>
      </div>

      {expanded && (
        <div className="mt-3">
          <textarea
            autoFocus
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What do you want to talk about?"
            className="w-full min-h-[120px] p-3 text-sm outline-none resize-none border rounded-lg focus:ring-2 focus:ring-brand-500"
            maxLength={3000}
          />
          <div className="flex items-center justify-between mt-3">
            <span className="text-xs text-gray-400">{content.length}/3000</span>
            <Button
              size="sm"
              onClick={handleSubmit}
              disabled={!content.trim() || isSubmitting}
            >
              {isSubmitting ? 'Posting...' : 'Post'}
            </Button>
          </div>
        </div>
      )}

      {!expanded && (
        <div className="flex items-center justify-around mt-3 pt-2 border-t border-gray-100">
          <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
            <Image className="w-5 h-5 text-blue-500" />
            <span className="hidden sm:inline">Photo</span>
          </button>
          <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
            <Video className="w-5 h-5 text-green-500" />
            <span className="hidden sm:inline">Video</span>
          </button>
          <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
            <FileText className="w-5 h-5 text-orange-500" />
            <span className="hidden sm:inline">Article</span>
          </button>
          <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
            <BarChart3 className="w-5 h-5 text-red-500" />
            <span className="hidden sm:inline">Poll</span>
          </button>
        </div>
      )}
    </Card>
  );
}
