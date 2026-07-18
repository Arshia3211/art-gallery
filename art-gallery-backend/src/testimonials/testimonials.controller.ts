import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { TestimonialsService } from './testimonials.service';

@Controller('testimonials')
export class TestimonialsController {
  constructor(private readonly testimonialsService: TestimonialsService) {}

  // GET /api/testimonials
  @Get()
  findAll() {
    return this.testimonialsService.findAll();
  }

  // GET /api/testimonials/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.testimonialsService.findOne(id);
  }
}
