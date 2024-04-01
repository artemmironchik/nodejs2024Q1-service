import { Injectable } from '@nestjs/common';

import { PrismaService } from 'src/modules/prisma/services/prisma.service';
import { CreateArtistDto } from '../dto/create-artist.dto';
import { UpdateArtistDto } from '../dto/update-artist.dto';

@Injectable()
export class ArtistRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getAllArtists() {
    return await this.prisma.artist.findMany();
  }

  async getArtistById(id: string) {
    return await this.prisma.artist.findUnique({ where: { id } });
  }

  async createArtist(artistData: CreateArtistDto) {
    return await this.prisma.artist.create({ data: artistData });
  }

  async updateArtist(id: string, artistData: UpdateArtistDto) {
    return await this.prisma.artist.update({ where: { id }, data: artistData });
  }

  async deleteArtist(id: string) {
    return await this.prisma.artist.delete({ where: { id } });
  }
}
