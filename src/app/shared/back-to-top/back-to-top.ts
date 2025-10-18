import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-back-to-top',
  imports: [CommonModule],
  templateUrl: './back-to-top.html',
  styleUrl: './back-to-top.scss',
  host: { '(window:scroll)': 'onWindowScroll()' }
})
export class BackToTop {
  private scrollY = signal(0);

  visible = computed(() => this.scrollY() > 400);

  onWindowScroll() {
    this.scrollY.set(window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0);
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
