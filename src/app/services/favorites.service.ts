import { Injectable, signal } from "@angular/core";
import { Photo } from "../models/photo.model";

const FAVORITES_KEY = 'favoritePhotos';

@Injectable({
    providedIn: 'root'
})
export class FavoritesService {
    favoritePhotos = signal<Photo[]>([]);

    constructor() {
        this.loadFromLocalStorage();
    }

    private loadFromLocalStorage() {
        try {
            const storedFavorites = localStorage.getItem(FAVORITES_KEY);
            if (storedFavorites) {
                this.favoritePhotos.set(JSON.parse(storedFavorites));
            }
        } catch (error) {
            console.error('Error loading favorites from localStorage:', error);
        }
    }

    private saveToLocalStorage() {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(this.favoritePhotos()));
    }

    addToFavorites(photo: Photo) {
        this.favoritePhotos().find(p => p.id === photo.id) ? null : this.favoritePhotos.update(photos => [...photos, photo]);
        this.saveToLocalStorage();
    }

    removeFromFavorites(photoId: string) {
        this.favoritePhotos.update(photos => photos.filter(photo => photo.id !== photoId));
        this.saveToLocalStorage();
    }

}