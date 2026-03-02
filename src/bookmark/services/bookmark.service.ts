import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BookmarkDocument } from '../schema/bookmark.schema';
import { CreateBookmarkDto } from '../dto/create-bookmark.dto';
import { UpdateBookmarkDto } from '../dto/update-bookmark.dto';

@Injectable()
export class BookmarkService {
  constructor(
    @InjectModel(BookmarkDocument.name)
    private bookmarkModel: Model<BookmarkDocument>,
  ) {}

  async getAll() {
    return this.bookmarkModel.find();
  }

  async getById(id: string) {
    const bookmark = await this.bookmarkModel.findById(id);
    if (!bookmark) throw new NotFoundException('Bookmark not found');
    return bookmark;
  }

  async create(data: CreateBookmarkDto) {
    return this.bookmarkModel.create(data);
  }

  async update(id: string, data: UpdateBookmarkDto) {
    const bookmark = await this.bookmarkModel.findByIdAndUpdate(id, data, {
      new: true,
    });
    if (!bookmark) throw new NotFoundException('your bookmark not found');
    return bookmark;
  }

  async delete(id: string) {
    const bookmark = await this.bookmarkModel.findByIdAndDelete(id);
    if (!bookmark) throw new NotFoundException('your bookmark not found');
    return { message: 'deleted successfully' };
  }
}
