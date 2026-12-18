import { computeTuitionPrice, PriceOptions } from '../billing/price';

export interface PaymentPlanServiceInput {
    studentId: string;
    monthlyBaseCents: number;
    options: PriceOptions;
}

export class PaymentPlanService {
    price(input: PaymentPlanServiceInput): number {
        return computeTuitionPrice(input.monthlyBaseCents, input.options);
    }
}
