import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CartService } from '../../services/cart.service';
import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatSelectModule, // This reference now works
    MatSnackBarModule
  ],
  template: `
    <div class="checkout-container">
      <mat-card class="checkout-card">
        <mat-card-header>
          <mat-card-title>Complete Your Order</mat-card-title>
        </mat-card-header>
        
        <mat-card-content>
          <form [formGroup]="checkoutForm" (ngSubmit)="onSubmit()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Full Name</mat-label>
              <input matInput formControlName="name" placeholder="John Doe">
              <mat-error *ngIf="checkoutForm.get('name')?.invalid">Name is required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Email Address</mat-label>
              <input matInput formControlName="email" placeholder="email@example.com">
              <mat-error *ngIf="checkoutForm.get('email')?.invalid">Enter a valid email</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Delivery Address</mat-label>
              <textarea matInput formControlName="address" rows="3" placeholder="Enter your full address"></textarea>
              <mat-error *ngIf="checkoutForm.get('address')?.invalid">Address (min 10 characters)</mat-error>
            </mat-form-field>

            <div class="summary">
              <p>Items in Cart: <strong>{{ cart.itemCount() }}</strong></p>
              <h3>Total Amount: {{ cart.totalAmount() | currency:'INR' }}</h3>
            </div>

            <button mat-raised-button color="warn" type="submit" [disabled]="checkoutForm.invalid" class="submit-btn">
              PLACE ORDER
            </button>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .checkout-container { max-width: 600px; margin: 40px auto; padding: 20px; }
    .checkout-card { padding: 20px; border-radius: 12px; }
    .full-width { width: 100%; margin-bottom: 10px; }
    form { display: flex; flex-direction: column; }
    .summary { margin: 20px 0; padding: 15px; background: #fff5f5; border-radius: 8px; text-align: right; }
    .submit-btn { width: 100%; padding: 10px; font-weight: bold; }
    mat-card-title { margin-bottom: 20px !important; font-size: 24px; color: #d32f2f; }
  `]
})
export class CheckoutComponent {
  private fb = inject(FormBuilder);
  public cart = inject(CartService);
  private snack = inject(MatSnackBar);

  checkoutForm = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    address: ['', [Validators.required, Validators.minLength(10)]]
  });

  onSubmit() {
    if (this.checkoutForm.valid) {
      this.snack.open('Order Placed Successfully!', 'Close', { duration: 5000 });
      this.cart.clearCart();
    }
  }
}