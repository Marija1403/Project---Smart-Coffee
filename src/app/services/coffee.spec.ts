import { Injectable } from '@angular/core';

export interface Coffee {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class CoffeeService {
  private coffeeMenu: Coffee[] = [
    {
      id: 1,
      name: 'Espresso',
      description: 'Strong and bold Italian classic.',
      price: 2.5,
      imageUrl: 'assets/images/espresso.jpg'
    },
    {
      id: 2,
      name: 'Latte',
      description: 'Smooth blend with milk.',
      price: 3.0,
      imageUrl: 'assets/images/latte.jpg'
    },
    {
      id: 3,
      name: 'Cappuccino',
      description: 'Foamy and rich.',
      price: 3.2,
      imageUrl: 'assets/images/cappuccino.jpg'
    }
  ];

  getCoffeeMenu(): Coffee[] {
    return this.coffeeMenu;
  }

  getCoffeeById(id: number): Coffee | undefined {
    return this.coffeeMenu.find(c => c.id === id);
  }
}

