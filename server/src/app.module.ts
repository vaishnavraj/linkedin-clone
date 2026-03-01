import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';

// Core
import { PrismaModule } from './common/prisma/prisma.module';
import configuration from './config/configuration';

// Feature Modules
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { ContentModule } from './modules/content/content.module';
import { JobModule } from './modules/job/job.module';
import { MessagingModule } from './modules/messaging/messaging.module';
import { NetworkModule } from './modules/network/network.module';
import { GroupModule } from './modules/group/group.module';
import { NotificationModule } from './modules/notification/notification.module';
import { LearningModule } from './modules/learning/learning.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { SearchModule } from './modules/search/search.module';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),

    // Rate Limiting
    ThrottlerModule.forRoot([{
      ttl: 60000,   // 1 minute
      limit: 100,   // 100 requests per minute
    }]),

    // Database
    PrismaModule,

    // Feature Modules
    AuthModule,
    UserModule,
    ContentModule,
    JobModule,
    MessagingModule,
    NetworkModule,
    GroupModule,
    NotificationModule,
    LearningModule,
    AnalyticsModule,
    SearchModule,
  ],
})
export class AppModule {}
