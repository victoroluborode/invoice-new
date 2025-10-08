Perfect! Here's a clean README.md that focuses on your invoice generator:

```markdown
# Invoice Generator

Angular application for generating professional PDF invoices with multiple template styles.

## Setup

```bash
npm install
ng serve
```

Navigate to `http://localhost:4200/`

---

## Invoice PDF Generator - Documentation

### Overview

This system generates professional PDF invoices with three template styles: **Modern**, **Classic**, and **Minimal**.

---

### Template Styles

#### Modern (Default)
- Blue header with white text
- Color-coded status badge
- Clean, professional look

#### Classic
- Double-bordered header
- Traditional grid layout
- Formal appearance

#### Minimal
- Simple, clean design
- Light styling
- Maximum whitespace

---

### How to Use

#### Step 1: Inject the Services

```typescript
import { Component, OnInit } from '@angular/core';
import { InvoiceService } from './services/invoice.service';
import { PdfGeneratorService } from './services/pdf-generator.service';
import { Invoice, TemplateStyle } from './models/invoice.model';

export class YourComponent implements OnInit {
  invoice: Invoice | null = null;
  selectedTemplate: TemplateStyle = 'modern';

  constructor(
    private invoiceService: InvoiceService,
    private pdfGenerator: PdfGeneratorService
  ) {}
}
```

#### Step 2: Load Invoice from API

```typescript
ngOnInit(): void {
  this.loadInvoice();
}

loadInvoice(): void {
  this.invoiceService.getInvoice('INV-001').subscribe({
    next: (data) => {
      this.invoice = data;
    },
    error: (err) => {
      console.error('Error loading invoice', err);
    }
  });
}
```

#### Step 3: Download PDF

```typescript
downloadPDF(): void {
  if (!this.invoice) return;
  
  // Choose template: 'modern', 'classic', or 'minimal'
  this.pdfGenerator.downloadPDF(this.invoice, this.selectedTemplate);
}
```

#### Step 4: Add to Template

```html
<!-- Template Selection -->
<select [(ngModel)]="selectedTemplate">
  <option value="modern">Modern</option>
  <option value="classic">Classic</option>
  <option value="minimal">Minimal</option>
</select>

<!-- Download Button -->
<button (click)="downloadPDF()">Download PDF</button>
```

---

### Complete Example

```typescript
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvoiceService } from './services/invoice.service';
import { PdfGeneratorService } from './services/pdf-generator.service';
import { Invoice, TemplateStyle } from './models/invoice.model';

@Component({
  selector: 'app-invoice',
  standalone: true,
  imports: [FormsModule],
  template: `
    @if (invoice) {
      <div>
        <h1>Invoice #{{ invoice.invoiceNo }}</h1>
        
        <select [(ngModel)]="selectedTemplate">
          <option value="modern">Modern</option>
          <option value="classic">Classic</option>
          <option value="minimal">Minimal</option>
        </select>
        
        <button (click)="downloadPDF()">Download PDF</button>
      </div>
    }
  `
})
export class InvoiceComponent implements OnInit {
  invoice: Invoice | null = null;
  selectedTemplate: TemplateStyle = 'modern';

  constructor(
    private invoiceService: InvoiceService,
    private pdfGenerator: PdfGeneratorService
  ) {}

  ngOnInit(): void {
    this.loadInvoice();
  }

  loadInvoice(): void {
    this.invoiceService.getInvoice('INV-001').subscribe({
      next: (data) => {
        this.invoice = data;
      },
      error: (err) => {
        console.error('Error loading invoice', err);
      }
    });
  }

  downloadPDF(): void {
    if (!this.invoice) return;
    this.pdfGenerator.downloadPDF(this.invoice, this.selectedTemplate);
  }
}
```

---

### Invoice Data Structure

The API should return invoice data in this format:

```typescript
{
  invoiceNo: "INV-2025-001",
  customer: "Client Name",
  dateIssued: "2025-10-08",
  dueDate: "2025-11-08",
  status: "Awaiting Payment",
  paymentAccount: "Bank: Zenith Bank, Account No: 1234567890",
  items: [
    {
      name: "Service Name",
      quantity: 5,
      price: 50000,
      total: 250000
    }
  ],
  discount: 5000,
  tax: 18375,
  shippingFee: 0,
  totalAmount: 263375
}
```

---

### That's It!

Just follow these 4 steps:
1. Inject services
2. Load invoice from API
3. Call `downloadPDF()` method
4. Add button to template

The PDF will automatically download with your chosen template style.

---

## Build

```bash
ng build
```
```

Just copy and paste this into your `README.md` file!
