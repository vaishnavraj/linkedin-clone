import { Injectable, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getProfileAnalytics(userId: string, days: number) {
    const since = new Date();
    since.setDate(since.getDate() - days);

    const profileViews = await this.prisma.profileView.findMany({
      where: { viewedId: userId, createdAt: { gte: since } },
      include: {
        viewer: {
          include: {
            profile: { select: { firstName: true, lastName: true, headline: true, photoUrl: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    // Aggregate views by day
    const viewsByDay = profileViews.reduce((acc: Record<string, number>, view) => {
      const day = view.createdAt.toISOString().split('T')[0];
      acc[day] = (acc[day] || 0) + 1;
      return acc;
    }, {});

    return {
      totalViews: profileViews.length,
      viewsByDay,
      recentViewers: profileViews.slice(0, 10).map((v) => ({
        viewer: v.viewer,
        viewedAt: v.createdAt,
      })),
    };
  }

  async getPostAnalytics(userId: string, postId: string) {
    const post = await this.prisma.post.findUnique({
      where: { id: postId },
      include: {
        reactions: { select: { type: true } },
        _count: { select: { reactions: true, comments: true } },
      },
    });

    if (!post || post.authorId !== userId) {
      throw new ForbiddenException('Not your post');
    }

    // Aggregate reactions by type
    const reactionsByType = post.reactions.reduce((acc: Record<string, number>, r) => {
      acc[r.type] = (acc[r.type] || 0) + 1;
      return acc;
    }, {});

    return {
      postId: post.id,
      totalReactions: post._count.reactions,
      totalComments: post._count.comments,
      reactionsByType,
      createdAt: post.createdAt,
    };
  }

  async getDashboard(userId: string) {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const [
      profileViews,
      totalConnections,
      totalPosts,
      postImpressions,
    ] = await Promise.all([
      this.prisma.profileView.count({
        where: { viewedId: userId, createdAt: { gte: thirtyDaysAgo } },
      }),
      this.prisma.connection.count({
        where: {
          status: 'ACCEPTED',
          OR: [{ requesterId: userId }, { recipientId: userId }],
        },
      }),
      this.prisma.post.count({ where: { authorId: userId } }),
      this.prisma.reaction.count({
        where: { post: { authorId: userId }, createdAt: { gte: thirtyDaysAgo } },
      }),
    ]);

    return {
      profileViews,
      totalConnections,
      totalPosts,
      postImpressions,
      period: '30d',
    };
  }

  async recordProfileView(viewerId: string, viewedUserId: string) {
    // Prevent self-views
    if (viewedUserId === viewerId) return;

    // Debounce: only count one view per viewer per 24h
    const oneDayAgo = new Date();
    oneDayAgo.setDate(oneDayAgo.getDate() - 1);

    const recentView = await this.prisma.profileView.findFirst({
      where: { viewedId: viewedUserId, viewerId, createdAt: { gte: oneDayAgo } },
    });

    if (recentView) return;

    return this.prisma.profileView.create({
      data: { viewedId: viewedUserId, viewerId },
    });
  }
}
