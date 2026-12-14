import { Injectable } from '@nestjs/common';

import { PrismaService } from 'src/modules/prisma/services/prisma.service';

@Injectable()
export class FavoritesRepository {
  private readonly id = '1';
  constructor(private readonly prisma: PrismaService) {}

  private async createFavorites() {
    await this.prisma.favorites.create({
      data: {
        id: this.id,
        artists: {
          connect: [],
        },
        albums: {
          connect: [],
        },
        tracks: {
          connect: [],
        },
      },
    });
  }

  private async checkIfExists() {
    const favorites = await this.prisma.favorites.findUnique({
      where: { id: this.id },
    });

    if (!favorites) {
      await this.createFavorites();
    }
  }

  async getFavorites() {
    await this.checkIfExists();

    return await this.prisma.favorites.findUnique({
      where: { id: this.id },
      include: {
        albums: true,
        artists: true,
        tracks: true,
      },
    });
  }

  async getAlbums() {
    return await this.prisma.album.findMany();
  }

  async getArtists() {
    return await this.prisma.artist.findMany();
  }

  async getTracks() {
    return await this.prisma.track.findMany();
  }

  async addAlbum(id: string) {
    await this.checkIfExists();

    return await this.prisma.favorites.update({
      where: { id: this.id },
      data: {
        albums: {
          connect: {
            id,
          },
        },
      },
    });
  }

  async addArtist(id: string) {
    await this.checkIfExists();

    return await this.prisma.favorites.update({
      where: { id: this.id },
      data: {
        artists: {
          connect: {
            id,
          },
        },
      },
    });
  }

  async addTrack(id: string) {
    await this.checkIfExists();

    return await this.prisma.favorites.update({
      where: { id: this.id },
      data: {
        tracks: {
          connect: {
            id,
          },
        },
      },
    });
  }

  async removeAlbum(id: string) {
    await this.checkIfExists();

    return await this.prisma.favorites.update({
      where: { id: this.id },
      data: {
        albums: {
          disconnect: {
            id,
          },
        },
      },
    });
  }

  async removeArtist(id: string) {
    await this.checkIfExists();

    return await this.prisma.favorites.update({
      where: { id: this.id },
      data: {
        artists: {
          disconnect: {
            id,
          },
        },
      },
    });
  }

  async removeTrack(id: string) {
    await this.checkIfExists();

    return await this.prisma.favorites.update({
      where: { id: this.id },
      data: {
        tracks: {
          disconnect: {
            id,
          },
        },
      },
    });
  }
}
