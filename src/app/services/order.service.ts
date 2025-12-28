import { Injectable } from '@angular/core';

export interface PlacedOrder {
  id: string;
  items: any[];
  total: number;
  placedAt: string;
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private storageKey = 'smartcoffee_orders_v1';

  getOrders(): PlacedOrder[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  saveOrder(order: Omit<PlacedOrder, 'id' | 'placedAt'>) {
    const orders = this.getOrders();
    const placed: PlacedOrder = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      placedAt: new Date().toISOString(),
      ...order
    } as PlacedOrder;
    orders.unshift(placed);
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(orders));
    } catch {}
    return placed;
  }
}
