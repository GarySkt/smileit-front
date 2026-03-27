import { Component } from '@angular/core';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-desk',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    CarouselModule
  ],
  templateUrl: './desk.component.html',
})
export class DeskComponent {
  customOptions: OwlOptions = {
    loop: true,
    autoplay: true,
    autoplayTimeout: 3000,
    dots: true,
    rtl: true,
    nav: false,
    responsive: {
      0: { items: 1 },
      600: { items: 2 },
      1000: { items: 3 }
    }
  };

  // Example slides (could come from API)
  slides = [
    { id: 1, title: 'A laptop on a desk with minimal desk', img: 'assets/images/backgrounds/laptop-desk.webp' },
    { id: 2, title: 'Beautiful, responsive, and built for results', img: 'assets/images/backgrounds/laptop-desk.webp' },
    { id: 3, title: 'A laptop on a desk with minimal desk', img: 'assets/images/backgrounds/laptop-desk.webp' }
  ];
}
