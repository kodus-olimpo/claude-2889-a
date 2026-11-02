import { computeTuitionPrice, PriceOptions } from '../billing/price';

export interface InvoiceServiceInput {
    studentId: string;
    monthlyBaseCents: number;
    options: PriceOptions;
}

export class InvoiceService {
    price(input: InvoiceServiceInput): number {
        return computeTuitionPrice(input.monthlyBaseCents, {
            ...input.options,
            rounding: input.options.rounding ?? 'cent',
        });
