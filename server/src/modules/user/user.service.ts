import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ExperienceDto } from './dto/experience.dto';
import { EducationDto } from './dto/education.dto';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        profile: true,
        experiences: { orderBy: { startDate: 'desc' } },
        education: { orderBy: { startDate: 'desc' } },
        profileSkills: {
          include: {
            skill: true,
            endorsements: {
              include: {
                endorser: { include: { profile: { select: { firstName: true, lastName: true, photoUrl: true } } } },
              },
            },
          },
        },
        portfolioItems: { orderBy: { createdAt: 'desc' } },
        recommendationsReceived: {
          where: { isVisible: true },
          include: {
            author: { include: { profile: { select: { firstName: true, lastName: true, photoUrl: true, headline: true } } } },
          },
        },
      },
    });

    if (!user) throw new NotFoundException('User not found');

    return {
      id: user.id,
      email: user.email,
      ...user.profile,
      experiences: user.experiences,
      education: user.education,
      skills: user.profileSkills,
      portfolio: user.portfolioItems,
      recommendations: user.recommendationsReceived,
    };
  }

  async updateProfile(userId: string, dto: UpdateProfileDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { profile: true },
    });
    if (!user || !user.profile) throw new NotFoundException('User not found');

    return this.prisma.profile.update({
      where: { id: user.profile.id },
      data: dto as any,
    });
  }

  async addExperience(userId: string, dto: ExperienceDto) {
    return this.prisma.experience.create({
      data: { ...(dto as any), userId },
    });
  }

  async updateExperience(userId: string, expId: string, dto: ExperienceDto) {
    const exp = await this.prisma.experience.findUnique({ where: { id: expId } });
    if (!exp || exp.userId !== userId) {
      throw new ForbiddenException('Cannot update this experience');
    }
    return this.prisma.experience.update({
      where: { id: expId },
      data: dto as any,
    });
  }

  async deleteExperience(userId: string, expId: string) {
    const exp = await this.prisma.experience.findUnique({ where: { id: expId } });
    if (!exp || exp.userId !== userId) {
      throw new ForbiddenException('Cannot delete this experience');
    }
    return this.prisma.experience.delete({ where: { id: expId } });
  }

  async addEducation(userId: string, dto: EducationDto) {
    return this.prisma.education.create({
      data: { ...(dto as any), userId },
    });
  }

  async updateEducation(userId: string, eduId: string, dto: EducationDto) {
    const edu = await this.prisma.education.findUnique({ where: { id: eduId } });
    if (!edu || edu.userId !== userId) {
      throw new ForbiddenException('Cannot update this education');
    }
    return this.prisma.education.update({
      where: { id: eduId },
      data: dto as any,
    });
  }

  async deleteEducation(userId: string, eduId: string) {
    const edu = await this.prisma.education.findUnique({ where: { id: eduId } });
    if (!edu || edu.userId !== userId) {
      throw new ForbiddenException('Cannot delete this education');
    }
    return this.prisma.education.delete({ where: { id: eduId } });
  }

  async addSkill(userId: string, skillId: string) {
    return this.prisma.profileSkill.create({
      data: { userId, skillId },
      include: { skill: true },
    });
  }

  async removeSkill(userId: string, skillId: string) {
    return this.prisma.profileSkill.deleteMany({
      where: { userId, skillId },
    });
  }

  async endorseSkill(endorserId: string, targetUserId: string, skillId: string) {
    const profileSkill = await this.prisma.profileSkill.findFirst({
      where: { userId: targetUserId, skillId },
    });
    if (!profileSkill) throw new NotFoundException('Skill not found on this profile');

    return this.prisma.endorsement.create({
      data: {
        profileSkillId: profileSkill.id,
        endorserId,
      },
    });
  }

  async searchUsers(query: string, page: number, limit: number) {
    const skip = (page - 1) * limit;
    const where = {
      OR: [
        { profile: { firstName: { contains: query, mode: 'insensitive' as const } } },
        { profile: { lastName: { contains: query, mode: 'insensitive' as const } } },
        { profile: { headline: { contains: query, mode: 'insensitive' as const } } },
      ],
      status: 'ACTIVE' as const,
    };

    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        skip,
        take: limit,
        include: {
          profile: {
            select: {
              firstName: true,
              lastName: true,
              headline: true,
              photoUrl: true,
              location: true,
            },
          },
        },
      }),
      this.prisma.user.count({ where }),
    ]);

    return {
      data: users,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }
}
