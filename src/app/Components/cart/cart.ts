import { Component, inject, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { IProduct } from '../../models/iproduct';
import { productsService } from '../../Services/productsService';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../../Services/cart-service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, RouterModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit, OnChanges {
  @Input() prd!: IProduct;
  cartItems: IProduct[] = [];

  private cartService = inject(CartService);


  calcTotalPrice(): number {
    return this.cartService.getTotalPrice();
  }

  ngOnInit() {
    this.cartItems = this.cartService.getCart();
  }
  ngOnChanges(_changes: SimpleChanges): void {}
}
    
