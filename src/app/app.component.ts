import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { BackToTop } from "./shared/back-to-top/back-to-top";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, BackToTop],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'gallery-template';
}
