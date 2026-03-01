import { Controller, Get, Post, Delete, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { NetworkService } from './network.service';

@ApiTags('network')
@Controller('network')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class NetworkController {
  constructor(private readonly networkService: NetworkService) {}

  @Get('connections')
  @ApiOperation({ summary: 'List accepted connections' })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  async getConnections(
    @CurrentUser('id') userId: string,
    @Query('page') page = 1,
    @Query('limit') limit = 20,
  ) {
    return this.networkService.getConnections(userId, +page, +limit);
  }

  @Get('pending')
  @ApiOperation({ summary: 'List pending connection requests (received)' })
  async getPendingRequests(@CurrentUser('id') userId: string) {
    return this.networkService.getPendingRequests(userId);
  }

  @Get('sent')
  @ApiOperation({ summary: 'List sent connection requests' })
  async getSentRequests(@CurrentUser('id') userId: string) {
    return this.networkService.getSentRequests(userId);
  }

  @Post('connect/:userId')
  @ApiOperation({ summary: 'Send a connection request' })
  async sendRequest(@CurrentUser('id') requesterId: string, @Param('userId') addresseeId: string) {
    return this.networkService.sendConnectionRequest(requesterId, addresseeId);
  }

  @Post('accept/:connectionId')
  @ApiOperation({ summary: 'Accept a connection request' })
  async acceptRequest(
    @CurrentUser('id') userId: string,
    @Param('connectionId') connectionId: string,
  ) {
    return this.networkService.acceptConnectionRequest(userId, connectionId);
  }

  @Post('reject/:connectionId')
  @ApiOperation({ summary: 'Reject a connection request' })
  async rejectRequest(
    @CurrentUser('id') userId: string,
    @Param('connectionId') connectionId: string,
  ) {
    return this.networkService.rejectConnectionRequest(userId, connectionId);
  }

  @Delete('disconnect/:userId')
  @ApiOperation({ summary: 'Remove a connection' })
  async removeConnection(@CurrentUser('id') userId: string, @Param('userId') otherUserId: string) {
    return this.networkService.removeConnection(userId, otherUserId);
  }

  @Get('suggestions')
  @ApiOperation({ summary: 'Get connection suggestions (people you may know)' })
  async getSuggestions(@CurrentUser('id') userId: string) {
    return this.networkService.getSuggestions(userId);
  }

  @Get('mutual/:userId')
  @ApiOperation({ summary: 'Get mutual connections with a user' })
  async getMutualConnections(
    @CurrentUser('id') userId: string,
    @Param('userId') otherUserId: string,
  ) {
    return this.networkService.getMutualConnections(userId, otherUserId);
  }
}
