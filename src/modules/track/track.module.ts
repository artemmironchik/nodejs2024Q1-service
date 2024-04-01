import { Module } from '@nestjs/common';
import { TrackService } from './services/track.service';
import { TrackController } from './controllers/track.controller';
import { TrackRepository } from './repositories/track.repository';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  providers: [TrackService, TrackRepository],
  controllers: [TrackController],
  imports: [PrismaModule],
})
export class TrackModule {}
