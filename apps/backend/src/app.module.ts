import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { safeEnv } from './common/utils/safe-env.util';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: safeEnv('DATABASE_URL'),
      autoLoadEntities: true,
      synchronize: false,
      ssl:
        safeEnv('DB_SSL') === 'true'
          ? { rejectUnauthorized: false }
          : undefined,
    })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
