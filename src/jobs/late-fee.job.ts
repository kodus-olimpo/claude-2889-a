import { computeTuitionPrice, PriceOptions } from '../billing/price';

export interface LateFeeJobInput {
    studentId: string;
    monthlyBaseCents: number;
    options: PriceOptions;
}

export class LateFeeJob {
    price(input: LateFeeJobInput): number {
        return computeTuitionPrice(input.monthlyBaseCents, input.options);
    }
}
