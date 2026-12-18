import { computeTuitionPrice, PriceOptions } from '../billing/price';

export interface RevenueReportServiceInput {
    studentId: string;
    monthlyBaseCents: number;
    options: PriceOptions;
}

export class RevenueReportService {
    price(input: RevenueReportServiceInput): number {
        return computeTuitionPrice(input.monthlyBaseCents, input.options);
    }

    /** Expected revenue of a term for a list of students. */
    termTotal(inputs: RevenueReportServiceInput[]): number {
        return inputs.reduce((sum, input) => sum + this.price(input), 0);
    }
}
