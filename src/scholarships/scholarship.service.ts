import { computeTuitionPrice, PriceOptions } from '../billing/price';

export interface ScholarshipServiceInput {
    studentId: string;
    monthlyBaseCents: number;
    options: PriceOptions;
}

export class ScholarshipService {
    price(input: ScholarshipServiceInput): number {
        return computeTuitionPrice(input.monthlyBaseCents, input.options);
    }
}
