import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';

@Injectable()
export class PostService {
  constructor(private prisma: PrismaService) {}

  async getFeed(userId: string, cursor?: string, limit = 20) {
    // Get user's connections
    const connections = await this.prisma.connection.findMany({
      where: {
        status: 'ACCEPTED',
        OR: [{ requesterId: userId }, { recipientId: userId }],
      },
      select: { requesterId: true, recipientId: true },
    });

    const connectionIds = connections.map((c: any) =>
      c.requesterId === userId ? c.recipientId : c.requesterId,
    );
    connectionIds.push(userId); // Include own posts

    const posts = await this.prisma.post.findMany({
      where: {
        authorId: { in: connectionIds },
        visibility: 'PUBLIC',
      },
      orderBy: { createdAt: 'desc' },
      take: limit + 1,
      ...(cursor && { cursor: { id: cursor }, skip: 1 }),
      include: {
        author: {
          include: {
            profile: {
              select: { firstName: true, lastName: true, headline: true, photoUrl: true },
            },
          },
        },
        reactions: { select: { type: true, userId: true } },
        comments: {
          take: 3,
          orderBy: { createdAt: 'asc' },
          include: {
            author: {
              include: {
                profile: { select: { firstName: true, lastName: true, photoUrl: true } },
              },
            },
          },
        },
        _count: { select: { reactions: true, comments: true } },
      },
    });

    const hasNextPage = posts.length > limit;
    if (hasNextPage) posts.pop();

    return {
      data: posts,
      meta: {
        hasNextPage,
        nextCursor: hasNextPage ? posts[posts.length - 1]?.id : null,
      },
    };
  }

  async createPost(userId: string, dto: CreatePostDto) {
    return this.prisma.post.create({
      data: {
        content: dto.content,
        media: dto.mediaUrls ?? undefined,
        visibility: (dto.visibility ?? 'PUBLIC') as any,
        authorId: userId,
      },
      include: {
        author: {
          include: {
            profile: {
              select: { firstName: true, lastName: true, headline: true, photoUrl: true },
            },
          },
        },
      },
    });
  }

  async getPost(postId: string) {
    const post = await this.prisma.post.findUnique({
      where: { id: postId },
      include: {
        author: {
          include: {
            profile: {
              select: { firstName: true, lastName: true, headline: true, photoUrl: true },
            },
          },
        },
        reactions: { select: { type: true, userId: true } },
        comments: {
          orderBy: { createdAt: 'asc' },
          include: {
            author: {
              include: {
                profile: { select: { firstName: true, lastName: true, photoUrl: true } },
              },
            },
            replies: {
              include: {
                author: {
                  include: {
                    profile: { select: { firstName: true, lastName: true, photoUrl: true } },
                  },
                },
              },
            },
          },
        },
        _count: { select: { reactions: true, comments: true } },
      },
    });
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  async updatePost(userId: string, postId: string, dto: CreatePostDto) {
    const post = await this.prisma.post.findUnique({ where: { id: postId } });
    if (!post) throw new NotFoundException('Post not found');
    if (post.authorId !== userId) throw new ForbiddenException('Not your post');

    return this.prisma.post.update({
      where: { id: postId },
      data: {
        content: dto.content,
        media: (dto.mediaUrls ?? post.media) as any,
        visibility: (dto.visibility ?? post.visibility) as any,
        isEdited: true,
      },
    });
  }

  async deletePost(userId: string, postId: string) {
    const post = await this.prisma.post.findUnique({ where: { id: postId } });
    if (!post) throw new NotFoundException('Post not found');
    if (post.authorId !== userId) throw new ForbiddenException('Not your post');
    await this.prisma.post.delete({ where: { id: postId } });
    return { message: 'Post deleted' };
  }

  async reactToPost(userId: string, postId: string, type: string) {
    // Upsert: update if reaction exists, create if not
    return this.prisma.reaction.upsert({
      where: { postId_userId: { postId, userId } },
      update: { type: type as any },
      create: { userId, postId, type: type as any },
    });
  }

  async removeReaction(userId: string, postId: string) {
    await this.prisma.reaction.deleteMany({ where: { userId, postId } });
    return { message: 'Reaction removed' };
  }

  async addComment(userId: string, postId: string, content: string, parentId?: string) {
    return this.prisma.comment.create({
      data: { content, authorId: userId, postId, parentCommentId: parentId },
      include: {
        author: {
          include: {
            profile: { select: { firstName: true, lastName: true, photoUrl: true } },
          },
        },
      },
    });
  }

  async deleteComment(userId: string, commentId: string) {
    const comment = await this.prisma.comment.findUnique({ where: { id: commentId } });
    if (!comment) throw new NotFoundException('Comment not found');
    if (comment.authorId !== userId) throw new ForbiddenException('Not your comment');
    await this.prisma.comment.delete({ where: { id: commentId } });
    return { message: 'Comment deleted' };
  }

  async bookmarkPost(userId: string, postId: string) {
    return this.prisma.bookmark.create({
      data: { userId, postId },
    });
  }

  async removeBookmark(userId: string, postId: string) {
    await this.prisma.bookmark.deleteMany({ where: { userId, postId } });
    return { message: 'Bookmark removed' };
  }
}
