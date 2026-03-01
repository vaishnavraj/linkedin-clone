import {
  Controller, Get, Post, Patch, Delete, Param, Body, Query, UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { GroupService } from './group.service';

@ApiTags('groups')
@Controller('groups')
export class GroupController {
  constructor(private readonly groupService: GroupService) {}

  @Get()
  @ApiOperation({ summary: 'Discover groups' })
  async listGroups(@Query('q') query?: string, @Query('page') page = 1, @Query('limit') limit = 20) {
    return this.groupService.listGroups(query, +page, +limit);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a group' })
  async createGroup(@CurrentUser('id') userId: string, @Body() dto: any) {
    return this.groupService.createGroup(userId, dto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get group details' })
  async getGroup(@Param('id') id: string) {
    return this.groupService.getGroup(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update group settings' })
  async updateGroup(@CurrentUser('id') userId: string, @Param('id') id: string, @Body() dto: any) {
    return this.groupService.updateGroup(userId, id, dto);
  }

  @Post(':id/join')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Join a group' })
  async joinGroup(@CurrentUser('id') userId: string, @Param('id') groupId: string) {
    return this.groupService.joinGroup(userId, groupId);
  }

  @Delete(':id/leave')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Leave a group' })
  async leaveGroup(@CurrentUser('id') userId: string, @Param('id') groupId: string) {
    return this.groupService.leaveGroup(userId, groupId);
  }

  @Get(':id/members')
  @ApiOperation({ summary: 'List group members' })
  async getMembers(@Param('id') groupId: string) {
    return this.groupService.getMembers(groupId);
  }

  // --- Events ---
  @Post(':id/events')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a group event' })
  async createEvent(@CurrentUser('id') userId: string, @Param('id') groupId: string, @Body() dto: any) {
    return this.groupService.createEvent(userId, groupId, dto);
  }

  @Get(':id/events')
  @ApiOperation({ summary: 'List group events' })
  async getEvents(@Param('id') groupId: string) {
    return this.groupService.getEvents(groupId);
  }
}
