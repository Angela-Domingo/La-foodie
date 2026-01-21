import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuService } from '../../services/menu.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-menu-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  template: `
    <div class="menu-container">
      <h1 class="title">La Foodie Signature Menu</h1>
      
      <div class="menu-grid">
        <mat-card class="card" *ngFor="let item of menuItems$ | async">
          <img mat-card-image [src]="item.image" [alt]="item.name">
          
          <mat-card-content>
            <div class="header">
              <h3>{{ item.name }}</h3>
              <span [ngClass]="{'price-tag': true, 'high-price': item.price > 500}">
                ₹{{ item.price }}
              </span>
            </div>
            
            <p>{{ item.description }}</p>

            <span class="badge" *ngIf="item.category === 'Beverages'">DRINK</span>
            <span class="badge snack" *ngIf="item.category === 'Starters'">SNACK</span>
          </mat-card-content>

          <mat-card-actions>
            <button mat-flat-button color="accent">Add to Cart</button>
          </mat-card-actions>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .menu-container { padding: 40px; background: #fafafa; }
    .title { text-align: center; margin-bottom: 40px; font-family: 'serif'; font-size: 32px; }
    .menu-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
    .card { border-radius: 12px; transition: transform 0.2s; }
    .card:hover { transform: scale(1.02); }
    .header { display: flex; justify-content: space-between; align-items: center; margin-top: 10px; }
    .price-tag { font-weight: bold; color: #2ecc71; }
    .high-price { color: #e74c3c; } /* Highlight items > ₹500 */
    .badge { font-size: 10px; background: #3498db; color: white; padding: 2px 8px; border-radius: 4px; }
    .badge.snack { background: #f39c12; }
    img { height: 180px; object-fit: cover; }
  `]
})
export class MenuListComponent {
  private menuService = inject(MenuService);
  menuItems$ = this.menuService.getMenuItems();
}