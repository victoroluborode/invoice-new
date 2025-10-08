import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Invoice } from '../../models/invoice.model';
import { PdfGeneratorService } from '../pdf-generator.service';

export class ClassicTemplate {
  constructor(private service: PdfGeneratorService) {}

  public generate(doc: jsPDF, invoice: Invoice): number {
    const formatCurrency = (amount: number) => this.service.formatCurrency(amount);
    const checkAndAddPage = (d: jsPDF, y: number, s: number) =>
      this.service.checkAndAddPage(d, y, s);

    const darkGray: [number, number, number] = [51, 51, 51];

    const FONT_FAMILY = 'PlusJakartaSans-Medium';

    doc.setFont(FONT_FAMILY, 'normal');

    doc.setLineWidth(0.8);
    doc.rect(15, 15, 180, 32);
    doc.setLineWidth(0.3);
    doc.rect(16.5, 16.5, 177, 29);

    doc.setFontSize(28);
    doc.setTextColor(0);
    doc.text('INVOICE', 105, 33, { align: 'center' });

    doc.setFontSize(10);

    const leftLabelX = 20;
    let yPos = 56;
    const rightX = 125;

    doc.text('Invoice Number:', leftLabelX, yPos);
    doc.text(invoice.invoiceNo, leftLabelX + 38, yPos);

    yPos += 6;
    doc.text('Invoice Date:', leftLabelX, yPos);
    doc.text(invoice.dateIssued, leftLabelX + 38, yPos);

    yPos += 6;
    doc.text('Due Date:', leftLabelX, yPos);
    doc.text(invoice.dueDate, leftLabelX + 38, yPos);

    let ry = 56;
    doc.text('BILL TO:', rightX, ry);
    doc.text(invoice.customer, rightX + 20, ry);

    ry += 6;
    doc.text('Status:', rightX, ry);
    doc.text(invoice.status, rightX + 20, ry);

    const subtotal = invoice.items.reduce((s, it) => s + it.total, 0);

    autoTable(doc, {
      startY: 80,
      margin: { left: 10, right: 10, bottom: 25 },
      head: [['Description', 'Qty', 'Unit Price (NGN)', 'Amount (NGN)']],
      body: invoice.items.map((item) => [
        item.name,
        String(item.quantity),
        formatCurrency(item.price),
        formatCurrency(item.total),
      ]),
      theme: 'grid',
      headStyles: {
        font: FONT_FAMILY,
        fillColor: darkGray,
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
        cellPadding: 6,
        textColor: [0, 0, 0],
      },
      styles: {
        font: FONT_FAMILY,
        lineColor: [0, 0, 0],
        lineWidth: 0.5,
      },
    });

    let finalY = (doc as any).lastAutoTable.finalY + 10;
    finalY = checkAndAddPage(doc, finalY, 70);

    const summaryLabelX = 118;
    const summaryValueX = 185;

    doc.setFontSize(10);
    doc.text('Subtotal', summaryLabelX, finalY);
    doc.text(formatCurrency(subtotal), summaryValueX, finalY, { align: 'right' });

    finalY += 6;
    if ((invoice.discount ?? 0) > 0) {
      doc.text('Discount', summaryLabelX, finalY);
      doc.setTextColor(220, 38, 38);
      doc.text(`- ${formatCurrency(invoice.discount)}`, summaryValueX, finalY, {
        align: 'right',
      });
      doc.setTextColor(0, 0, 0);
      finalY += 6;
    }

    doc.text('Tax', summaryLabelX, finalY);
    doc.text(formatCurrency(invoice.tax ?? 0), summaryValueX, finalY, { align: 'right' });
    finalY += 6;

    if ((invoice.shippingFee ?? 0) > 0) {
      doc.text('Shipping', summaryLabelX, finalY);
      doc.text(formatCurrency(invoice.shippingFee), summaryValueX, finalY, { align: 'right' });
      finalY += 6;
    }

    doc.setLineWidth(0.5);
    doc.line(summaryLabelX, finalY, summaryValueX, finalY);
    finalY += 6;

    const totalAmount =
      subtotal - (invoice.discount ?? 0) + (invoice.tax ?? 0) + (invoice.shippingFee ?? 0);

    doc.setFontSize(13);
    doc.text('Total (NGN)', summaryLabelX, finalY);
    doc.text(formatCurrency(totalAmount), summaryValueX, finalY, { align: 'right' });

    finalY += 12;
    finalY = checkAndAddPage(doc, finalY, 40);

    doc.setLineWidth(0.5);
    doc.rect(15, finalY, 180, 26);

    doc.setFontSize(10);
    doc.text('Payment Information:', 20, finalY + 8);

    doc.setFontSize(9.5);
    doc.text(invoice.paymentAccount || '', 20, finalY + 15);

    finalY += 34;
    doc.setFontSize(9);
    doc.setTextColor(100);
    doc.text('Thank you for your business!', 20, finalY);

    return finalY + 12;
  }
}
