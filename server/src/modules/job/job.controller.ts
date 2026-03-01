import {
  Controller, Get, Post, Patch, Delete, Param, Body, Query, UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { JobService } from './job.service';
import { CreateJobDto } from './dto/create-job.dto';

@ApiTags('jobs')
@Controller('jobs')
export class JobController {
  constructor(private readonly jobService: JobService) {}

  @Get()
  @ApiOperation({ summary: 'Search and list jobs' })
  @ApiQuery({ name: 'q', required: false })
  @ApiQuery({ name: 'location', required: false })
  @ApiQuery({ name: 'type', required: false, description: 'FULL_TIME, PART_TIME, CONTRACT, etc.' })
  @ApiQuery({ name: 'remote', required: false })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  async listJobs(
    @Query('q') query?: string,
    @Query('location') location?: string,
    @Query('type') type?: string,
    @Query('remote') remote?: string,
    @Query('page') page = 1,
    @Query('limit') limit = 20,
  ) {
    return this.jobService.listJobs({ query, location, type, remote: remote === 'true' }, +page, +limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get job details' })
  async getJob(@Param('id') id: string) {
    return this.jobService.getJob(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Post a new job (recruiter/company)' })
  async createJob(@CurrentUser('id') userId: string, @Body() dto: CreateJobDto) {
    return this.jobService.createJob(userId, dto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a job posting' })
  async updateJob(
    @CurrentUser('id') userId: string,
    @Param('id') id: string,
    @Body() dto: CreateJobDto,
  ) {
    return this.jobService.updateJob(userId, id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Close/delete a job posting' })
  async deleteJob(@CurrentUser('id') userId: string, @Param('id') id: string) {
    return this.jobService.deleteJob(userId, id);
  }

  // --- Applications ---
  @Post(':id/apply')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Apply for a job' })
  async applyForJob(
    @CurrentUser('id') userId: string,
    @Param('id') jobId: string,
    @Body('coverLetter') coverLetter?: string,
    @Body('resumeUrl') resumeUrl?: string,
  ) {
    return this.jobService.applyForJob(userId, jobId, coverLetter, resumeUrl);
  }

  @Get(':id/applications')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get applications for a job (recruiter)' })
  async getApplications(@CurrentUser('id') userId: string, @Param('id') jobId: string) {
    return this.jobService.getApplications(userId, jobId);
  }

  @Patch('applications/:appId/status')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update application status (recruiter)' })
  async updateApplicationStatus(
    @CurrentUser('id') userId: string,
    @Param('appId') appId: string,
    @Body('status') status: string,
  ) {
    return this.jobService.updateApplicationStatus(userId, appId, status);
  }

  @Get('me/applications')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get my job applications' })
  async getMyApplications(@CurrentUser('id') userId: string) {
    return this.jobService.getMyApplications(userId);
  }
}
