import { computeTuitionPrice, PriceOptions } from '../billing/price';

export interface EnrollmentServiceInput {
    studentId: string;
    monthlyBaseCents: number;
    options: PriceOptions;
}

export class EnrollmentService {
    price(input: EnrollmentServiceInput): number {
        return computeTuitionPrice(input.monthlyBaseCents, {
            ...input.options,
            rounding: input.options.rounding ?? 'cent',
        });
    }

    /**
     * newStudent: prices a monthly charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
