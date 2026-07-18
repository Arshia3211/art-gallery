import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ArtworksService } from './artworks.service';
import { CreateArtworkDto } from './dto/create-artwork.dto';
import { UpdateArtworkDto } from './dto/update-artwork.dto';
import { QueryArtworksDto } from './dto/query-artworks.dto';

@Controller('artworks')
export class ArtworksController {
  constructor(private readonly artworksService: ArtworksService) {}

  // GET /api/artworks?category=Abstract
  @Get()
  findAll(@Query() query: QueryArtworksDto) {
    return this.artworksService.findAll(query.category);
  }

  // GET /api/artworks/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.artworksService.findOne(id);
  }

  // POST /api/artworks
  @Post()
  create(@Body() dto: CreateArtworkDto) {
    return this.artworksService.create(dto);
  }

  // PATCH /api/artworks/:id
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateArtworkDto) {
    return this.artworksService.update(id, dto);
  }

  // PATCH /api/artworks/:id/like  { "liked": true }
  @Patch(':id/like')
  toggleLike(@Param('id', ParseIntPipe) id: number, @Body('liked') liked: boolean) {
    return this.artworksService.toggleLike(id, liked);
  }

  // DELETE /api/artworks/:id
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.artworksService.remove(id);
  }
}
