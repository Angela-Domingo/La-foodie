import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule, MatToolbarModule, MatButtonModule, MatIconModule, MatBadgeModule],
  template: `
    <mat-toolbar class="navbar">
      <div class="logo-section" routerLink="/">
        <mat-icon class="logo-icon">fastfood</mat-icon>
        <span class="brand-name">La Foodie</span>
      </div>
      <span class="spacer"></span>
      <div class="nav-links">
        <button mat-button routerLink="/menu" routerLinkActive="active">MENU</button>
        <button mat-icon-button routerLink="/checkout">
          <mat-icon [matBadge]="cart.itemCount()" matBadgeColor="warn">shopping_cart</mat-icon>
        </button>
      </div>
    </mat-toolbar>
    <router-outlet></router-outlet>
  `,
  styles: [`
    .navbar { 
      background: white !important; 
      color: #333 !important;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06);
      position: sticky; 
      top: 0; 
      z-index: 1000; 
      padding: 0 40px;
    }
    .spacer { flex: 1 1 auto; }
    .logo-section { 
      display: flex; 
      align-items: center; 
      gap: 10px; 
      cursor: pointer; 
    }
    .logo-icon { 
      color: #d32f2f; 
      transform: scale(1.2); 
    }
    .brand-name { 
      font-size: 24px; 
      font-weight: 700; 
      letter-spacing: -0.5px;
    }
    .nav-links {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    button[routerLinkActive="active"] {
      color: #d32f2f !important;
    }
  `]
})
export class AppComponent {
  public cart = inject(CartService);
}