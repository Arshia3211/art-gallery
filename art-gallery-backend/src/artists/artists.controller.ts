import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ArtistsService } from './artists.service';

@Controller('artists')
export class ArtistsController {
  constructor(private readonly artistsService: ArtistsService) {}

  // GET /api/artists
  @Get()
  findAll() {
    return this.artistsService.findAll();
  }

  // GET /api/artists/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.artistsService.findOne(id);
  }
}
