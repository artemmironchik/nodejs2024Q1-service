import { Module } from '@nestjs/common';
import { FavoritesService } from './services/favorites.service';
import { FavoritesController } from './controllers/favorites.controller';
import { FavoritesRepository } from './repositories/favorites.repository';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  providers: [FavoritesService, FavoritesRepository],
  controllers: [FavoritesController],
  imports: [PrismaModule],
})
export class FavoritesModule {}
