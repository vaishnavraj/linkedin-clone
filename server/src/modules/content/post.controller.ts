import {
  Controller, Get, Post, Patch, Delete, Param, Body, Query, UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { PostService } from './post.service';
import { CreatePostDto } from './dto/create-post.dto';

@ApiTags('content')
@Controller('posts')
export class PostController {
  constructor(private readonly postService: PostService) {}

  @Get('feed')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get personalized feed' })
  @ApiQuery({ name: 'cursor', required: false })
  @ApiQuery({ name: 'limit', required: false })
  async getFeed(
    @CurrentUser('id') userId: string,
    @Query('cursor') cursor?: string,
    @Query('limit') limit = 20,
  ) {
    return this.postService.getFeed(userId, cursor, +limit);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new post' })
  async createPost(@CurrentUser('id') userId: string, @Body() dto: CreatePostDto) {
    return this.postService.createPost(userId, dto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single post with comments' })
  async getPost(@Param('id') id: string) {
    return this.postService.getPost(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a post' })
  async updatePost(
    @CurrentUser('id') userId: string,
    @Param('id') id: string,
    @Body() dto: CreatePostDto,
  ) {
    return this.postService.updatePost(userId, id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a post' })
  async deletePost(@CurrentUser('id') userId: string, @Param('id') id: string) {
    return this.postService.deletePost(userId, id);
  }

  // --- Reactions ---
  @Post(':id/react')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'React to a post (like, celebrate, support, insightful, love, funny)' })
  async reactToPost(
    @CurrentUser('id') userId: string,
    @Param('id') postId: string,
    @Body('type') type: string,
  ) {
    return this.postService.reactToPost(userId, postId, type);
  }

  @Delete(':id/react')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Remove reaction from a post' })
  async removeReaction(@CurrentUser('id') userId: string, @Param('id') postId: string) {
    return this.postService.removeReaction(userId, postId);
  }

  // --- Comments ---
  @Post(':id/comments')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Add a comment to a post' })
  async addComment(
    @CurrentUser('id') userId: string,
    @Param('id') postId: string,
    @Body('content') content: string,
    @Body('parentId') parentId?: string,
  ) {
    return this.postService.addComment(userId, postId, content, parentId);
  }

  @Delete(':postId/comments/:commentId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a comment' })
  async deleteComment(
    @CurrentUser('id') userId: string,
    @Param('commentId') commentId: string,
  ) {
    return this.postService.deleteComment(userId, commentId);
  }

  // --- Bookmarks ---
  @Post(':id/bookmark')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Bookmark a post' })
  async bookmarkPost(@CurrentUser('id') userId: string, @Param('id') postId: string) {
    return this.postService.bookmarkPost(userId, postId);
  }

  @Delete(':id/bookmark')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Remove bookmark' })
  async removeBookmark(@CurrentUser('id') userId: string, @Param('id') postId: string) {
    return this.postService.removeBookmark(userId, postId);
  }
}
