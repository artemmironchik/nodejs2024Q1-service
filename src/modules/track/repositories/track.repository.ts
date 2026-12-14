import { Injectable } from '@nestjs/common';

import { PrismaService } from 'src/modules/prisma/services/prisma.service';
import { CreateTrackDto } from '../dto/create-track.dto';
import { UpdateTrackDto } from '../dto/update-track.dto';

@Injectable()
export class TrackRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getAllTracks() {
    return await this.prisma.track.findMany();
  }

  async getTrackById(id: string) {
    return await this.prisma.track.findUnique({ where: { id } });
  }

  async createTrack(trackData: CreateTrackDto) {
    return await this.prisma.track.create({
      data: trackData,
    });
  }

  async updateTrack(id: string, trackData: UpdateTrackDto) {
    return await this.prisma.track.update({
      where: { id },
      data: trackData,
    });
  }

  async deleteTrack(id: string) {
    return this.prisma.track.delete({ where: { id } });
  }
}
