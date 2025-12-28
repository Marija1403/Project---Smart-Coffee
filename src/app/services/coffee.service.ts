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
      imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80&auto=format&fit=crop'
    },
    {
      id: 2,
      name: 'Latte',
      description: 'Smooth blend with milk.',
      price: 3.0,
      imageUrl: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=800&q=80&auto=format&fit=crop'
    },
    {
      id: 3,
      name: 'Cappuccino',
      description: 'Foamy and rich.',
      price: 3.2,
      imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80&auto=format&fit=crop'
    }
  ];

  getCoffeeMenu(): Coffee[] {
    return this.coffeeMenu;
  }

  getCoffeeById(id: number): Coffee | undefined {
    return this.coffeeMenu.find(c => c.id === id);
  }
}
