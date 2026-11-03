import { computeTuitionPrice, PriceOptions } from '../billing/price';

export interface SiblingDiscountServiceInput {
    studentId: string;
    monthlyBaseCents: number;
    options: PriceOptions;
}

export class SiblingDiscountService {
    price(input: SiblingDiscountServiceInput): number {
        return computeTuitionPrice(input.monthlyBaseCents, {
            ...input.options,
            rounding: input.options.rounding ?? 'cent',
        });
