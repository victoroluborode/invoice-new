import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Invoice } from '../../models/invoice.model';
import { PdfGeneratorService } from '../pdf-generator.service';

export class MinimalTemplate {
  constructor(private service: PdfGeneratorService) {}

  public generate(doc: jsPDF, invoice: Invoice): number {
    const formatCurrency = (amount: number) => this.service.formatCurrency(amount);
    const checkAndAddPage = (d: jsPDF, y: number, s: number) =>
      this.service.checkAndAddPage(d, y, s);

    const FONT_FAMILY = 'PlusJakartaSans-Medium';

    doc.setFont(FONT_FAMILY, 'normal');

    doc.setFontSize(32);
    doc.setTextColor(0);
    doc.text('Invoice', 20, 28);

    doc.setFontSize(9);
    doc.setTextColor(0);
    doc.text(`Invoice Number: ${invoice.invoiceNo}`, 20, 36);

    const rightX = 185;
    doc.setFontSize(9);
    doc.text(`Invoice Date: ${invoice.dateIssued}`, rightX, 24, { align: 'right' });
    doc.text(`Due Date: ${invoice.dueDate}`, rightX, 30, { align: 'right' });

    doc.setFontSize(9);
    doc.text(`Status: ${invoice.status}`, rightX, 36, { align: 'right' });

    doc.setDrawColor(200, 200, 200);
    doc.setLineWidth(0.5);
    doc.line(20, 44, 190, 44);

    doc.setFontSize(10);
    doc.setTextColor(0);
    doc.text(`Bill To: ${invoice.customer}`, 20, 54);

    const subtotal = invoice.items.reduce((s, it) => s + it.total, 0);

    autoTable(doc, {
      startY: 72,
      margin: { left: 10, right: 10, bottom: 25 },
      head: [['Description', 'Qty', 'Unit Price (NGN)', 'Amount (NGN)']],
      body: invoice.items.map((item) => [
        item.name,
        String(item.quantity),
        formatCurrency(item.price),
        formatCurrency(item.total),
      ]),
      theme: 'plain',
      headStyles: {
        font: FONT_FAMILY,
        fillColor: [255, 255, 255],
        textColor: [120, 120, 120],
        fontSize: 10,
        fontStyle: 'normal',
        halign: 'center',
        cellPadding: { top: 8, right: 6, bottom: 8, left: 6 },
      },
      columnStyles: {
        0: { cellWidth: 70, halign: 'left' },
        1: { cellWidth: 25, halign: 'center' },
        2: { cellWidth: 45, halign: 'center' },
        3: { cellWidth: 50, halign: 'center' },
      },
      bodyStyles: {
        font: FONT_FAMILY,
        fontStyle: 'normal',
        fontSize: 10,
        cellPadding: { top: 7, right: 6, bottom: 7, left: 10 },
        textColor: [0, 0, 0],
      },
      styles: {
        font: FONT_FAMILY,
        lineColor: [240, 240, 240],
        lineWidth: 0.3,
      },
    });

    let finalY = (doc as any).lastAutoTable.finalY + 12;
    finalY = checkAndAddPage(doc, finalY, 60);

    const summaryLabelX = 125;
    const summaryValueX = 185;

    doc.setFontSize(10);
    doc.setTextColor(120);
    doc.text('Subtotal', summaryLabelX, finalY);
    doc.setTextColor(0);
    doc.text(formatCurrency(subtotal), summaryValueX, finalY, { align: 'right' });

    finalY += 8;
    if ((invoice.discount ?? 0) > 0) {
      doc.setTextColor(120);
      doc.text('Discount', summaryLabelX, finalY);
      doc.setTextColor(220, 38, 38);
      doc.text(`-${formatCurrency(invoice.discount)}`, summaryValueX, finalY, {
        align: 'right',
      });
      doc.setTextColor(0);
      finalY += 8;
    }

    doc.setTextColor(120);
    doc.text('Tax', summaryLabelX, finalY);
    doc.setTextColor(0);
    doc.text(formatCurrency(invoice.tax ?? 0), summaryValueX, finalY, { align: 'right' });

    finalY += 8;
    if ((invoice.shippingFee ?? 0) > 0) {
      doc.setTextColor(120);
      doc.text('Shipping', summaryLabelX, finalY);
      doc.setTextColor(0);
      doc.text(formatCurrency(invoice.shippingFee), summaryValueX, finalY, { align: 'right' });
      finalY += 8;
    }

    const totalAmount =
      subtotal - (invoice.discount ?? 0) + (invoice.tax ?? 0) + (invoice.shippingFee ?? 0);

    doc.setDrawColor(0);
    doc.setLineWidth(0.3);
    doc.line(summaryLabelX + 2, finalY + 2, summaryValueX + 2, finalY + 2);
    finalY += 10;
    doc.setFontSize(13);
    doc.text('Total (NGN)', summaryLabelX, finalY);
    doc.text(formatCurrency(totalAmount), summaryValueX + 2, finalY, { align: 'right' });

    finalY += 16;
    finalY = checkAndAddPage(doc, finalY, 30);

    doc.setFontSize(10.5);
    doc.text('Bank Details:', 20, finalY);

    doc.setFontSize(9.5);
    doc.text(invoice.paymentAccount || '', 20, finalY + 6);

    finalY += 12;

    doc.setFontSize(9);
    doc.setTextColor(120);
    doc.text('Thank you for your business!', 20, finalY);

    return finalY + 12;
  }
}
