import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class HeroComponent {
  @Output() tabSelect = new EventEmitter<string>();

  badge = 'Café Honey · 100% colombiano';
  title = 'Evocation Coffe';
  tagline = 'Donde el sabor evoca recuerdos y cada sorbo inspira.';
  text =
    'Somos una tienda–cafetería de barrio en Bogotá, especializada en café de origen y métodos artesanales. Disfruta nuestro café Honey, molido o en grano, y acompáñalo con productos frescos de la tienda.';

  primaryActionText = 'Pedir domicilio';
  secondaryActionText = 'Ver promociones';
}