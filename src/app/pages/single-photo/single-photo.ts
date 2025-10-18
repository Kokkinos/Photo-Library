import { Component, inject, input, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { FavoritesService } from 'src/app/services/favorites.service';
import { PhotoService } from 'src/app/services/photo-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-single-photo',
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './single-photo.html',
  styleUrl: './single-photo.scss'
})
export class SinglePhoto implements OnInit {
  private photoService = inject(PhotoService);
  private favoritesService = inject(FavoritesService);
  private router = inject(Router);

  id = input.required<string>();
  url: string | undefined = '';
  
  ngOnInit(){
    this.url = this.photoService.findPhotoUrl(this.id());
  }

  remove() {
    this.favoritesService.removeFromFavorites(this.id());
    this.router.navigate(['/favorites']);
  }
  
}
