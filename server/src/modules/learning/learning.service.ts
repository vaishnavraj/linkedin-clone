import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class LearningService {
  constructor(private prisma: PrismaService) {}

  async listCourses(query?: string, level?: string, page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const where: any = { isPublished: true };
    if (query) {
      where.OR = [
        { title: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
      ];
    }
    if (level) where.level = level;

    const [courses, total] = await Promise.all([
      this.prisma.course.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          _count: { select: { lessons: true, enrollments: true } },
        },
      }),
      this.prisma.course.count({ where }),
    ]);

    return { data: courses, meta: { total, page, limit, totalPages: Math.ceil(total / limit) } };
  }

  async getCourse(courseId: string) {
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
      include: {
        lessons: { orderBy: { sortOrder: 'asc' } },
        _count: { select: { enrollments: true } },
      },
    });
    if (!course) throw new NotFoundException('Course not found');
    return course;
  }

  async createCourse(userId: string, dto: any) {
    // Look up user name for instructorName
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { profile: { select: { firstName: true, lastName: true } } },
    });
    const instructorName = user?.profile
      ? `${user.profile.firstName} ${user.profile.lastName}`
      : 'Unknown';

    return this.prisma.course.create({
      data: {
        title: dto.title,
        slug: dto.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
        description: dto.description,
        coverUrl: dto.thumbnailUrl,
        level: dto.level ?? 'BEGINNER',
        duration: dto.durationHours ? dto.durationHours * 60 : undefined,
        instructorName,
        lessons: dto.lessons
          ? {
              create: dto.lessons.map((lesson: any, index: number) => ({
                title: lesson.title,
                content: lesson.content,
                videoUrl: lesson.videoUrl,
                duration: lesson.durationMinutes,
                sortOrder: index,
              })),
            }
          : undefined,
      },
      include: { lessons: true },
    });
  }

  async enroll(userId: string, courseId: string) {
    const course = await this.prisma.course.findUnique({ where: { id: courseId } });
    if (!course) throw new NotFoundException('Course not found');

    const existing = await this.prisma.courseEnrollment.findFirst({
      where: { userId, courseId },
    });
    if (existing) throw new ConflictException('Already enrolled');

    return this.prisma.courseEnrollment.create({
      data: { userId, courseId },
    });
  }

  async completeLesson(userId: string, lessonId: string) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId },
      include: { course: true },
    });
    if (!lesson) throw new NotFoundException('Lesson not found');

    // Verify enrollment
    const enrollment = await this.prisma.courseEnrollment.findFirst({
      where: { userId, courseId: lesson.courseId },
    });
    if (!enrollment) throw new NotFoundException('Not enrolled in this course');

    // Update progress
    const totalLessons = await this.prisma.lesson.count({
      where: { courseId: lesson.courseId },
    });

    // For a robust implementation, track completed lessons in a separate table
    // Simple approach: increment progress
    const newProgress = Math.min(enrollment.progress + (100 / totalLessons), 100);

    return this.prisma.courseEnrollment.update({
      where: { id: enrollment.id },
      data: {
        progress: newProgress,
        completedAt: newProgress >= 100 ? new Date() : undefined,
      },
    });
  }

  async getMyCourses(userId: string) {
    return this.prisma.courseEnrollment.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' },
      include: {
        course: {
          include: {
            _count: { select: { lessons: true } },
          },
        },
      },
    });
  }
}
