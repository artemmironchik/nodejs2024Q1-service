import { Injectable } from '@nestjs/common';

import { PrismaService } from 'src/modules/prisma/services/prisma.service';
import { CreateAlbumDto } from '../dto/create-album.dto';
import { UpdateAlbumDto } from '../dto/update-album.dto';

@Injectable()
export class AlbumRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getAllAlbums() {
    return await this.prisma.album.findMany();
  }

  async getAlbumById(id: string) {
    return this.prisma.album.findUnique({ where: { id } });
  }

  async createAlbum(albumData: CreateAlbumDto) {
    return await this.prisma.album.create({ data: albumData });
  }

  async updateAlbum(id: string, artistData: UpdateAlbumDto) {
    return await this.prisma.album.update({ where: { id }, data: artistData });
  }

  async deleteAlbum(id: string) {
    return await this.prisma.album.delete({ where: { id } });
  }
}
