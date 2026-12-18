import { computeTuitionPrice, PriceOptions } from '../billing/price';

export interface RefundServiceInput {
    studentId: string;
    monthlyBaseCents: number;
    options: PriceOptions;
}

export class RefundService {
    price(input: RefundServiceInput): number {
        return computeTuitionPrice(input.monthlyBaseCents, input.options);
    }
}
