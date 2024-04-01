import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { FavoritesRepository } from '../repositories/favorites.repository';
import { isUUID } from 'class-validator';

@Injectable()
export class FavoritesService {
  constructor(private favoritesRepository: FavoritesRepository) {}

  async getFavorites() {
    const favorites = await this.favoritesRepository.getFavorites();

    return favorites;
  }

  async addAlbum(id: string) {
    this.isIdValid(id);

    const album = (await this.favoritesRepository.getAlbums()).find(
      (album) => album.id === id,
    );

    if (!album) {
      throw new UnprocessableEntityException('Album not found');
    }

    return await this.favoritesRepository.addAlbum(id);
  }

  async addArtist(id: string) {
    this.isIdValid(id);

    const artist = (await this.favoritesRepository.getArtists()).find(
      (artist) => artist.id === id,
    );

    if (!artist) {
      throw new UnprocessableEntityException('Artist not found');
    }

    return this.favoritesRepository.addArtist(id);
  }

  async addTrack(id: string) {
    this.isIdValid(id);

    const track = (await this.favoritesRepository.getTracks()).find(
      (track) => track.id === id,
    );

    if (!track) {
      throw new UnprocessableEntityException('Track not found');
    }

    return this.favoritesRepository.addTrack(id);
  }

  async removeAlbum(id: string) {
    this.isIdValid(id);

    await this.isAlbumInFavorites(id);

    await this.favoritesRepository.removeAlbum(id);
  }

  async removeArtist(id: string) {
    this.isIdValid(id);

    await this.isArtistInFavorites(id);

    await this.favoritesRepository.removeArtist(id);
  }

  async removeTrack(id: string) {
    this.isIdValid(id);

    await this.isTrackInFavorites(id);

    await this.favoritesRepository.removeTrack(id);
  }

  private isIdValid(id: string) {
    if (!isUUID(id)) {
      throw new BadRequestException(`Invalid album id ${id}`);
    }
  }

  private async isAlbumInFavorites(id: string) {
    const album = (await this.favoritesRepository.getFavorites()).albums.find(
      (album) => album.id === id,
    );

    if (!album) {
      throw new NotFoundException('Album is not in favorites');
    }

    return album;
  }

  private async isArtistInFavorites(id: string) {
    const artist = (await this.favoritesRepository.getFavorites()).artists.find(
      (artist) => artist.id === id,
    );

    if (!artist) {
      throw new NotFoundException('Artist is not in favorites');
    }

    return artist;
  }

  private async isTrackInFavorites(id: string) {
    const track = (await this.favoritesRepository.getFavorites()).tracks.find(
      (track) => track.id === id,
    );

    if (!track) {
      throw new NotFoundException('Track is not in favorites');
    }

    return track;
  }
}
