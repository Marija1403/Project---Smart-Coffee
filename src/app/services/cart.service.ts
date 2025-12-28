import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Coffee } from './coffee.service';

export interface CartItem extends Coffee {
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private storageKey = 'smartcoffee_cart_v1';
  private itemsSubject = new BehaviorSubject<CartItem[]>(this.loadFromStorage());
  items$ = this.itemsSubject.asObservable();

  private loadFromStorage(): CartItem[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(items: CartItem[]) {
    this.itemsSubject.next(items);
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(items));
    } catch {}
  }

  getItems(): CartItem[] {
    return this.itemsSubject.getValue();
  }

  addToCart(coffee: Coffee, qty = 1) {
    const items = [...this.getItems()];
    const existing = items.find(i => i.id === coffee.id);
    if (existing) existing.quantity += qty;
    else items.push({ ...coffee, quantity: qty });
    this.saveToStorage(items);
  }

  removeFromCart(coffeeId: number) {
    const items = this.getItems().filter(i => i.id !== coffeeId);
    this.saveToStorage(items);
  }

  updateQuantity(coffeeId: number, quantity: number) {
    const items = this.getItems().map(i => i.id === coffeeId ? { ...i, quantity } : i).filter(i => i.quantity > 0);
    this.saveToStorage(items);
  }

  clearCart() {
    this.saveToStorage([]);
  }
}
