import { CSSProperties } from 'react';
import { z, TypeOf } from 'zod';

export interface ProductLine {
    act: string;
    details: {
        teinte: string;
        materiaux: string;
    };
    tooth_id: number | string;
    price: number;
    // description: string
    // quantity: string
    // rate: string
}
export interface CaseLine {
    id: number;
    clinic: { name: string; id: number };
    praticien: string;
    created_at: string;
    price: number;
}
export const TProductLine = z.object({
    act: z.string(),
    details: z.object({ teinte: z.string(), materiaux: z.string() }),
    tooth_id: z.union([z.number(), z.string()]),
    price: z.number()
});
export const TCaseLine = z.object({
    id: z.number(),
    clinic: z.object({ name: z.string(), id: z.number() }),
    praticien: z.string(),
    created_at: z.string(),
    payment_price: z.number()
});
export const TInvoice = z.object({
    logo: z.string(),
    logoWidth: z.number(),
    qr: z.string(),
    qrWidth: z.number(),
    title: z.string(),
    companyName: z.string(),
    name: z.string(),
    companyAddress: z.string(),
    companyAddress2: z.string(),
    companyCountry: z.string(),
    billTo: z.string(),
    clientName: z.string(),
    clientAddress: z.string(),
    clientAddress2: z.string(),
    clientCountry: z.string(),
    invoiceTitleLabel: z.string(),
    invoiceTitle: z.string(),
    invoiceDateLabel: z.string(),
    invoiceDate: z.string(),
    invoiceDueDateLabel: z.string(),
    invoiceDueDate: z.string(),
    productLineDescription: z.string(),
    productLineQuantity: z.string(),
    productLineQuantityRate: z.string(),
    productLineQuantityAmount: z.string(),
    productLines: z.array(TProductLine),
    subTotalLabel: z.string(),
    taxLabel: z.string(),
    totalLabel: z.string(),
    currency: z.string(),
    notesLabel: z.string(),
    notes: z.string(),
    termLabel: z.string(),
    term: z.string()
});
export const TCasesInvoice = z.object({
    logo: z.string(),
    logoWidth: z.number(),
    title: z.string(),
    companyName: z.string(),
    name: z.string(),
    companyAddress: z.string(),
    companyAddress2: z.string(),
    companyCountry: z.string(),
    billTo: z.string(),
    clientName: z.string(),
    clientAddress: z.string(),
    clientAddress2: z.string(),
    clientCountry: z.string(),
    invoiceTitleLabel: z.string(),
    invoiceTitle: z.string(),
    invoiceDateLabel: z.string(),
    invoiceDate: z.string(),
    invoiceDueDateLabel: z.string(),
    invoiceDueDate: z.string(),
    productLineDescription: z.string(),
    productLineQuantity: z.string(),
    productLineQuantityRate: z.string(),
    productLineQuantityAmount: z.string(),
    productLines: z.array(TCaseLine),
    subTotalLabel: z.string(),
    taxLabel: z.string(),
    totalLabel: z.string(),
    currency: z.string(),
    notesLabel: z.string(),
    notes: z.string(),
    termLabel: z.string(),
    term: z.string()
});

export type CasesInvoice = TypeOf<typeof TCasesInvoice>;
export type Invoice = TypeOf<typeof TInvoice>;

export interface CSSClasses {
    [key: string]: CSSProperties;
}
