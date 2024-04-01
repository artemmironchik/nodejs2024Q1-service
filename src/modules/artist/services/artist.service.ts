import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ArtistRepository } from '../repositories/artist.repository';
import { isUUID } from 'class-validator';
import { CreateArtistDto } from '../dto/create-artist.dto';
import { UpdateArtistDto } from '../dto/update-artist.dto';

@Injectable()
export class ArtistService {
  constructor(private artistRepository: ArtistRepository) {}

  async getAllArtists() {
    const tracks = await this.artistRepository.getAllArtists();

    return tracks;
  }

  async getArtistById(id: string) {
    this.isIdValid(id);

    const track = await this.isArtistExists(id);

    return track;
  }

  async createArtist(track: CreateArtistDto) {
    const newTrack = await this.artistRepository.createArtist(track);

    return newTrack;
  }

  async updateArtist(id: string, trackData: UpdateArtistDto) {
    this.isIdValid(id);

    await this.isArtistExists(id);

    return await this.artistRepository.updateArtist(id, trackData);
  }

  async deleteArtist(id: string) {
    this.isIdValid(id);

    await this.isArtistExists(id);

    return this.artistRepository.deleteArtist(id);
  }

  private isIdValid(id: string) {
    if (!isUUID(id)) {
      throw new BadRequestException(`Invalid artist id ${id}`);
    }
  }

  private async isArtistExists(id: string) {
    const artist = await this.artistRepository.getArtistById(id);

    if (!artist) {
      throw new NotFoundException('Artist not found');
    }

    return artist;
  }
}
