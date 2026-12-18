import { computeTuitionPrice, PriceOptions } from '../billing/price';

export interface RefundServiceInput {
    studentId: string;
    monthlyBaseCents: number;
    options: PriceOptions;
}

export class RefundService {
    price(input: RefundServiceInput): number {
        return computeTuitionPrice(input.monthlyBaseCents, {
            ...input.options,
            rounding: input.options.rounding ?? 'cent',
        });
    }

    /**
     * withdrawalRefund: prices a monthly charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the refund document shows it.
     */
    withdrawalRefund(input: RefundServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'withdrawalRefund settled'
                : `withdrawalRefund open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('RefundService.withdrawalRefund: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * overpaymentRefund: prices a semester charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the refund document shows it.
     */
    overpaymentRefund(input: RefundServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'overpaymentRefund settled'
                : `overpaymentRefund open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('RefundService.overpaymentRefund: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * scholarshipRefund: prices a annual charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the refund document shows it.
     */
    scholarshipRefund(input: RefundServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'scholarshipRefund settled'
                : `scholarshipRefund open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('RefundService.scholarshipRefund: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * siblingRefund: prices a monthly charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the refund document shows it.
     */
    siblingRefund(input: RefundServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'siblingRefund settled'
                : `siblingRefund open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('RefundService.siblingRefund: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * termChangeRefund: prices a semester charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the refund document shows it.
     */
    termChangeRefund(input: RefundServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'termChangeRefund settled'
                : `termChangeRefund open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('RefundService.termChangeRefund: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * proRataRefund: prices a annual charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the refund document shows it.
     */
    proRataRefund(input: RefundServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'proRataRefund settled'
                : `proRataRefund open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('RefundService.proRataRefund: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * disputeRefund: prices a monthly charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the refund document shows it.
     */
    disputeRefund(input: RefundServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'disputeRefund settled'
                : `disputeRefund open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('RefundService.disputeRefund: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    withdrawalRefundBatch(inputs: RefundServiceInput[]): number {
        return inputs
            .map((input) => this.withdrawalRefund(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    overpaymentRefundBatch(inputs: RefundServiceInput[]): number {
        return inputs
            .map((input) => this.overpaymentRefund(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    scholarshipRefundBatch(inputs: RefundServiceInput[]): number {
        return inputs
            .map((input) => this.scholarshipRefund(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    siblingRefundBatch(inputs: RefundServiceInput[]): number {
        return inputs
            .map((input) => this.siblingRefund(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    termChangeRefundBatch(inputs: RefundServiceInput[]): number {
        return inputs
            .map((input) => this.termChangeRefund(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    proRataRefundBatch(inputs: RefundServiceInput[]): number {
        return inputs
            .map((input) => this.proRataRefund(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    disputeRefundBatch(inputs: RefundServiceInput[]): number {
        return inputs
            .map((input) => this.disputeRefund(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }
}
