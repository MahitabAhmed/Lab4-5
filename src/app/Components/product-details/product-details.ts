import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { productsService } from '../../Services/productsService';
import { IProduct } from '../../models/iproduct';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-details',
  imports: [CurrencyPipe],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  private route = inject(ActivatedRoute);

  private router = inject(Router);

  private productsSvc = inject(productsService);

  product?: IProduct;

  goBackToProducts() {
    this.router.navigate(['/products']);
  }

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? +idParam : NaN;
    if (!id) {
      this.router.navigate(['/products']); // invalid id
      return;
    }
    this.product = this.productsSvc.getProductByID(id);
    if (!this.product) {
      // Optionally navigate to not-found route
      console.warn('Product not found');
    }
  }
}
