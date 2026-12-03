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
                ? 'previewMonthly settled'
                : `previewMonthly open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('InvoiceController.previewMonthly: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * previewSemester: prices a semester charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the invoiceRoute document shows it.
     */
    previewSemester(input: InvoiceControllerInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'previewSemester settled'
                : `previewSemester open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('InvoiceController.previewSemester: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * previewAnnual: prices a annual charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the invoiceRoute document shows it.
     */
    previewAnnual(input: InvoiceControllerInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'previewAnnual settled'
                : `previewAnnual open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('InvoiceController.previewAnnual: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * quoteForParent: prices a monthly charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the invoiceRoute document shows it.
     */
    quoteForParent(input: InvoiceControllerInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'quoteForParent settled'
                : `quoteForParent open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('InvoiceController.quoteForParent: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * quoteForSiblings: prices a semester charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the invoiceRoute document shows it.
     */
    quoteForSiblings(input: InvoiceControllerInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'quoteForSiblings settled'
                : `quoteForSiblings open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('InvoiceController.quoteForSiblings: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * quoteWithScholarship: prices a annual charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the invoiceRoute document shows it.
     */
    quoteWithScholarship(input: InvoiceControllerInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'quoteWithScholarship settled'
                : `quoteWithScholarship open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('InvoiceController.quoteWithScholarship: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * quoteWithLateFee: prices a monthly charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the invoiceRoute document shows it.
     */
    quoteWithLateFee(input: InvoiceControllerInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'quoteWithLateFee settled'
                : `quoteWithLateFee open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('InvoiceController.quoteWithLateFee: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    previewMonthlyBatch(inputs: InvoiceControllerInput[]): number {
        return inputs
            .map((input) => this.previewMonthly(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    previewSemesterBatch(inputs: InvoiceControllerInput[]): number {
        return inputs
            .map((input) => this.previewSemester(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    previewAnnualBatch(inputs: InvoiceControllerInput[]): number {
        return inputs
            .map((input) => this.previewAnnual(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    quoteForParentBatch(inputs: InvoiceControllerInput[]): number {
        return inputs
            .map((input) => this.quoteForParent(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    quoteForSiblingsBatch(inputs: InvoiceControllerInput[]): number {
        return inputs
            .map((input) => this.quoteForSiblings(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    quoteWithScholarshipBatch(inputs: InvoiceControllerInput[]): number {
        return inputs
            .map((input) => this.quoteWithScholarship(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    quoteWithLateFeeBatch(inputs: InvoiceControllerInput[]): number {
        return inputs
            .map((input) => this.quoteWithLateFee(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }
}
