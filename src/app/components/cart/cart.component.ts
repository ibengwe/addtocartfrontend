import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CartItem, CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {

  customerId!: number;
  cartItems: CartItem[] = [];

  constructor(private route: ActivatedRoute, private cartService: CartService) {}

  ngOnInit(): void {
    this.customerId = +this.route.snapshot.paramMap.get('customerId')!;
    this.loadCart();
  }

  loadCart() {
    this.cartService.getCart(this.customerId).subscribe(res => this.cartItems = res);
  }

  removeItem(itemId: number) {
    this.cartService.removeItem(itemId).subscribe(() => this.loadCart());
  }

  updateQty(item: CartItem, qty: number) {
    if (qty <= 0) return;
    this.cartService.updateQuantity(item.id!, qty).subscribe(() => this.loadCart());
  }

}
