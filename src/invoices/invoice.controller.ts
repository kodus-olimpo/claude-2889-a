import { computeTuitionPrice, PriceOptions } from '../billing/price';

export interface InvoiceControllerInput {
    studentId: string;
    monthlyBaseCents: number;
    options: PriceOptions;
}

export class InvoiceController {
    price(input: InvoiceControllerInput): number {
        return computeTuitionPrice(input.monthlyBaseCents, {
            ...input.options,
            rounding: input.options.rounding ?? 'cent',
        });
    }

    /**
     * previewMonthly: prices a monthly charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the invoiceRoute document shows it.
     */
    previewMonthly(input: InvoiceControllerInput, history: Array<{ paidCents: number; at: Date }> = []): {
        studentId: string;
        amountCents: number;
        paidCents: number;
        balanceCents: number;
        note: string;
    } {
        const options: PriceOptions = {
