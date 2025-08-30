import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
export interface Customer {
  id?: number;
  name: string;
  email: string;
}
@Injectable({
  providedIn: 'root'
})
export class CustomerService {

 private apiUrl = 'http://localhost:8080/api/customers';

  constructor(private http: HttpClient) { }

  createCustomer(customer: Customer): Observable<Customer> {
    return this.http.post<Customer>(this.apiUrl, customer);
  }

  getCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(this.apiUrl);
  }}
