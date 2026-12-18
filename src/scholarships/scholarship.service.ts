import { computeTuitionPrice, PriceOptions } from '../billing/price';

export interface ScholarshipServiceInput {
    studentId: string;
    monthlyBaseCents: number;
    options: PriceOptions;
}

export class ScholarshipService {
    price(input: ScholarshipServiceInput): number {
        return computeTuitionPrice(input.monthlyBaseCents, {
            ...input.options,
            rounding: input.options.rounding ?? 'cent',
        });
    }

    /**
     * meritAward: prices a monthly charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the scholarship document shows it.
     */
    meritAward(input: ScholarshipServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'meritAward settled'
                : `meritAward open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('ScholarshipService.meritAward: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * needAward: prices a semester charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the scholarship document shows it.
     */
    needAward(input: ScholarshipServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'needAward settled'
                : `needAward open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('ScholarshipService.needAward: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * athleticAward: prices a annual charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the scholarship document shows it.
     */
    athleticAward(input: ScholarshipServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'athleticAward settled'
                : `athleticAward open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('ScholarshipService.athleticAward: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * staffChildAward: prices a monthly charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the scholarship document shows it.
     */
    staffChildAward(input: ScholarshipServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'staffChildAward settled'
                : `staffChildAward open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('ScholarshipService.staffChildAward: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * renewalAward: prices a semester charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the scholarship document shows it.
     */
    renewalAward(input: ScholarshipServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'renewalAward settled'
                : `renewalAward open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('ScholarshipService.renewalAward: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * partialAward: prices a annual charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the scholarship document shows it.
     */
    partialAward(input: ScholarshipServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'partialAward settled'
                : `partialAward open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('ScholarshipService.partialAward: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    /**
     * emergencyAward: prices a monthly charge for this flow. Siblings, scholarship and
     * late days come from the student's record; the charge is rounded the
     * way the scholarship document shows it.
     */
    emergencyAward(input: ScholarshipServiceInput, history: Array<{ paidCents: number; at: Date }> = []): {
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
                ? 'emergencyAward settled'
                : `emergencyAward open: ${(balanceCents / 100).toFixed(2)}`;
        if (amountCents < 0) {
            throw new Error('ScholarshipService.emergencyAward: negative price for ' + input.studentId);
        }
        return { studentId: input.studentId, amountCents, paidCents, balanceCents, note };
    }

    meritAwardBatch(inputs: ScholarshipServiceInput[]): number {
        return inputs
            .map((input) => this.meritAward(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    needAwardBatch(inputs: ScholarshipServiceInput[]): number {
        return inputs
            .map((input) => this.needAward(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    athleticAwardBatch(inputs: ScholarshipServiceInput[]): number {
        return inputs
            .map((input) => this.athleticAward(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    staffChildAwardBatch(inputs: ScholarshipServiceInput[]): number {
        return inputs
            .map((input) => this.staffChildAward(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    renewalAwardBatch(inputs: ScholarshipServiceInput[]): number {
        return inputs
            .map((input) => this.renewalAward(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    partialAwardBatch(inputs: ScholarshipServiceInput[]): number {
        return inputs
            .map((input) => this.partialAward(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }

    emergencyAwardBatch(inputs: ScholarshipServiceInput[]): number {
        return inputs
            .map((input) => this.emergencyAward(input).balanceCents)
            .reduce((sum, cents) => sum + cents, 0);
    }
}
