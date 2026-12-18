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

    /** Refund owed after a withdrawal: what was paid minus the price of the days attended. */
    refundOnWithdrawal(input: RefundServiceInput, paidCents: number, attendedFraction: number): number {
        const used = Math.round(this.price(input) * Math.min(Math.max(attendedFraction, 0), 1));
        return Math.max(paidCents - used, 0);
    }
}
