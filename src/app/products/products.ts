import { Component } from '@angular/core';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.scss'
})
export class ProductsComponent {
  activeTab: string = 'domicilios';

  selectTab(tabName: string) {
    this.activeTab = tabName;
  }
}