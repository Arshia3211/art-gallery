import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SupabaseModule } from './supabase/supabase.module';
import { ArtworksModule } from './artworks/artworks.module';
import { ArtistsModule } from './artists/artists.module';
import { CategoriesModule } from './categories/categories.module';
import { TestimonialsModule } from './testimonials/testimonials.module';
import { FaqsModule } from './faqs/faqs.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    SupabaseModule,
    ArtworksModule,
    ArtistsModule,
    CategoriesModule,
    TestimonialsModule,
    FaqsModule,
  ],
})
export class AppModule {}
