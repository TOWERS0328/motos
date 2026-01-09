import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ProductItem {
  id: number;
  name: string;
  brand: string;
  description: string;
  price: number;
  image: string;
}

@Component({
  selector: 'app-product',
  imports: [CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  selectedBrand: string = 'Todas';

  allProducts: ProductItem[] = [
    {
      id: 1,
      name: 'Honda Traffic',
      brand: 'Honda',
      description: 'Moto versátil y económica. Ideal para transporte diario en la ciudad.',
      price: 4500000,
      image: '/img/honda-traffic.jpg'
    },
    {
      id: 2,
      name: 'Honda Transalp',
      brand: 'Honda',
      description: 'Aventura y comodidad en las carreteras. Motor versátil y confiable.',
      price: 8200000,
      image: '/img/honda-transalp.jpg'
    },
    {
      id: 3,
      name: 'Kawasaki KX250',
      brand: 'Kawasaki',
      description: 'Moto de alto rendimiento. Perfecta para aventuras extremas y deportes.',
      price: 6800000,
      image: '/img/kawasaky-kx250.jpg'
    },
    {
      id: 4,
      name: 'Kawasaki 600',
      brand: 'Kawasaki',
      description: 'Potencia y elegancia en un solo modelo. Ideal para usuarios exigentes.',
      price: 9500000,
      image: '/img/kawasaky 600.jpg'
    },
    {
      id: 5,
      name: 'Suzuki 1200',
      brand: 'Suzuki',
      description: 'Gran cilindrada con tecnología avanzada. Máxima potencia y confort.',
      price: 10900000,
      image: '/img/suzuki-1200.jpg'
    },
    {
      id: 6,
      name: 'Suzuki Gixxer SF 720',
      brand: 'Suzuki',
      description: 'Deporte y estilo combinado. Una moto para los verdaderos apasionados.',
      price: 7300000,
      image: '/img/suzuki-gixxer-sf-720.jpg'
    }
  ];

  get filteredProducts(): ProductItem[] {
    if (this.selectedBrand === 'Todas') {
      return this.allProducts;
    }
    return this.allProducts.filter(product => product.brand === this.selectedBrand);
  }

  filterByBrand(brand: string): void {
    this.selectedBrand = brand;
  }

  formatPrice(price: number): string {
    return price.toLocaleString('es-CO');
  }
}
