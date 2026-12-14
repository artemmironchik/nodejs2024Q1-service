import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { TrackRepository } from '../repositories/track.repository';
import { isUUID } from 'class-validator';
import { CreateTrackDto } from '../dto/create-track.dto';
import { UpdateTrackDto } from '../dto/update-track.dto';

@Injectable()
export class TrackService {
  constructor(private trackRepository: TrackRepository) {}

  async getAllTracks() {
    const tracks = await this.trackRepository.getAllTracks();

    return tracks;
  }

  async getTrackById(id: string) {
    this.isIdValid(id);

    const track = await this.isTrackExists(id);

    return track;
  }

  async createTrack(track: CreateTrackDto) {
    const newTrack = await this.trackRepository.createTrack(track);

    return newTrack;
  }

  async updateTrack(id: string, trackData: UpdateTrackDto) {
    this.isIdValid(id);

    await this.isTrackExists(id);

    return await this.trackRepository.updateTrack(id, trackData);
  }

  async deleteTrack(id: string) {
    this.isIdValid(id);

    await this.isTrackExists(id);

    return this.trackRepository.deleteTrack(id);
  }

  private isIdValid(id: string) {
    if (!isUUID(id)) {
      throw new BadRequestException(`Invalid track id ${id}`);
    }
  }

  private async isTrackExists(id: string) {
    const track = await this.trackRepository.getTrackById(id);

    if (!track) {
      throw new NotFoundException('Track not found');
    }

    return track;
  }
}
