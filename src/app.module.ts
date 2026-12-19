import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { CenterModule } from './center/center.module';
import { CoursesModule } from './courses/courses.module';
import { HealthModule } from './health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri:
          configService.get<string>('MONGODB_URI') ||
          'mongodb://127.0.0.1:27017/CNPM_19-12',
        dbName: 'CNPM_19-12',
      }),
    }),
    HealthModule,
    CenterModule,
    CoursesModule,
  ],
})
export class AppModule { }
