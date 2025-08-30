import { Component } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-customer',
  standalone: false,
  templateUrl: './customer.component.html',
  styleUrl: './customer.component.css'
})
export class CustomerComponent {

  customerForm: FormGroup;

  constructor(private customerService: CustomerService, private fb: FormBuilder) {
    this.customerForm = this.fb.group({
      name: [''],
      email: ['']
    });
  }

  createCustomer() {
    this.customerService.createCustomer(this.customerForm.value).subscribe(res => {
      alert(`Customer ${res.name} created!`);
      this.customerForm.reset();
    });
  }

}
