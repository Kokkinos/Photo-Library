import { Routes } from "@angular/router";
import { Favorites } from "./pages/favorites/favorites";
import { PhotoStream } from "./pages/photo-stream/photo-stream";
import { SinglePhoto } from "./pages/single-photo/single-photo";

export const routes: Routes = [
    { path: '', component: PhotoStream },
    { path: 'favorites', component: Favorites },
    { path: 'photos/:id', component: SinglePhoto },
    { path: '**', redirectTo: '' }
];
