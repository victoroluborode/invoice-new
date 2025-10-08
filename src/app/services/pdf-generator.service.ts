import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import { Invoice, TemplateStyle } from '../models/invoice.model';
import { ClassicTemplate } from './templates/classic-template';
import { MinimalTemplate } from './templates/minimal-template';
import { ModernTemplate } from './templates/modern-template';

// @ts-ignore
require('../../assets/fonts/PlusJakartaSans-Medium-normal.js');

type TemplateClass = {
  generate(doc: jsPDF, invoice: Invoice): number;
};

@Injectable({
  providedIn: 'root',
})
export class PdfGeneratorService {
  private templates: Record<TemplateStyle, TemplateClass>;

  constructor() {
    this.templates = {
      classic: new ClassicTemplate(this),
      minimal: new MinimalTemplate(this),
      modern: new ModernTemplate(this),
    };
  }

  public formatCurrency(amount: number): string {
    const num = Number(amount) || 0;
    const formatted = num.toLocaleString('en-NG', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return formatted;
  }

  public checkAndAddPage(doc: jsPDF, currentY: number, requiredSpace: number): number {
    const pageHeight = doc.internal.pageSize.getHeight();
    const bottomMargin = 25;
    if (currentY + requiredSpace > pageHeight - bottomMargin) {
      doc.addPage();
      return 20;
    }
    return currentY;
  }

  private addPageNumbers(doc: jsPDF) {
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setFont('PlusJakartaSans-Medium', 'normal');
      doc.setTextColor(120);
      const w = doc.internal.pageSize.getWidth();
      const h = doc.internal.pageSize.getHeight();
      doc.text(`Page ${i} of ${pageCount}`, w / 2, h - 10, { align: 'center' });
    }
  }

  downloadPDF(invoice: Invoice, style: TemplateStyle = 'modern') {
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const template = this.templates[style] || this.templates['modern'];

    template.generate(doc, invoice);

    this.addPageNumbers(doc);

    doc.save(`invoice-${invoice.invoiceNo}-${style}.pdf`);
  }
}
