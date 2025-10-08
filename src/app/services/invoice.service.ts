import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Invoice } from '../models/invoice.model';

@Injectable({
  providedIn: 'root',
})
export class InvoiceService {
  private apiUrl = '/api/invoices';

  constructor(private http: HttpClient) {}


  getInvoice(invoiceId: string): Observable<Invoice> {
    // return this.http.get<Invoice>(`${this.apiUrl}/${invoiceId}`);

    
    console.warn(`[InvoiceService] Using Mock Data for Invoice ID: ${invoiceId}`);
    return of(this.getMockInvoice());
  }

   getMockInvoice(): Invoice {
    return {
      invoiceNo: 'INV-DEMO-001',
      customer: '390 Technologies',
      dateIssued: '2025-10-06',
      dueDate: '2025-11-06',
      status: 'Awaiting Payment',
      paymentAccount: 'Bank: Zenith Bank, Account No: 1234567890',
      items: [
        { name: 'Subscription Fee (Q4 2025)', quantity: 8, price: 150000, total: 1200000 },
        { name: 'On-site Support (2 hours)', quantity: 2, price: 2500000, total: 5000000 },
        { name: 'Custom Feature Development', quantity: 10, price: 1000000, total: 10000000 },
        { name: 'Subscription Fee (Q4 2025)', quantity: 8, price: 150000, total: 1200000 },
        { name: 'On-site Support (2 hours)', quantity: 2, price: 2500000, total: 5000000 },
        { name: 'Custom Feature Development', quantity: 10, price: 1000000, total: 10000000 },
        { name: 'Subscription Fee (Q4 2025)', quantity: 8, price: 150000, total: 1200000 },
        { name: 'On-site Support (2 hours)', quantity: 2, price: 2500000, total: 5000000 },
        { name: 'Custom Feature Development', quantity: 10, price: 1000000, total: 10000000 },
        { name: 'Subscription Fee (Q4 2025)', quantity: 8, price: 150000, total: 1200000 },
        { name: 'On-site Support (2 hours)', quantity: 2, price: 2500000, total: 5000000 },
        { name: 'Custom Feature Development', quantity: 10, price: 1000000, total: 10000000 },
        { name: 'Subscription Fee (Q4 2025)', quantity: 8, price: 150000, total: 1200000 },
        { name: 'On-site Support (2 hours)', quantity: 2, price: 2500000, total: 5000000 },
        { name: 'Custom Feature Development', quantity: 10, price: 1000000, total: 10000000 },
        { name: 'Subscription Fee (Q4 2025)', quantity: 8, price: 150000, total: 1200000 },
        { name: 'On-site Support (2 hours)', quantity: 2, price: 2500000, total: 5000000 },
        { name: 'Custom Feature Development', quantity: 10, price: 1000000, total: 10000000 },
      ],
      discount: 5000,
      tax: 7500,
      shippingFee: 0,
      totalAmount: 16250000,
    };
  }
}
