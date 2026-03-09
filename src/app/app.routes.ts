import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { CartService } from './services/cart.service';
import { Router } from '@angular/router';

const authGuard = () => {
  const cart = inject(CartService);
  const router = inject(Router);
  return cart.itemCount() > 0 ? true : router.navigate(['/menu']);
};

export const routes: Routes = [
  { path: '', redirectTo: 'menu', pathMatch: 'full' },
  { 
    path: 'menu', 
    loadComponent: () => import('./components/menu-list/menu-list.component').then(m => m.MenuListComponent) 
  },
  { 
    path: 'menu/:id', 
    loadComponent: () => import('./components/menu-detail/menu-detail.components').then(m => m.MenuDetailComponent) 
  },
  { 
    path: 'checkout', 
    canActivate: [authGuard],
    loadComponent: () => import('./components/checkout/checkout.component').then(m => m.CheckoutComponent)
  }
];