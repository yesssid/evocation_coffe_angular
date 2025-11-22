import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { HeaderComponent } from './header/header';
import { HeroComponent } from './hero/hero';
import { ProductsComponent } from './products/products';
import { FooterComponent } from './footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.scss',

  imports: [
    RouterOutlet, 
    HeaderComponent, 
    HeroComponent, 
    ProductsComponent,
    FooterComponent
  ],
})
export class App {
  title = 'evocation-coffe-angular';
}