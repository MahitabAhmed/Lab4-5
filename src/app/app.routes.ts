import { Routes } from '@angular/router';
import { Home } from './Components/home/home';
import { Products } from './Components/products/products';
import { Cart } from './Components/cart/cart';
import { ABout } from './Components/about/about';
import { ContactUS } from './Components/contact-us/contact-us';
import { ProductDetails } from './Components/product-details/product-details';
import { Clock } from './Components/clock/clock';
import { Login } from './Components/login/login';
import { Registration } from './Components/registration/registration';
import { ProductList } from './Components/product-list/product-list';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'about', component: ABout },
  { path: 'contact', component: ContactUS },
  { path: 'products', component: Products },
  { path: 'products/:id', component: ProductDetails },
  { path: 'productList', component: ProductList },
  { path: 'cart', component: Cart },
  { path: 'clock', component: Clock },
  { path: 'login', component: Login },
  { path: 'registration', component: Registration },
  { path: '**', redirectTo: 'NotFound' },
];
