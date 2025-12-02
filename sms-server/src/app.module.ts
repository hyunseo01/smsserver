import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SmsEvent } from './sms-event.entity';

@Module({
  imports: [
    // .env 로드 (전역)
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // TypeORM 설정
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'mysql' as const,
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT || 3306),
        username: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME,
        entities: [SmsEvent],
        synchronize: true, // 로컬용, 운영에서는 false
      }),
    }),

    // 레포지토리 주입을 위해
    TypeOrmModule.forFeature([SmsEvent]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
