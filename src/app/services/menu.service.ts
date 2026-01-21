import { Injectable } from '@angular/core';
import { MenuItem } from '../models/menu-item.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private menuData: MenuItem[] = [
    { 
      id: 1, 
      name: 'Truffle Mushroom Pizza', 
      category: 'Main', 
      price: 650, 
      description: 'Wild mushrooms, black truffle oil, mozzarella, and fresh thyme.', 
      image: 'https://images.pexels.com/photos/367915/pexels-photo-367915.jpeg?auto=compress&cs=tinysrgb&w=600' 
    },
    { 
      id: 6, 
      name: 'Wagyu Beef Burger', 
      category: 'Main', 
      price: 850, 
      description: 'Premium Wagyu patty, aged cheddar, and caramelized onions on brioche.', 
      image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=600' 
    },
    { 
      id: 7, 
      name: 'Pasta Carbonara', 
      category: 'Main', 
      price: 550, 
      description: 'Authentic Italian spaghetti with pancetta, creamy egg yolk, and pecorino romano.', 
      // NEW IMAGE: High-quality, appropriate display for Carbonara
      image: 'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=600' 
    },
    { 
      id: 8, 
      name: 'Butter Chicken & Naan', 
      category: 'Main', 
      price: 590, 
      description: 'Creamy tomato-based curry served with butter-brushed tandoori bread.', 
      image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=600' 
    },
    { id: 2, name: 'Sunset Passion Mocktail', category: 'Beverages', price: 250, description: 'Tropical passion fruit blended with lime and soda.', image: 'https://images.pexels.com/photos/2109099/pexels-photo-2109099.jpeg?w=600' },
    { id: 3, name: 'Crispy Calamari', category: 'Starters', price: 480, description: 'Lightly battered squid with spicy aioli dipping sauce.', image: 'https://images.pexels.com/photos/4181933/pexels-photo-4181933.jpeg?w=600' },
    { id: 4, name: 'Iced Berry Fusion', category: 'Beverages', price: 180, description: 'Refreshing lemonade infused with fresh forest berries.', image: 'https://images.pexels.com/photos/1194030/pexels-photo-1194030.jpeg?w=600' },
    { id: 5, name: 'Garden Bruschetta', category: 'Starters', price: 320, description: 'Toasted sourdough topped with tomatoes and balsamic glaze.', image: 'https://images.pexels.com/photos/5695918/pexels-photo-5695918.jpeg?w=600' }
  ];

  getMenuItems(): Observable<MenuItem[]> {
    return of(this.menuData);
  }
}