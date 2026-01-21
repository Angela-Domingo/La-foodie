import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, MatIconModule],
  template: `
    <mat-toolbar class="main-header">
      <div class="brand-container">
        <div class="logo-circle">
          <mat-icon>restaurant_menu</mat-icon>
        </div>
        <div class="text-group">
          <span class="brand-main">La Foodie</span>
          <span class="brand-sub">Premium Dining</span>
        </div>
      </div>

      <span class="spacer"></span>

      <div class="nav-actions">
        <button mat-button class="nav-link">MENU</button>
        <button mat-button class="nav-link">ORDERS</button>
        <button mat-icon-button class="cart-icon">
          <mat-icon>shopping_bag</mat-icon>
        </button>
      </div>
    </mat-toolbar>
  `,
  styles: [`
    .main-header {
      background: white;
      height: 90px;
      padding: 0 5%;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
      border-bottom: 1px solid #eee;
    }

    /* Top Left Heading Styling */
    .brand-container {
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
    }

    .logo-circle {
      background: #ff4757; /* Foodie Red */
      color: white;
      width: 45px;
      height: 45px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 12px;
      transform: rotate(-5deg); /* Artistic tilt */
    }

    .text-group {
      display: flex;
      flex-direction: column;
      line-height: 1.2;
    }

    .brand-main {
      font-family: 'Playfair Display', serif; /* Elegant Serif Font */
      font-size: 26px;
      font-weight: 700;
      color: #2d3436;
      letter-spacing: -0.5px;
    }

    .brand-sub {
      font-family: 'Poppins', sans-serif;
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 3px;
      color: #ff4757;
      font-weight: 600;
    }

    .spacer { flex: 1 1 auto; }

    /* Navigation Styling */
    .nav-link {
      font-family: 'Poppins', sans-serif;
      font-weight: 600;
      color: #636e72;
      margin: 0 5px;
    }

    .cart-icon {
      background: #f1f2f6;
      margin-left: 15px;
      color: #2d3436;
    }
  `]
})
export class NavbarComponent {}