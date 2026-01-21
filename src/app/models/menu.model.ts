export interface MenuItem {
  id: number;
  name: string;
  category: 'Starters' | 'Main' | 'Dessert' | 'Beverages';
  price: number;
  description: string;
  image: string;
  ingredients: string[]; // Added for Approach 2 "menu-detail" requirement
}

export interface CartItem extends MenuItem {
  quantity: number;
}