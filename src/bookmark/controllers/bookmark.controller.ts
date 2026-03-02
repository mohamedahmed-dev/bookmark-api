import {
  Get,
  Post,
  Patch,
  Delete,
  Controller,
  Param,
  Body,
} from '@nestjs/common';
import { BookmarkService } from '../services/bookmark.service';
import { CreateBookmarkDto } from '../dto/create-bookmark.dto';
import { UpdateBookmarkDto } from '../dto/update-bookmark.dto';

@Controller('bookmarks')
export class BookmarkController {
  constructor(private readonly bookmarkService: BookmarkService) {}

  @Get()
  getAll() {
    return this.bookmarkService.getAll();
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.bookmarkService.getById(id);
  }

  @Post()
  create(@Body() body: CreateBookmarkDto) {
    return this.bookmarkService.create(body);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: UpdateBookmarkDto) {
    return this.bookmarkService.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.bookmarkService.delete(id);
  }
}
