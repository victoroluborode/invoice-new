export interface Invoice {
  invoiceNo: string;
  customer: string;
  dateIssued: string;
  dueDate: string;
  status: string;
  paymentAccount: string;
  items: InvoiceItem[];
  discount: number;
  tax: number;
  shippingFee: number;
  totalAmount: number;
  description?: string;
  companyName?: string;
  companyAddress?: string;
}

export interface InvoiceItem {
  name: string;
  quantity: number;
  price: number;
  total: number;
}

export type TemplateStyle = 'modern' | 'classic' | 'minimal';