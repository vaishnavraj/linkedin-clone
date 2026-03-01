import { Controller, Get, Post, Query, Param, UseGuards, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { AnalyticsService } from './analytics.service';

@ApiTags('analytics')
@Controller('analytics')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('profile')
  @ApiOperation({ summary: 'Get profile analytics (views, search appearances)' })
  async getProfileAnalytics(
    @CurrentUser('id') userId: string,
    @Query('days') days = 30,
  ) {
    return this.analyticsService.getProfileAnalytics(userId, +days);
  }

  @Get('post/:postId')
  @ApiOperation({ summary: 'Get post analytics (impressions, reactions, shares)' })
  async getPostAnalytics(@CurrentUser('id') userId: string, @Param('postId') postId: string) {
    return this.analyticsService.getPostAnalytics(userId, postId);
  }

  @Get('dashboard')
  @ApiOperation({ summary: 'Get overview dashboard stats' })
  async getDashboard(@CurrentUser('id') userId: string) {
    return this.analyticsService.getDashboard(userId);
  }

  @Post('profile-view')
  @ApiOperation({ summary: 'Record a profile view' })
  async recordProfileView(
    @CurrentUser('id') viewerId: string,
    @Body('profileId') profileId: string,
  ) {
    return this.analyticsService.recordProfileView(viewerId, profileId);
  }
}
