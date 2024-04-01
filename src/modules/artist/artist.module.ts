import { Module } from '@nestjs/common';
import { ArtistService } from './services/artist.service';
import { ArtistController } from './controllers/artist.controller';
import { ArtistRepository } from './repositories/artist.repository';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  providers: [ArtistService, ArtistRepository],
  controllers: [ArtistController],
  imports: [PrismaModule],
})
export class ArtistModule {}
