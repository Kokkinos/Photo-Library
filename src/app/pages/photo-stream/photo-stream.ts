import { Component, inject, OnInit } from '@angular/core';
import { Photo } from '../../models/photo.model';
import { PhotoService } from '../../services/photo-service.service';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FavoritesService } from 'src/app/services/favorites.service';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-photo-stream',
  imports: [MatCardModule, MatProgressSpinnerModule, CommonModule, MatIconModule],
  templateUrl: './photo-stream.html',
  styleUrl: './photo-stream.scss',
  host: {
    '(window:scroll)': 'onScroll()'
  }
})
export class PhotoStream implements OnInit{
  private photoService = inject(PhotoService);
  private favoritesService = inject(FavoritesService);
  private snackBar = inject(MatSnackBar);
  photos = this.photoService.photos;
  loading = false;

  ngOnInit() {
    this.photoService.fetchPhotos(100);
    this.checkIfMorePhotosNeeded();
  }

  onScroll() {
    const scrollTop = window.scrollY;
    const clientHeight = document.documentElement.clientHeight;
    const scrollHeight = document.documentElement.scrollHeight;

    if (scrollTop + clientHeight >= scrollHeight - 200) {
      this.fetchMorePhotos();
    }
  }

  private fetchMorePhotos() {
    if (this.loading) return;
    this.loading = true;
    setTimeout(() => {
      this.photoService.fetchPhotos(20);
      this.loading = false;
    }, 2000);

  }

  private checkIfMorePhotosNeeded() {
    const clientHeight = document.documentElement.clientHeight;
    const scrollHeight = document.documentElement.scrollHeight;
    setTimeout(() => {
      if (scrollHeight <= clientHeight) {
      this.photoService.fetchPhotos(50);
      this.checkIfMorePhotosNeeded();
    }
    }, 1000);
  }

  onClick(photo: Photo) {
    this.favoritesService.addToFavorites(photo);
    photo.isFavorite = true;
    this.snackBar.open('Photo added to favorites!', 'Close', { duration: 2000 });
  }
}
