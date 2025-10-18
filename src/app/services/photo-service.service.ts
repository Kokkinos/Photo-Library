import { inject, Injectable, signal } from "@angular/core";
import { Photo } from "../models/photo.model";
import { FavoritesService } from "./favorites.service";

@Injectable({
    providedIn: 'root'
})
export class PhotoService {
    private favaritesService = inject(FavoritesService);
    photos = signal<Photo[]>([]);

    fetchPhotos(count: number): void {
        try {
            for (let i = 0; i < count; i++) {
                const id = this.generateRandomId();
                const url = `https://picsum.photos/seed/${id}/200/300`;
                this.photos.update(currentPhotos => [...currentPhotos, { id, url }]);
            }
            this.photos().forEach(photo => {
                if (this.favaritesService.favoritePhotos().some(fav => fav.id === photo.id)) {
                    photo.isFavorite = true;
                }
            });
        } catch (error) {
            console.error('Error fetching photos:', error);
        }
    }

    private generateRandomId(): string {
        return Math.random().toString(36).substring(2, 10);
    }

    findPhotoUrl(photoId: string): string | undefined {
        const url = `https://picsum.photos/seed/${photoId}/900/1200`;
        return url;
    }
}