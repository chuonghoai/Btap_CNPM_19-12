import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CenterController } from './center.controller';
import { CenterSeed } from './center.seed';
import { CenterService } from './center.service';
import { Center, CenterSchema } from './schemas/center.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Center.name, schema: CenterSchema }]),
  ],
  controllers: [CenterController],
  providers: [CenterService, CenterSeed],
})
export class CenterModule {}
