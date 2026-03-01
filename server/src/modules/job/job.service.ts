import { Injectable, NotFoundException, ForbiddenException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { CreateJobDto } from './dto/create-job.dto';

interface JobFilters {
  query?: string;
  location?: string;
  type?: string;
  remote?: boolean;
}

@Injectable()
export class JobService {
  constructor(private prisma: PrismaService) {}

  async listJobs(filters: JobFilters, page: number, limit: number) {
    const skip = (page - 1) * limit;
    const where: any = { status: 'ACTIVE' };

    if (filters.query) {
      where.OR = [
        { title: { contains: filters.query, mode: 'insensitive' } },
        { description: { contains: filters.query, mode: 'insensitive' } },
      ];
    }
    if (filters.location) {
      where.location = { contains: filters.location, mode: 'insensitive' };
    }
    if (filters.type) {
      where.employmentType = filters.type;
    }
    if (filters.remote) {
      where.locationType = 'REMOTE';
    }

    const [jobs, total] = await Promise.all([
      this.prisma.job.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          company: { select: { name: true, logoUrl: true } },
          skills: { include: { skill: true } },
          _count: { select: { applications: true } },
        },
      }),
      this.prisma.job.count({ where }),
    ]);

    return {
      data: jobs,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  async getJob(jobId: string) {
    const job = await this.prisma.job.findUnique({
      where: { id: jobId },
      include: {
        company: true,
        postedBy: {
          include: {
            profile: { select: { firstName: true, lastName: true, photoUrl: true, headline: true } },
          },
        },
        skills: { include: { skill: true } },
        _count: { select: { applications: true } },
      },
    });
    if (!job) throw new NotFoundException('Job not found');
    return job;
  }

  async createJob(userId: string, dto: CreateJobDto) {
    return this.prisma.job.create({
      data: {
        title: dto.title,
        description: dto.description,
        location: dto.location,
        employmentType: dto.employmentType as any,
        locationType: dto.locationType as any,
        salaryMin: dto.salaryMin,
        salaryMax: dto.salaryMax,
        salaryCurrency: dto.salaryCurrency ?? 'USD',
        companyId: dto.companyId,
        postedById: userId,
        skills: dto.skillIds
          ? { create: dto.skillIds.map((skillId) => ({ skillId })) }
          : undefined,
      },
      include: { company: true, skills: { include: { skill: true } } },
    });
  }

  async updateJob(userId: string, jobId: string, dto: CreateJobDto) {
    const job = await this.prisma.job.findUnique({ where: { id: jobId } });
    if (!job) throw new NotFoundException('Job not found');
    if (job.postedById !== userId) throw new ForbiddenException('Not your job posting');

    return this.prisma.job.update({
      where: { id: jobId },
      data: {
        title: dto.title,
        description: dto.description,
        location: dto.location,
        employmentType: dto.employmentType as any,
        locationType: dto.locationType as any,
        salaryMin: dto.salaryMin,
        salaryMax: dto.salaryMax,
      },
    });
  }

  async deleteJob(userId: string, jobId: string) {
    const job = await this.prisma.job.findUnique({ where: { id: jobId } });
    if (!job) throw new NotFoundException('Job not found');
    if (job.postedById !== userId) throw new ForbiddenException('Not your job posting');

    await this.prisma.job.update({
      where: { id: jobId },
      data: { status: 'CLOSED' },
    });
    return { message: 'Job closed' };
  }

  async applyForJob(userId: string, jobId: string, coverLetter?: string, resumeUrl?: string) {
    const job = await this.prisma.job.findUnique({ where: { id: jobId } });
    if (!job || job.status !== 'ACTIVE') throw new NotFoundException('Job not available');

    const existing = await this.prisma.jobApplication.findFirst({
      where: { applicantId: userId, jobId },
    });
    if (existing) throw new ConflictException('Already applied for this job');

    return this.prisma.jobApplication.create({
      data: {
        applicantId: userId,
        jobId,
        coverLetter,
        resumeUrl,
      },
    });
  }

  async getApplications(userId: string, jobId: string) {
    const job = await this.prisma.job.findUnique({ where: { id: jobId } });
    if (!job) throw new NotFoundException('Job not found');
    if (job.postedById !== userId) throw new ForbiddenException('Not your job posting');

    return this.prisma.jobApplication.findMany({
      where: { jobId },
      orderBy: { appliedAt: 'desc' },
      include: {
        applicant: {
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
        },
      },
    });
  }

  async updateApplicationStatus(userId: string, appId: string, status: string) {
    const application = await this.prisma.jobApplication.findUnique({
      where: { id: appId },
      include: { job: true },
    });
    if (!application) throw new NotFoundException('Application not found');
    if (application.job.postedById !== userId) throw new ForbiddenException('Not authorized');

    return this.prisma.jobApplication.update({
      where: { id: appId },
      data: { status: status as any },
    });
  }

  async getMyApplications(userId: string) {
    return this.prisma.jobApplication.findMany({
      where: { applicantId: userId },
      orderBy: { appliedAt: 'desc' },
      include: {
        job: {
          include: { company: { select: { name: true, logoUrl: true } } },
        },
      },
    });
  }
}
