import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuService } from '../../services/menu.service';
import { CartService } from '../../services/cart.service';
import { FilterPipe } from '../../pipes/filter.pipe';
import { HighlightDirective } from '../../directives/highlight.directive';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-menu-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FilterPipe, HighlightDirective, MatCardModule, MatButtonModule, MatChipsModule],
  template: `
    <div class="menu-page">
      <div class="filter-header">
        <mat-chip-listbox (change)="selectedCategory.set($event.value)">
          <mat-chip-option selected value="All">All Items</mat-chip-option>
          <mat-chip-option value="Main">Main Course</mat-chip-option>
          <mat-chip-option value="Drinks">Drinks</mat-chip-option>
          <mat-chip-option value="Starters">Starters</mat-chip-option>
        </mat-chip-listbox>
      </div>

      <div class="food-grid">
        <mat-card *ngFor="let item of (menuItems$ | async) | filterCategory: selectedCategory()" 
                  [appHighlight]="item.recommended" class="food-card">
          <div class="image-wrapper">
            <img mat-card-image [src]="item.image" [alt]="item.name">
          </div>
          <mat-card-content>
            <div class="title-section">
              <h3>{{ item.name }}</h3>
              <span class="price">{{ item.price | currency:'INR' }}</span>
            </div>
            <p class="desc">{{ item.description }}</p>
          </mat-card-content>
          <mat-card-actions>
            <button mat-button color="primary" [routerLink]="['/menu', item.id]">DETAILS</button>
            <button mat-flat-button color="warn" (click)="cart.addToCart(item)">ADD TO CART</button>
          </mat-card-actions>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .menu-page { padding: 20px; max-width: 1200px; margin: 0 auto; }
    .filter-header { display: flex; justify-content: center; margin-bottom: 40px; }
    
    .food-grid { 
      display: grid; 
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); 
      gap: 25px; 
    }

    .food-card { 
      height: 100%; 
      display: flex; 
      flex-direction: column; 
      border-radius: 12px; 
      overflow: hidden;
      background: white !important;
      border: 1px solid #eee;
    }

    .image-wrapper { height: 200px; width: 100%; overflow: hidden; }
    .image-wrapper img { width: 100%; height: 100%; object-fit: cover; }

    .title-section { display: flex; justify-content: space-between; align-items: center; margin-top: 15px; }
    h3 { margin: 0; font-weight: 600; color: #333; }
    .price { font-weight: bold; color: #d32f2f; }
    .desc { color: #666; font-size: 0.9rem; height: 40px; margin: 10px 0; overflow: hidden; }

    mat-card-actions { padding: 16px !important; display: flex; justify-content: space-between; }
  `]
})
export class MenuListComponent {
  private menuService = inject(MenuService);
  public cart = inject(CartService);
  menuItems$ = this.menuService.getMenuItems();
  selectedCategory = signal('All');
}