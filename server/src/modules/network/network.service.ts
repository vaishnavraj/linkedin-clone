import { Injectable, ConflictException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class NetworkService {
  constructor(private prisma: PrismaService) {}

  async getConnections(userId: string, page: number, limit: number) {
    const skip = (page - 1) * limit;
    const connections = await this.prisma.connection.findMany({
      where: {
        status: 'ACCEPTED',
        OR: [{ requesterId: userId }, { recipientId: userId }],
      },
      skip,
      take: limit,
      include: {
        requester: {
          include: {
            profile: {
              select: { firstName: true, lastName: true, headline: true, photoUrl: true, location: true },
            },
          },
        },
        recipient: {
          include: {
            profile: {
              select: { firstName: true, lastName: true, headline: true, photoUrl: true, location: true },
            },
          },
        },
      },
    });

    // Return the "other" user in each connection
    return connections.map((c) => ({
      connectionId: c.id,
      connectedAt: c.updatedAt,
      user: c.requesterId === userId ? c.recipient : c.requester,
    }));
  }

  async getPendingRequests(userId: string) {
    return this.prisma.connection.findMany({
      where: { recipientId: userId, status: 'PENDING' },
      orderBy: { createdAt: 'desc' },
      include: {
        requester: {
          include: {
            profile: {
              select: { firstName: true, lastName: true, headline: true, photoUrl: true },
            },
          },
        },
      },
    });
  }

  async getSentRequests(userId: string) {
    return this.prisma.connection.findMany({
      where: { requesterId: userId, status: 'PENDING' },
      orderBy: { createdAt: 'desc' },
      include: {
        recipient: {
          include: {
            profile: {
              select: { firstName: true, lastName: true, headline: true, photoUrl: true },
            },
          },
        },
      },
    });
  }

  async sendConnectionRequest(requesterId: string, recipientId: string) {
    if (requesterId === recipientId) {
      throw new ConflictException('Cannot connect with yourself');
    }

    // Check existing connection
    const existing = await this.prisma.connection.findFirst({
      where: {
        OR: [
          { requesterId, recipientId },
          { requesterId: recipientId, recipientId: requesterId },
        ],
      },
    });

    if (existing) {
      if (existing.status === 'ACCEPTED') throw new ConflictException('Already connected');
      if (existing.status === 'PENDING') throw new ConflictException('Request already pending');
      if (existing.status === 'DECLINED') throw new ForbiddenException('Connection was declined');
    }

    return this.prisma.connection.create({
      data: { requesterId, recipientId, status: 'PENDING' },
    });
  }

  async acceptConnectionRequest(userId: string, connectionId: string) {
    const connection = await this.prisma.connection.findUnique({ where: { id: connectionId } });
    if (!connection) throw new NotFoundException('Request not found');
    if (connection.recipientId !== userId) throw new ForbiddenException('Not your request to accept');
    if (connection.status !== 'PENDING') throw new ConflictException('Request is not pending');

    return this.prisma.connection.update({
      where: { id: connectionId },
      data: { status: 'ACCEPTED' },
    });
  }

  async rejectConnectionRequest(userId: string, connectionId: string) {
    const connection = await this.prisma.connection.findUnique({ where: { id: connectionId } });
    if (!connection) throw new NotFoundException('Request not found');
    if (connection.recipientId !== userId) throw new ForbiddenException('Not your request to reject');

    return this.prisma.connection.delete({ where: { id: connectionId } });
  }

  async removeConnection(userId: string, otherUserId: string) {
    const connection = await this.prisma.connection.findFirst({
      where: {
        status: 'ACCEPTED',
        OR: [
          { requesterId: userId, recipientId: otherUserId },
          { requesterId: otherUserId, recipientId: userId },
        ],
      },
    });
    if (!connection) throw new NotFoundException('Connection not found');

    await this.prisma.connection.delete({ where: { id: connection.id } });
    return { message: 'Connection removed' };
  }

  async getSuggestions(userId: string) {
    // Get current connections
    const connections = await this.prisma.connection.findMany({
      where: {
        OR: [{ requesterId: userId }, { recipientId: userId }],
        status: { in: ['ACCEPTED', 'PENDING'] },
      },
    });

    const connectedIds = connections.map((c) =>
      c.requesterId === userId ? c.recipientId : c.requesterId,
    );
    connectedIds.push(userId);

    // Suggest users not yet connected, same location or similar skills
    return this.prisma.user.findMany({
      where: {
        id: { notIn: connectedIds },
        status: 'ACTIVE',
      },
      take: 20,
      orderBy: { createdAt: 'desc' },
      include: {
        profile: {
          select: { firstName: true, lastName: true, headline: true, photoUrl: true, location: true },
        },
      },
    });
  }

  async getMutualConnections(userId: string, otherUserId: string) {
    // Get both users' connections
    const [myConnections, theirConnections] = await Promise.all([
      this.prisma.connection.findMany({
        where: {
          status: 'ACCEPTED',
          OR: [{ requesterId: userId }, { recipientId: userId }],
        },
      }),
      this.prisma.connection.findMany({
        where: {
          status: 'ACCEPTED',
          OR: [{ requesterId: otherUserId }, { recipientId: otherUserId }],
        },
      }),
    ]);

    const myIds = new Set(myConnections.map((c) =>
      c.requesterId === userId ? c.recipientId : c.requesterId,
    ));
    const theirIds = theirConnections.map((c) =>
      c.requesterId === otherUserId ? c.recipientId : c.requesterId,
    );

    const mutualIds = theirIds.filter((id) => myIds.has(id));

    return this.prisma.user.findMany({
      where: { id: { in: mutualIds } },
      include: {
        profile: {
          select: { firstName: true, lastName: true, headline: true, photoUrl: true },
        },
      },
    });
  }
}
