import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class SearchService {
  constructor(private prisma: PrismaService) {}

  async search(query: string, type: string, page: number, limit: number) {
    const skip = (page - 1) * limit;
    const results: any = {};

    if (type === 'all' || type === 'people') {
      const [people, peopleCount] = await Promise.all([
        this.prisma.user.findMany({
          where: {
            status: 'ACTIVE',
            OR: [
              { profile: { firstName: { contains: query, mode: 'insensitive' } } },
              { profile: { lastName: { contains: query, mode: 'insensitive' } } },
              { profile: { headline: { contains: query, mode: 'insensitive' } } },
            ],
          },
          skip: type === 'people' ? skip : 0,
          take: type === 'people' ? limit : 5,
          include: {
            profile: {
              select: { firstName: true, lastName: true, headline: true, photoUrl: true, location: true },
            },
          },
        }),
        this.prisma.user.count({
          where: {
            status: 'ACTIVE',
            OR: [
              { profile: { firstName: { contains: query, mode: 'insensitive' } } },
              { profile: { lastName: { contains: query, mode: 'insensitive' } } },
              { profile: { headline: { contains: query, mode: 'insensitive' } } },
            ],
          },
        }),
      ]);
      results.people = { data: people, total: peopleCount };
    }

    if (type === 'all' || type === 'posts') {
      const [posts, postsCount] = await Promise.all([
        this.prisma.post.findMany({
          where: {
            content: { contains: query, mode: 'insensitive' },
            visibility: 'PUBLIC',
          },
          skip: type === 'posts' ? skip : 0,
          take: type === 'posts' ? limit : 5,
          orderBy: { createdAt: 'desc' },
          include: {
            author: {
              include: {
                profile: { select: { firstName: true, lastName: true, photoUrl: true } },
              },
            },
            _count: { select: { reactions: true, comments: true } },
          },
        }),
        this.prisma.post.count({
          where: {
            content: { contains: query, mode: 'insensitive' },
            visibility: 'PUBLIC',
          },
        }),
      ]);
      results.posts = { data: posts, total: postsCount };
    }

    if (type === 'all' || type === 'jobs') {
      const [jobs, jobsCount] = await Promise.all([
        this.prisma.job.findMany({
          where: {
            status: 'ACTIVE',
            OR: [
              { title: { contains: query, mode: 'insensitive' } },
              { description: { contains: query, mode: 'insensitive' } },
            ],
          },
          skip: type === 'jobs' ? skip : 0,
          take: type === 'jobs' ? limit : 5,
          orderBy: { createdAt: 'desc' },
          include: {
            company: { select: { name: true, logoUrl: true } },
          },
        }),
        this.prisma.job.count({
          where: {
            status: 'ACTIVE',
            OR: [
              { title: { contains: query, mode: 'insensitive' } },
              { description: { contains: query, mode: 'insensitive' } },
            ],
          },
        }),
      ]);
      results.jobs = { data: jobs, total: jobsCount };
    }

    if (type === 'all' || type === 'groups') {
      const [groups, groupsCount] = await Promise.all([
        this.prisma.group.findMany({
          where: {
            OR: [
              { name: { contains: query, mode: 'insensitive' } },
              { description: { contains: query, mode: 'insensitive' } },
            ],
          },
          skip: type === 'groups' ? skip : 0,
          take: type === 'groups' ? limit : 5,
          include: { _count: { select: { members: true } } },
        }),
        this.prisma.group.count({
          where: {
            OR: [
              { name: { contains: query, mode: 'insensitive' } },
              { description: { contains: query, mode: 'insensitive' } },
            ],
          },
        }),
      ]);
      results.groups = { data: groups, total: groupsCount };
    }

    if (type === 'all' || type === 'courses') {
      const [courses, coursesCount] = await Promise.all([
        this.prisma.course.findMany({
          where: {
            isPublished: true,
            OR: [
              { title: { contains: query, mode: 'insensitive' } },
              { description: { contains: query, mode: 'insensitive' } },
            ],
          },
          skip: type === 'courses' ? skip : 0,
          take: type === 'courses' ? limit : 5,
        }),
        this.prisma.course.count({
          where: {
            isPublished: true,
            OR: [
              { title: { contains: query, mode: 'insensitive' } },
              { description: { contains: query, mode: 'insensitive' } },
            ],
          },
        }),
      ]);
      results.courses = { data: courses, total: coursesCount };
    }

    return results;
  }
}
