import { Injectable, NotFoundException, ForbiddenException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class GroupService {
  constructor(private prisma: PrismaService) {}

  async listGroups(query?: string, page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const where: any = {};
    if (query) {
      where.OR = [
        { name: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
      ];
    }

    const [groups, total] = await Promise.all([
      this.prisma.group.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { _count: { select: { members: true } } },
      }),
      this.prisma.group.count({ where }),
    ]);

    return { data: groups, meta: { total, page, limit, totalPages: Math.ceil(total / limit) } };
  }

  async createGroup(userId: string, dto: any) {
    return this.prisma.group.create({
      data: {
        name: dto.name,
        slug: dto.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
        description: dto.description,
        privacy: dto.privacy ?? 'PUBLIC',
        coverUrl: dto.coverUrl ?? dto.coverImageUrl,
        adminId: userId,
        members: { create: { userId, role: 'ADMIN' } },
      },
    });
  }

  async getGroup(groupId: string) {
    const group = await this.prisma.group.findUnique({
      where: { id: groupId },
      include: {
        admin: {
          include: { profile: { select: { firstName: true, lastName: true, photoUrl: true } } },
        },
        _count: { select: { members: true, events: true } },
      },
    });
    if (!group) throw new NotFoundException('Group not found');
    return group;
  }

  async updateGroup(userId: string, groupId: string, dto: any) {
    const member = await this.prisma.groupMember.findFirst({
      where: { groupId, userId, role: 'ADMIN' },
    });
    if (!member) throw new ForbiddenException('Admin access required');

    return this.prisma.group.update({
      where: { id: groupId },
      data: {
        name: dto.name,
        description: dto.description,
        privacy: dto.privacy,
        coverUrl: dto.coverImageUrl,
      },
    });
  }

  async joinGroup(userId: string, groupId: string) {
    const group = await this.prisma.group.findUnique({ where: { id: groupId } });
    if (!group) throw new NotFoundException('Group not found');

    const existing = await this.prisma.groupMember.findFirst({
      where: { groupId, userId },
    });
    if (existing) throw new ConflictException('Already a member');

    return this.prisma.groupMember.create({
      data: { groupId, userId, role: 'MEMBER' },
    });
  }

  async leaveGroup(userId: string, groupId: string) {
    await this.prisma.groupMember.deleteMany({
      where: { groupId, userId },
    });
    return { message: 'Left group' };
  }

  async getMembers(groupId: string) {
    return this.prisma.groupMember.findMany({
      where: { groupId },
      include: {
        user: {
          include: {
            profile: { select: { firstName: true, lastName: true, headline: true, photoUrl: true } },
          },
        },
      },
    });
  }

  async createEvent(userId: string, groupId: string, dto: any) {
    const member = await this.prisma.groupMember.findFirst({
      where: { groupId, userId, role: { in: ['ADMIN', 'MODERATOR'] } },
    });
    if (!member) throw new ForbiddenException('Moderator or admin access required');

    return this.prisma.event.create({
      data: {
        title: dto.title,
        description: dto.description,
        startTime: new Date(dto.startDate),
        endTime: dto.endDate ? new Date(dto.endDate) : new Date(dto.startDate),
        type: dto.isOnline ? 'virtual' : (dto.type ?? 'in-person'),
        location: dto.location,
        meetingUrl: dto.meetingUrl,
        groupId,
      },
    });
  }

  async getEvents(groupId: string) {
    return this.prisma.event.findMany({
      where: { groupId, startTime: { gte: new Date() } },
      orderBy: { startTime: 'asc' },
    });
  }
}
