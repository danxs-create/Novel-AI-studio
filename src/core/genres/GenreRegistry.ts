import { Genre } from '../../types';

const seedGenres: Genre[] = [
  { id: 'romance', name: 'Romance', active: true },
  { id: 'comedy', name: 'Comedy', active: true },
  { id: 'action', name: 'Action', active: true },
  { id: 'fantasy', name: 'Fantasy', active: true },
  { id: 'sci-fi', name: 'Science Fiction', active: true },
  { id: 'drama', name: 'Drama', active: true },
  { id: 'mystery', name: 'Mystery', active: true },
  { id: 'horror', name: 'Horror', active: true },
  { id: 'thriller', name: 'Thriller', active: true },
  { id: 'adventure', name: 'Adventure', active: true },
  { id: 'school', name: 'School', active: true },
  { id: 'slice-of-life', name: 'Slice of Life', active: true },
];

export class GenreRegistry {
  private genres: Map<string, Genre> = new Map();

  constructor() {
    seedGenres.forEach(genre => this.genres.set(genre.id, genre));
  }

  getAllGenres(): Genre[] {
    return Array.from(this.genres.values()).filter(g => g.active);
  }

  getGenreById(id: string): Genre | undefined {
    return this.genres.get(id);
  }
}

export const genreRegistry = new GenreRegistry();
