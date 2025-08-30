import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { Product, ProductService } from '../../services/product.service';
import { FormGroup, FormBuilder } from '@angular/forms';
import { Customer, CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent  implements OnInit{
  products: Product[] = [];
  customers: Customer[] = [];
  selectedCustomerId!: number;
  uploadForm: FormGroup;
  selectedFile: File | null = null;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private customerService: CustomerService,
    private fb: FormBuilder
  ) {
    this.uploadForm = this.fb.group({
      name: [''],
      description: [''],
      price: [''],
      image: [null]
    });
  }

  ngOnInit(): void {
    this.loadProducts();
    this.loadCustomers();
  }

  loadProducts() {
    this.productService.getProducts().subscribe(res => this.products = res);
  }

loadCustomers() {
  this.customerService.getCustomers().subscribe((res: Customer[]) => {
    this.customers = res;
    if (this.customers.length > 0) this.selectedCustomerId = this.customers[0].id!;
  });
}


  onFileChange(event: any) {
    this.selectedFile = event.target.files[0];
  }

  uploadProduct() {
    const formData = new FormData();
    formData.append('name', this.uploadForm.get('name')?.value);
    formData.append('description', this.uploadForm.get('description')?.value);
    formData.append('price', this.uploadForm.get('price')?.value);
    if (this.selectedFile) formData.append('image', this.selectedFile, this.selectedFile.name);

    this.productService.createProduct(formData).subscribe(res => {
      alert('Product uploaded!');
      this.uploadForm.reset();
      this.selectedFile = null;
      this.loadProducts();
    });
  }

  addToCart(product: Product) {
    if(!this.selectedCustomerId) {
      alert('Select a customer first!');
      return;
    }
    this.cartService.addToCart(this.selectedCustomerId, product.id!, 1).subscribe(res => {
      alert(`${product.name} added to cart for customer!`);
    });
  }
}
