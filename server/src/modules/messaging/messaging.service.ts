import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class MessagingService {
  constructor(private prisma: PrismaService) {}

  async getConversations(userId: string) {
    return this.prisma.conversation.findMany({
      where: {
        participants: { some: { userId } },
      },
      orderBy: { updatedAt: 'desc' },
      include: {
        participants: {
          include: {
            user: {
              include: {
                profile: { select: { firstName: true, lastName: true, photoUrl: true, headline: true } },
              },
            },
          },
        },
        messages: {
          take: 1,
          orderBy: { createdAt: 'desc' },
        },
      },
    });
  }

  async getOrCreateConversation(userId: string, otherUserId: string) {
    // Find existing 1:1 conversation
    const existing = await this.prisma.conversation.findFirst({
      where: {
        type: 'direct',
        AND: [
          { participants: { some: { userId } } },
          { participants: { some: { userId: otherUserId } } },
        ],
      },
      include: {
        participants: {
          include: {
            user: {
              include: {
                profile: { select: { firstName: true, lastName: true, photoUrl: true } },
              },
            },
          },
        },
      },
    });

    if (existing) return existing;

    return this.prisma.conversation.create({
      data: {
        participants: {
          create: [
            { userId },
            { userId: otherUserId },
          ],
        },
      },
      include: {
        participants: {
          include: {
            user: {
              include: {
                profile: { select: { firstName: true, lastName: true, photoUrl: true } },
              },
            },
          },
        },
      },
    });
  }

  async getMessages(userId: string, conversationId: string, cursor?: string, limit = 50) {
    // Verify participant
    const participant = await this.prisma.conversationParticipant.findFirst({
      where: { conversationId, userId },
    });
    if (!participant) throw new ForbiddenException('Not a participant');

    const messages = await this.prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: 'desc' },
      take: limit + 1,
      ...(cursor && { cursor: { id: cursor }, skip: 1 }),
      include: {
        sender: {
          include: {
            profile: { select: { firstName: true, lastName: true, photoUrl: true } },
          },
        },
      },
    });

    const hasMore = messages.length > limit;
    if (hasMore) messages.pop();

    return {
      data: messages.reverse(),
      meta: {
        hasMore,
        nextCursor: hasMore ? messages[0]?.id : null,
      },
    };
  }

  async sendMessage(senderId: string, conversationId: string, content: string, type?: string) {
    const participant = await this.prisma.conversationParticipant.findFirst({
      where: { conversationId, userId: senderId },
    });
    if (!participant) throw new ForbiddenException('Not a participant');

    const [message] = await this.prisma.$transaction([
      this.prisma.message.create({
        data: {
          content,
          type: type ?? 'TEXT',
          senderId,
          conversationId,
        },
        include: {
          sender: {
            include: {
              profile: { select: { firstName: true, lastName: true, photoUrl: true } },
            },
          },
        },
      }),
      this.prisma.conversation.update({
        where: { id: conversationId },
        data: { updatedAt: new Date() },
      }),
    ]);

    return message;
  }

  async markAsRead(userId: string, conversationId: string, messageId: string) {
    return this.prisma.conversationParticipant.updateMany({
      where: { conversationId, userId },
      data: { lastReadAt: new Date() },
    });
  }

  async getConversationParticipants(conversationId: string) {
    return this.prisma.conversationParticipant.findMany({
      where: { conversationId },
    });
  }
}
