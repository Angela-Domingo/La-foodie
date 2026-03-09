import { Injectable, signal, computed } from '@angular/core';
import { MenuItem } from '../models/menu-item.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  cartItems = signal<MenuItem[]>([]);
  totalAmount = computed(() => this.cartItems().reduce((acc, item) => acc + item.price, 0));
  itemCount = computed(() => this.cartItems().length);

  addToCart(item: MenuItem) {
    this.cartItems.update(items => [...items, item]);
  }

  clearCart() {
    this.cartItems.set([]);
  }
}