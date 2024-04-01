import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { AlbumRepository } from '../repositories/album.repository';
import { isUUID } from 'class-validator';
import { CreateAlbumDto } from '../dto/create-album.dto';
import { UpdateAlbumDto } from '../dto/update-album.dto';

@Injectable()
export class AlbumService {
  constructor(private albumRepository: AlbumRepository) {}

  async getAllAlbums() {
    const albums = await this.albumRepository.getAllAlbums();

    return albums;
  }

  async getAlbumById(id: string) {
    this.isIdValid(id);

    const album = await this.isAlbumExists(id);

    return album;
  }

  async createAlbum(album: CreateAlbumDto) {
    const newAlbum = await this.albumRepository.createAlbum(album);

    return newAlbum;
  }

  async updateAlbum(id: string, albumData: UpdateAlbumDto) {
    this.isIdValid(id);

    await this.isAlbumExists(id);

    return await this.albumRepository.updateAlbum(id, albumData);
  }

  async deleteAlbum(id: string) {
    this.isIdValid(id);

    await this.isAlbumExists(id);

    return this.albumRepository.deleteAlbum(id);
  }

  private isIdValid(id: string) {
    if (!isUUID(id)) {
      throw new BadRequestException(`Invalid album id ${id}`);
    }
  }

  private async isAlbumExists(id: string) {
    const album = await this.albumRepository.getAlbumById(id);

    if (!album) {
      throw new NotFoundException('Album not found');
    }

    return album;
  }
}
