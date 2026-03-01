import {
  Controller, Get, Patch, Post, Delete, Param, Body, Query, UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserService } from './user.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ExperienceDto } from './dto/experience.dto';
import { EducationDto } from './dto/education.dto';

@ApiTags('users')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('search')
  @ApiOperation({ summary: 'Search users by name, headline, or skills' })
  @ApiQuery({ name: 'q', required: true })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  async searchUsers(
    @Query('q') query: string,
    @Query('page') page = 1,
    @Query('limit') limit = 20,
  ) {
    return this.userService.searchUsers(query, +page, +limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user public profile by ID' })
  async getProfile(@Param('id') id: string) {
    return this.userService.getProfile(id);
  }

  @Patch('me/profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update current user profile' })
  async updateProfile(@CurrentUser('id') userId: string, @Body() dto: UpdateProfileDto) {
    return this.userService.updateProfile(userId, dto);
  }

  // --- Experience ---
  @Post('me/experience')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Add work experience' })
  async addExperience(@CurrentUser('id') userId: string, @Body() dto: ExperienceDto) {
    return this.userService.addExperience(userId, dto);
  }

  @Patch('me/experience/:expId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update work experience' })
  async updateExperience(
    @CurrentUser('id') userId: string,
    @Param('expId') expId: string,
    @Body() dto: ExperienceDto,
  ) {
    return this.userService.updateExperience(userId, expId, dto);
  }

  @Delete('me/experience/:expId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete work experience' })
  async deleteExperience(@CurrentUser('id') userId: string, @Param('expId') expId: string) {
    return this.userService.deleteExperience(userId, expId);
  }

  // --- Education ---
  @Post('me/education')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Add education entry' })
  async addEducation(@CurrentUser('id') userId: string, @Body() dto: EducationDto) {
    return this.userService.addEducation(userId, dto);
  }

  @Patch('me/education/:eduId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update education entry' })
  async updateEducation(
    @CurrentUser('id') userId: string,
    @Param('eduId') eduId: string,
    @Body() dto: EducationDto,
  ) {
    return this.userService.updateEducation(userId, eduId, dto);
  }

  @Delete('me/education/:eduId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete education entry' })
  async deleteEducation(@CurrentUser('id') userId: string, @Param('eduId') eduId: string) {
    return this.userService.deleteEducation(userId, eduId);
  }

  // --- Skills ---
  @Post('me/skills')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Add skill to profile' })
  async addSkill(@CurrentUser('id') userId: string, @Body('skillId') skillId: string) {
    return this.userService.addSkill(userId, skillId);
  }

  @Delete('me/skills/:skillId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Remove skill from profile' })
  async removeSkill(@CurrentUser('id') userId: string, @Param('skillId') skillId: string) {
    return this.userService.removeSkill(userId, skillId);
  }

  @Post(':id/endorse/:skillId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Endorse a user skill' })
  async endorseSkill(
    @CurrentUser('id') endorserId: string,
    @Param('id') profileId: string,
    @Param('skillId') skillId: string,
  ) {
    return this.userService.endorseSkill(endorserId, profileId, skillId);
  }
}
