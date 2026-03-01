import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { MessagingService } from './messaging.service';

interface AuthenticatedSocket extends Socket {
  userId?: string;
}

@WebSocketGateway({
  cors: { origin: process.env.CLIENT_URL || 'http://localhost:3000' },
  namespace: '/chat',
})
export class MessagingGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;
  private logger = new Logger('MessagingGateway');
  private onlineUsers = new Map<string, string>(); // userId -> socketId

  constructor(private readonly messagingService: MessagingService) {}

  handleConnection(client: AuthenticatedSocket) {
    try {
      const token = client.handshake.auth?.token || client.handshake.headers?.authorization?.split(' ')[1];
      if (!token) {
        client.disconnect();
        return;
      }
      const payload = jwt.verify(token, process.env.JWT_SECRET as string) as any;
      client.userId = payload.sub;
      this.onlineUsers.set(payload.sub, client.id);
      this.logger.log(`User connected: ${payload.sub}`);

      // Notify contacts that user is online
      this.server.emit('user:online', { userId: payload.sub });
    } catch {
      client.disconnect();
    }
  }

  handleDisconnect(client: AuthenticatedSocket) {
    if (client.userId) {
      this.onlineUsers.delete(client.userId);
      this.server.emit('user:offline', { userId: client.userId });
      this.logger.log(`User disconnected: ${client.userId}`);
    }
  }

  @SubscribeMessage('message:send')
  async handleMessage(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() data: { conversationId: string; content: string; type?: string },
  ) {
    const message = await this.messagingService.sendMessage(
      client.userId as string,
      data.conversationId,
      data.content,
      data.type,
    );

    // Get conversation participants and emit to all online participants
    const participants = await this.messagingService.getConversationParticipants(data.conversationId);
    for (const participant of participants) {
      const socketId = this.onlineUsers.get(participant.userId);
      if (socketId) {
        this.server.to(socketId).emit('message:new', message);
      }
    }

    return message;
  }

  @SubscribeMessage('message:typing')
  handleTyping(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() data: { conversationId: string },
  ) {
    client.to(data.conversationId).emit('message:typing', {
      userId: client.userId,
      conversationId: data.conversationId,
    });
  }

  @SubscribeMessage('message:read')
  async handleRead(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() data: { conversationId: string; messageId: string },
  ) {
    await this.messagingService.markAsRead(client.userId as string, data.conversationId, data.messageId);
    client.to(data.conversationId).emit('message:read', {
      userId: client.userId,
      conversationId: data.conversationId,
      messageId: data.messageId,
    });
  }

  @SubscribeMessage('conversation:join')
  handleJoinConversation(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() data: { conversationId: string },
  ) {
    client.join(data.conversationId);
  }
}
