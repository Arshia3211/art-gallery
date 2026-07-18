import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { FaqsService } from './faqs.service';

@Controller('faqs')
export class FaqsController {
  constructor(private readonly faqsService: FaqsService) {}

  // GET /api/faqs
  @Get()
  findAll() {
    return this.faqsService.findAll();
  }

  // GET /api/faqs/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.faqsService.findOne(id);
  }
}
