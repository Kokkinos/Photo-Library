import { TestBed } from '@angular/core/testing';
import { FavoritesService } from './favorites.service';
import { Photo } from '../models/photo.model';

describe('FavoritesService', () => {
  let service: FavoritesService;
  const photo: Photo = { id: '123', url: 'https://picsum.photos/id/123/200/300' };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(FavoritesService);
  });

  it('should add a photo to favorites', () => {
    service.addToFavorites(photo);
    expect(service.favoritePhotos().length).toBe(1);
    expect(service.favoritePhotos()[0].id).toBe('123');
  });

  it('should not add duplicate photos', () => {
    service.addToFavorites(photo);
    service.addToFavorites(photo);
    expect(service.favoritePhotos().length).toBe(1);
  });

  it('should remove a photo from favorites', () => {
    service.addToFavorites(photo);
    service.removeFromFavorites(photo.id);
    expect(service.favoritePhotos().length).toBe(0);
  });

  it('should persist favorites in localStorage', () => {
    service.addToFavorites(photo);
    const stored = JSON.parse(localStorage.getItem('favoritePhotos')!);
    expect(stored.length).toBe(1);
    expect(stored[0].id).toBe('123');
  });
});
