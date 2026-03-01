'use client';

import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from '@tanstack/react-query';
import { Sidebar } from '@/components/layout/sidebar';
import { CreatePost } from '@/components/feed/create-post';
import { PostCard } from '@/components/feed/post-card';
import { Card } from '@/components/ui/card';
import { api } from '@/lib/api';
import { Loader2 } from 'lucide-react';

export default function FeedPage() {
  const queryClient = useQueryClient();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useInfiniteQuery({
    queryKey: ['feed'],
    queryFn: async ({ pageParam }) => {
      const res = await api.posts.getFeed({ cursor: pageParam, limit: 10 });
      return res.data;
    },
    getNextPageParam: (lastPage: any) =>
      lastPage?.items?.length === 10 ? lastPage.items[lastPage.items.length - 1].id : undefined,
    initialPageParam: undefined as string | undefined,
  });

  const createPost = useMutation({
    mutationFn: api.posts.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
    },
  });

  const reactToPost = useMutation({
    mutationFn: ({ postId, type }: { postId: string; type: string }) =>
      api.posts.react(postId, type),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
    },
  });

  const posts = data?.pages.flatMap((page: any) => page?.items ?? []) ?? [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Sidebar */}
      <div className="hidden lg:block lg:col-span-3">
        <Sidebar />
      </div>

      {/* Main Feed */}
      <div className="lg:col-span-6 space-y-4">
        <CreatePost
          onSubmit={(data) => createPost.mutate(data)}
          isSubmitting={createPost.isPending}
        />

        {isLoading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="w-8 h-8 animate-spin text-brand-500" />
          </div>
        ) : posts.length === 0 ? (
          <Card className="p-10 text-center">
            <p className="text-gray-500 text-sm">No posts yet. Start by creating a post or connecting with people!</p>
          </Card>
        ) : (
          <>
            {posts.map((post: any) => (
              <PostCard
                key={post.id}
                post={post}
                onReact={(postId, type) => reactToPost.mutate({ postId, type })}
              />
            ))}

            {hasNextPage && (
              <button
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
                className="w-full py-3 text-sm text-brand-500 font-medium hover:bg-white rounded-lg transition"
              >
                {isFetchingNextPage ? (
                  <Loader2 className="w-5 h-5 animate-spin mx-auto" />
                ) : (
                  'Load more posts'
                )}
              </button>
            )}
          </>
        )}
      </div>

      {/* Right Sidebar - News / Trending */}
      <div className="hidden lg:block lg:col-span-3">
        <Card className="p-4">
          <h3 className="font-semibold text-sm mb-3">ProConnect News</h3>
          <div className="space-y-3">
            {['AI reshaping recruitment', 'Remote work trends 2024', 'Tech layoffs slow down', 'Top skills to learn'].map(
              (headline, i) => (
                <div key={i} className="group cursor-pointer">
                  <p className="text-sm text-gray-800 group-hover:text-brand-500 transition">
                    {headline}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">{Math.floor(Math.random() * 50 + 5)} hours ago</p>
                </div>
              ),
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
