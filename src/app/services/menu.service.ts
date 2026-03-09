import { Injectable } from '@angular/core';
import { MenuItem } from '../models/menu-item.model';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MenuService {
  private mockData: MenuItem[] = [
    {
      id: '1',
      name: 'Truffle Pizza',
      category: 'Main',
      price: 650,
      description: 'Rich truffle oil and wild mushrooms.',
      image: 'https://images.pexels.com/photos/367915/pexels-photo-367915.jpeg',
      ingredients: ['Dough', 'Truffle Oil', 'Mushrooms'],
      recommended: true
    },
    {
      id: '2',
      name: 'Iced Americano',
      category: 'Drinks',
      price: 180,
      description: 'Premium Arabica beans over ice.',
      image: 'https://images.pexels.com/photos/2615323/pexels-photo-2615323.jpeg',
      ingredients: ['Coffee', 'Water', 'Ice'],
      recommended: false
    },
    {
      id: '3',
      name: 'Garlic Bruschetta',
      category: 'Starters',
      price: 240,
      description: 'Toasted baguette with cherry tomatoes.',
      image: 'https://images.pexels.com/photos/4969892/pexels-photo-4969892.jpeg',
      ingredients: ['Bread','Olive oil','Garlic'],
      recommended: true
    },
    {
      id: "4",
      name: "Pasta Carbonara",
      category: "Main",
      price: 520,
      description: "Classic creamy sauce with crispy bacon.",
      image: "https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg",
      ingredients: ['Spaghetti','Cheese','Eggs','Black pepper'],
      recommended: false
    },
    {
      id: '5',
      name: 'Berry Smoothie',
      category: 'Drinks',
      price: 210,
      description: 'Fresh forest berries blended with yogurt.',
      image: 'https://images.pexels.com/photos/103566/pexels-photo-103566.jpeg',
      ingredients: ['Mixed Berries', 'Yogurt', 'Honey'],
      recommended: false
    },
    {
      id: '6',
      name: 'Stuffed Mushrooms',
      category: 'Starters',
      price: 310,
      description: 'Mushrooms filled with herb cream cheese.',
      image: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg',
      ingredients: ['Mushrooms', 'Cream Cheese', 'Herbs'],
      recommended: true
    }
  ];

  getMenuItems(): Observable<MenuItem[]> {
    return of(this.mockData);
  }

  getItemById(id: string): Observable<MenuItem> {
    const item = this.mockData.find(m => m.id === id);
    return of(item!);
  }
}