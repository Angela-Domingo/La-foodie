import { Component, inject, input, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MenuService } from '../../services/menu.service';
import { CartService } from '../../services/cart.service';
import { MenuItem } from '../../models/menu-item.model';

@Component({
  selector: 'app-menu-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatIconModule],
  template: `
    <div class="detail-page" *ngIf="item() as data">
      <button mat-icon-button routerLink="/menu" class="back-btn">
        <mat-icon>arrow_back</mat-icon>
      </button>
      
      <div class="content-wrapper">
        <img [src]="data.image" [alt]="data.name" class="detail-img">
        
        <div class="info">
          <h1>{{ data.name }}</h1>
          <p class="category">{{ data.category }}</p>
          <p class="price">{{ data.price | currency:'INR' }}</p>
          
          <div class="section">
            <h3>Description</h3>
            <p>{{ data.description }}</p>
          </div>

          <div class="section">
            <h3>Ingredients</h3>
            <ul>
              <li *ngFor="let ing of data.ingredients">{{ ing }}</li>
            </ul>
          </div>

          <button mat-flat-button color="warn" (click)="cart.addToCart(data)" class="add-btn">
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .detail-page { padding: 40px; max-width: 1000px; margin: 0 auto; }
    .content-wrapper { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-top: 20px; }
    .detail-img { width: 100%; border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
    .price { font-size: 24px; font-weight: bold; color: #ff4757; }
    .category { color: #636e72; text-transform: uppercase; letter-spacing: 1px; }
    .section { margin: 25px 0; }
    ul { display: flex; flex-wrap: wrap; gap: 10px; padding: 0; list-style: none; }
    li { background: #f1f2f6; padding: 5px 15px; border-radius: 20px; font-size: 14px; }
    .add-btn { width: 100%; height: 50px; font-weight: bold; font-size: 16px; }
    @media (max-width: 768px) { .content-wrapper { grid-template-columns: 1fr; } }
  `]
})
export class MenuDetailComponent implements OnInit {
  id = input.required<string>(); // Captures the :id from the URL
  private menuService = inject(MenuService);
  public cart = inject(CartService);
  item = signal<MenuItem | null>(null);

  ngOnInit() {
    this.menuService.getItemById(this.id()).subscribe(data => {
      this.item.set(data);
    });
  }
}