import { Module } from '@nestjs/common';
import { AlbumService } from './services/album.service';
import { AlbumController } from './controllers/album.controller';
import { AlbumRepository } from './repositories/album.repository';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  providers: [AlbumService, AlbumRepository],
  controllers: [AlbumController],
  imports: [PrismaModule],
})
export class AlbumModule {}
