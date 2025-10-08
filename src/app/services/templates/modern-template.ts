import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Invoice } from '../../models/invoice.model';
import { PdfGeneratorService } from '../pdf-generator.service';

export class ModernTemplate {
  constructor(private service: PdfGeneratorService) {}

  public generate(doc: jsPDF, invoice: Invoice): number {
    const formatCurrency = (amount: number) => this.service.formatCurrency(amount);
    const checkAndAddPage = (d: jsPDF, y: number, s: number) =>
      this.service.checkAndAddPage(d, y, s);

    const FONT_FAMILY = 'PlusJakartaSans-Medium';

    const primaryBlue: [number, number, number] = [37, 99, 235];
    const lightGray: [number, number, number] = [248, 250, 252];
    const warningYellow: [number, number, number] = [254, 243, 199];
    const warningText: [number, number, number] = [161, 98, 7];

    doc.setFont(FONT_FAMILY, 'normal');

    doc.setFillColor(...primaryBlue);
    doc.rect(0, 0, 210, 40, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(36);
    doc.text('INVOICE', 15, 25);

    doc.setFontSize(9);
    const rightX = 185;
    doc.text(`Invoice No: ${invoice.invoiceNo}`, rightX, 16, { align: 'right' });
    doc.text(`Date Issued: ${invoice.dateIssued}`, rightX, 22, { align: 'right' });
    doc.text(`Due Date: ${invoice.dueDate}`, rightX, 28, { align: 'right' });

    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Bill To: ${invoice.customer}`, 15, 52);

    const statusText = invoice.status?.toUpperCase() || '';
    doc.setFontSize(9);
    doc.setFillColor(...warningYellow);
    doc.roundedRect(145, 46, 42, 9, 2, 2, 'F');
    doc.setTextColor(...warningText);
    doc.text(statusText, 166, 52, { align: 'center' });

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
        fillColor: primaryBlue,
        textColor: [255, 255, 255],
        fontSize: 10,
        fontStyle: 'normal',
        halign: 'left',
        cellPadding: { top: 7, right: 8, bottom: 7, left: 8 },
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
        cellPadding: { top: 8, right: 8, bottom: 8, left: 8 },
        textColor: [0, 0, 0],
      },
      alternateRowStyles: { fillColor: lightGray },
      styles: {
        font: FONT_FAMILY,
        lineColor: [220, 220, 220],
        lineWidth: 0.1,
      },
    });

    let finalY = (doc as any).lastAutoTable.finalY + 14;
    finalY = checkAndAddPage(doc, finalY, 65);

    const summaryStartX = 115;
    const labelX = summaryStartX + 5;
    const valueX = 185;

    doc.setFillColor(...lightGray);
    doc.roundedRect(summaryStartX, finalY - 3, 75, 50, 2, 2, 'F');

    doc.setFontSize(10);
    doc.setTextColor(0);

    let yOffset = 10;
    doc.text('Subtotal:', labelX, finalY + yOffset);
    doc.text(formatCurrency(subtotal), valueX, finalY + yOffset, { align: 'right' });
    yOffset += 7;

    if ((invoice.discount ?? 0) > 0) {
      doc.setTextColor(220, 38, 38);
      doc.text('Discount:', labelX, finalY + yOffset);
      doc.text(`- ${formatCurrency(invoice.discount)}`, valueX, finalY + yOffset, {
        align: 'right',
      });
      doc.setTextColor(0);
      yOffset += 7;
    }

    doc.text('Tax:', labelX, finalY + yOffset);
    doc.text(formatCurrency(invoice.tax ?? 0), valueX, finalY + yOffset, { align: 'right' });
    yOffset += 7;

    if ((invoice.shippingFee ?? 0) > 0) {
      doc.text('Shipping:', labelX, finalY + yOffset);
      doc.text(formatCurrency(invoice.shippingFee), valueX, finalY + yOffset, {
        align: 'right',
      });
      yOffset += 7;
    }

    const totalAmount =
      subtotal - (invoice.discount ?? 0) + (invoice.tax ?? 0) + (invoice.shippingFee ?? 0);

    doc.setFillColor(...primaryBlue);
    doc.roundedRect(summaryStartX, finalY + yOffset, 75, 13, 2, 2, 'F');
    doc.setFontSize(12);
    doc.setTextColor(255);
    doc.text('TOTAL (NGN):', labelX + 2, finalY + yOffset + 8);
    doc.text(formatCurrency(totalAmount), valueX, finalY + yOffset + 8, { align: 'right' });

    finalY += yOffset + 22;

    doc.setFontSize(9);
    doc.setTextColor(100);
    doc.text('PAYMENT INFORMATION', 20, finalY);

    doc.setFontSize(10);
    doc.setTextColor(0);
    doc.text(invoice.paymentAccount || '', 20, finalY + 7);

    doc.setFontSize(9);
    doc.setTextColor(100);
    doc.text('Thank you for your business!', 20, finalY + 14);

    return finalY + 24;
  }
}
