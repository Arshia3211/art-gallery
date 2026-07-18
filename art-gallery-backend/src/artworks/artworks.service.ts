import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreateArtworkDto } from './dto/create-artwork.dto';
import { UpdateArtworkDto } from './dto/update-artwork.dto';

const TABLE = 'artworks';

@Injectable()
export class ArtworksService {
  constructor(private supabase: SupabaseService) {}

  async findAll(category?: string) {
    let query = this.supabase
      .getClient()
      .from(TABLE)
      .select('*')
      .order('id', { ascending: true });

    if (category && category !== 'all') {
      query = query.eq('category', category);
    }

    const { data, error } = await query;
    if (error) throw new InternalServerErrorException(error.message);
    return data;
  }

  async findOne(id: number) {
    const { data, error } = await this.supabase
      .getClient()
      .from(TABLE)
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) throw new NotFoundException(`Artwork ${id} not found`);
    return data;
  }

  async create(dto: CreateArtworkDto) {
    const { data, error } = await this.supabase
      .getClient()
      .from(TABLE)
      .insert([{ ...dto, likes: 0 }])
      .select()
      .single();

    if (error) throw new InternalServerErrorException(error.message);
    return data;
  }

  async update(id: number, dto: UpdateArtworkDto) {
    await this.findOne(id);
    const { data, error } = await this.supabase
      .getClient()
      .from(TABLE)
      .update(dto)
      .eq('id', id)
      .select()
      .single();

    if (error) throw new InternalServerErrorException(error.message);
    return data;
  }

  async remove(id: number) {
    await this.findOne(id);
    const { error } = await this.supabase.getClient().from(TABLE).delete().eq('id', id);
    if (error) throw new InternalServerErrorException(error.message);
    return { deleted: true };
  }

  // Toggles a like: increments if liked=true, decrements if liked=false.
  // No user auth in this build, so "liked" state is tracked client-side only —
  // this endpoint just moves the shared counter.
  async toggleLike(id: number, liked: boolean) {
    const artwork = await this.findOne(id);
    const nextLikes = Math.max(0, artwork.likes + (liked ? 1 : -1));

    const { data, error } = await this.supabase
      .getClient()
      .from(TABLE)
      .update({ likes: nextLikes })
      .eq('id', id)
      .select()
      .single();

    if (error) throw new InternalServerErrorException(error.message);
    return data;
  }
}
