import { Controller, Get, Post, Patch, Param, Query, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { LearningService } from './learning.service';

@ApiTags('learning')
@Controller('learning')
export class LearningController {
  constructor(private readonly learningService: LearningService) {}

  @Get('courses')
  @ApiOperation({ summary: 'Browse courses' })
  async listCourses(
    @Query('q') query?: string,
    @Query('level') level?: string,
    @Query('page') page = 1,
    @Query('limit') limit = 20,
  ) {
    return this.learningService.listCourses(query, level, +page, +limit);
  }

  @Get('courses/:id')
  @ApiOperation({ summary: 'Get course details with lessons' })
  async getCourse(@Param('id') id: string) {
    return this.learningService.getCourse(id);
  }

  @Post('courses')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a course (instructor)' })
  async createCourse(@CurrentUser('id') userId: string, @Body() dto: any) {
    return this.learningService.createCourse(userId, dto);
  }

  @Post('courses/:id/enroll')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Enroll in a course' })
  async enroll(@CurrentUser('id') userId: string, @Param('id') courseId: string) {
    return this.learningService.enroll(userId, courseId);
  }

  @Patch('lessons/:lessonId/complete')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mark a lesson as completed' })
  async completeLesson(@CurrentUser('id') userId: string, @Param('lessonId') lessonId: string) {
    return this.learningService.completeLesson(userId, lessonId);
  }

  @Get('my-courses')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get enrolled courses with progress' })
  async getMyCourses(@CurrentUser('id') userId: string) {
    return this.learningService.getMyCourses(userId);
  }
}
