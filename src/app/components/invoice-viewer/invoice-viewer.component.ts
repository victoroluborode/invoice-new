import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvoiceService } from '../../services/invoice.service';
import { PdfGeneratorService } from '../../services/pdf-generator.service';
import { Invoice, TemplateStyle } from '../../models/invoice.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-invoice-viewer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './invoice-viewer.component.html',
  styleUrls: ['./invoice-viewer.component.css'],
})
export class InvoiceViewerComponent implements OnInit {
  invoice: Invoice | null = null;
  selectedTemplate: TemplateStyle = 'modern';
  loading = false;

  templates = [
    { value: 'modern', label: 'Modern' },
    { value: 'classic', label: 'Classic' },
    { value: 'minimal', label: 'Minimal' },
  ];

  constructor(private invoiceService: InvoiceService, private pdfGenerator: PdfGeneratorService) {}

  ngOnInit(): void {
    this.loadInvoice();
  }

  loadInvoice(): void {
    this.loading = true;
    const invoiceId = 'INV-DEMO-001';
    this.invoiceService.getInvoice(invoiceId).subscribe({
      next: (data) => {
        this.invoice = data;
        this.loading = false;
      },
      error: () => {
        console.error('[InvoiceViewer] Error loading invoice, using mock data.');
        this.invoice = this.invoiceService.getMockInvoice();
        this.loading = false;
      },
    });
  }

  downloadPDF(): void {
    if (!this.invoice) return;
    this.pdfGenerator.downloadPDF(this.invoice, this.selectedTemplate);
  }
}
