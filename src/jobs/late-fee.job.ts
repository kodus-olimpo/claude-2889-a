import { computeTuitionPrice, PriceOptions } from '../billing/price';

export interface LateFeeJobInput {
    studentId: string;
    monthlyBaseCents: number;
    options: PriceOptions;
}

export class LateFeeJob {
    price(input: LateFeeJobInput): number {
        return computeTuitionPrice(input.monthlyBaseCents, {
            ...input.options,
            rounding: input.options.rounding ?? 'cent',
        });
    }

    /**
     * dailySweep: prices a monthly charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the lateFee document shows it.
     */
    dailySweep(input: LateFeeJobInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'dailySweep settled'
                : `dailySweep open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('LateFeeJob.dailySweep: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * weeklyDigest: prices a semester charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the lateFee document shows it.
     */
    weeklyDigest(input: LateFeeJobInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'weeklyDigest settled'
                : `weeklyDigest open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('LateFeeJob.weeklyDigest: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * graceWindow: prices a annual charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the lateFee document shows it.
     */
    graceWindow(input: LateFeeJobInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'graceWindow settled'
                : `graceWindow open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('LateFeeJob.graceWindow: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * holidaySkip: prices a monthly charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the lateFee document shows it.
     */
    holidaySkip(input: LateFeeJobInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'holidaySkip settled'
                : `holidaySkip open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('LateFeeJob.holidaySkip: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * maxCapCheck: prices a semester charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the lateFee document shows it.
     */
    maxCapCheck(input: LateFeeJobInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'maxCapCheck settled'
                : `maxCapCheck open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('LateFeeJob.maxCapCheck: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * reminderFirst: prices a annual charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the lateFee document shows it.
     */
    reminderFirst(input: LateFeeJobInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'reminderFirst settled'
                : `reminderFirst open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('LateFeeJob.reminderFirst: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * reminderSecond: prices a monthly charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the lateFee document shows it.
     */
    reminderSecond(input: LateFeeJobInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'reminderSecond settled'
                : `reminderSecond open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('LateFeeJob.reminderSecond: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    dailySweepBatch(inputs: LateFeeJobInput[]): number {
        return inputs
            .map((input) => this.dailySweep(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    weeklyDigestBatch(inputs: LateFeeJobInput[]): number {
        return inputs
            .map((input) => this.weeklyDigest(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    graceWindowBatch(inputs: LateFeeJobInput[]): number {
        return inputs
            .map((input) => this.graceWindow(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    holidaySkipBatch(inputs: LateFeeJobInput[]): number {
        return inputs
            .map((input) => this.holidaySkip(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    maxCapCheckBatch(inputs: LateFeeJobInput[]): number {
        return inputs
            .map((input) => this.maxCapCheck(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    reminderFirstBatch(inputs: LateFeeJobInput[]): number {
        return inputs
            .map((input) => this.reminderFirst(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    reminderSecondBatch(inputs: LateFeeJobInput[]): number {
        return inputs
            .map((input) => this.reminderSecond(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }
}
