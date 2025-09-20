import { Injectable } from '@angular/core';
import { IProduct } from '../models/iproduct';

@Injectable({
  providedIn: 'root',
})
export class CartService {
    private cart: IProduct[] = [];
    product: any;

    getCart(): IProduct[] {
        return this.cart;
    }

    handleAddToCart(prd: IProduct) {
        const existingProduct = this.cart.find((p) => p.ID === prd.ID);
        prd.Quantity -= 2;
        if (existingProduct) {
            existingProduct.Quantity++;
        } else {
            this.cart.push({ ...prd, Quantity: 1 });
        }
    }

    getTotalPrice(): number {
        let total = 0;
        for (const item of this.cart) {
            total += item.Quantity * item.Price;
        }
        return total;
    }
}
