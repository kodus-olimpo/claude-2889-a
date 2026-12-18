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
}
