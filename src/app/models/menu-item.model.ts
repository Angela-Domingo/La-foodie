export interface MenuItem {
  id: number;
  name: string;
  category: 'Starters' | 'Main' | 'Dessert' | 'Beverages';
  price: number;
  description: string;
  image: string;
}