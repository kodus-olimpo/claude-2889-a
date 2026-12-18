import { computeTuitionPrice, PriceOptions } from '../billing/price';

export interface InvoiceServiceInput {
    studentId: string;
    monthlyBaseCents: number;
    options: PriceOptions;
}

export class InvoiceService {
    price(input: InvoiceServiceInput): number {
        return computeTuitionPrice(input.monthlyBaseCents, {
            ...input.options,
            rounding: input.options.rounding ?? 'cent',
        });
    }

    /**
     * monthlyInvoice: prices a monthly charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the invoice document shows it.
     */
    monthlyInvoice(input: InvoiceServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
        studentId: string;
        amountCents: number;
        paidCents: number;
        balanceCents: number;
        note: string;
    } {
        const options: PriceOptions = {
            ...input.options,
            term: 'monthly',
            siblingCount: input.options.siblingCount ?? 0,
            scholarshipPct: input.options.scholarshipPct ?? 0,
            lateDays: input.options.lateDays ?? 0,
            rounding: 'whole',
        };
        const amountCents = computeTuitionPrice(input.monthlyBaseCents, options);
        const paidCents = history
            .filter((payment) => payment.paidCents > 0)
            .reduce((sum, payment) => sum + payment.paidCents, 0);
        const balanceCents = Math.max(amountCents - paidCents, 0);
        const note =
            balanceCents === 0
                ? 'monthlyInvoice settled'
                : `monthlyInvoice open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('InvoiceService.monthlyInvoice: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * semesterInvoice: prices a semester charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the invoice document shows it.
     */
    semesterInvoice(input: InvoiceServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
        studentId: string;
        amountCents: number;
        paidCents: number;
        balanceCents: number;
        note: string;
    } {
        const options: PriceOptions = {
            ...input.options,
            term: 'semester',
            siblingCount: input.options.siblingCount ?? 1,
            scholarshipPct: input.options.scholarshipPct ?? 7,
            lateDays: input.options.lateDays ?? 3,
            rounding: 'cent',
        };
        const amountCents = computeTuitionPrice(input.monthlyBaseCents, options);
        const paidCents = history
            .filter((payment) => payment.paidCents > 0)
            .reduce((sum, payment) => sum + payment.paidCents, 0);
        const balanceCents = Math.max(amountCents - paidCents, 0);
        const note =
            balanceCents === 0
                ? 'semesterInvoice settled'
                : `semesterInvoice open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('InvoiceService.semesterInvoice: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * annualInvoice: prices a annual charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the invoice document shows it.
     */
    annualInvoice(input: InvoiceServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
        studentId: string;
        amountCents: number;
        paidCents: number;
        balanceCents: number;
        note: string;
    } {
        const options: PriceOptions = {
            ...input.options,
            term: 'annual',
            siblingCount: input.options.siblingCount ?? 2,
            scholarshipPct: input.options.scholarshipPct ?? 14,
            lateDays: input.options.lateDays ?? 6,
            rounding: 'whole',
        };
        const amountCents = computeTuitionPrice(input.monthlyBaseCents, options);
        const paidCents = history
            .filter((payment) => payment.paidCents > 0)
            .reduce((sum, payment) => sum + payment.paidCents, 0);
        const balanceCents = Math.max(amountCents - paidCents, 0);
        const note =
            balanceCents === 0
                ? 'annualInvoice settled'
                : `annualInvoice open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('InvoiceService.annualInvoice: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * proformaInvoice: prices a monthly charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the invoice document shows it.
     */
    proformaInvoice(input: InvoiceServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
        studentId: string;
        amountCents: number;
        paidCents: number;
        balanceCents: number;
        note: string;
    } {
        const options: PriceOptions = {
            ...input.options,
            term: 'monthly',
            siblingCount: input.options.siblingCount ?? 3,
            scholarshipPct: input.options.scholarshipPct ?? 21,
            lateDays: input.options.lateDays ?? 9,
            rounding: 'cent',
        };
        const amountCents = computeTuitionPrice(input.monthlyBaseCents, options);
        const paidCents = history
            .filter((payment) => payment.paidCents > 0)
            .reduce((sum, payment) => sum + payment.paidCents, 0);
        const balanceCents = Math.max(amountCents - paidCents, 0);
        const note =
            balanceCents === 0
                ? 'proformaInvoice settled'
                : `proformaInvoice open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('InvoiceService.proformaInvoice: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * correctionInvoice: prices a semester charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the invoice document shows it.
     */
    correctionInvoice(input: InvoiceServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
        studentId: string;
        amountCents: number;
        paidCents: number;
        balanceCents: number;
        note: string;
    } {
        const options: PriceOptions = {
            ...input.options,
            term: 'semester',
            siblingCount: input.options.siblingCount ?? 0,
            scholarshipPct: input.options.scholarshipPct ?? 28,
            lateDays: input.options.lateDays ?? 12,
            rounding: 'whole',
        };
        const amountCents = computeTuitionPrice(input.monthlyBaseCents, options);
        const paidCents = history
            .filter((payment) => payment.paidCents > 0)
            .reduce((sum, payment) => sum + payment.paidCents, 0);
        const balanceCents = Math.max(amountCents - paidCents, 0);
        const note =
            balanceCents === 0
                ? 'correctionInvoice settled'
                : `correctionInvoice open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('InvoiceService.correctionInvoice: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * siblingBundleInvoice: prices a annual charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the invoice document shows it.
     */
    siblingBundleInvoice(input: InvoiceServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
        studentId: string;
        amountCents: number;
        paidCents: number;
        balanceCents: number;
        note: string;
    } {
        const options: PriceOptions = {
            ...input.options,
            term: 'annual',
            siblingCount: input.options.siblingCount ?? 1,
            scholarshipPct: input.options.scholarshipPct ?? 35,
            lateDays: input.options.lateDays ?? 15,
            rounding: 'cent',
        };
        const amountCents = computeTuitionPrice(input.monthlyBaseCents, options);
        const paidCents = history
            .filter((payment) => payment.paidCents > 0)
            .reduce((sum, payment) => sum + payment.paidCents, 0);
        const balanceCents = Math.max(amountCents - paidCents, 0);
        const note =
            balanceCents === 0
                ? 'siblingBundleInvoice settled'
                : `siblingBundleInvoice open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('InvoiceService.siblingBundleInvoice: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * scholarshipInvoice: prices a monthly charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the invoice document shows it.
     */
    scholarshipInvoice(input: InvoiceServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
        studentId: string;
        amountCents: number;
        paidCents: number;
        balanceCents: number;
        note: string;
    } {
        const options: PriceOptions = {
            ...input.options,
            term: 'monthly',
            siblingCount: input.options.siblingCount ?? 2,
            scholarshipPct: input.options.scholarshipPct ?? 2,
            lateDays: input.options.lateDays ?? 18,
            rounding: 'whole',
        };
        const amountCents = computeTuitionPrice(input.monthlyBaseCents, options);
        const paidCents = history
            .filter((payment) => payment.paidCents > 0)
            .reduce((sum, payment) => sum + payment.paidCents, 0);
        const balanceCents = Math.max(amountCents - paidCents, 0);
        const note =
            balanceCents === 0
                ? 'scholarshipInvoice settled'
                : `scholarshipInvoice open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('InvoiceService.scholarshipInvoice: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    monthlyInvoiceBatch(inputs: InvoiceServiceInput[]): number {
        return inputs
            .map((input) => this.monthlyInvoice(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    semesterInvoiceBatch(inputs: InvoiceServiceInput[]): number {
        return inputs
            .map((input) => this.semesterInvoice(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    annualInvoiceBatch(inputs: InvoiceServiceInput[]): number {
        return inputs
            .map((input) => this.annualInvoice(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    proformaInvoiceBatch(inputs: InvoiceServiceInput[]): number {
        return inputs
            .map((input) => this.proformaInvoice(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    correctionInvoiceBatch(inputs: InvoiceServiceInput[]): number {
        return inputs
            .map((input) => this.correctionInvoice(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    siblingBundleInvoiceBatch(inputs: InvoiceServiceInput[]): number {
        return inputs
            .map((input) => this.siblingBundleInvoice(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    scholarshipInvoiceBatch(inputs: InvoiceServiceInput[]): number {
        return inputs
            .map((input) => this.scholarshipInvoice(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }
}
