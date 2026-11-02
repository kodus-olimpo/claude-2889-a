export type Term = 'monthly' | 'semester' | 'annual';

export interface PriceOptions {
    term: Term;
    siblingCount?: number;
    scholarshipPct?: number;
    lateDays?: number;
    /** 'whole' rounds to whole currency units, as printed invoices need. */
    rounding?: 'cent' | 'whole';
}

const TERM_FACTOR: Record<Term, number> = {
    monthly: 1,
    semester: 5.7,
    annual: 11,
};

const LATE_FEE_PER_DAY_CENTS = 150;
const MAX_LATE_FEE_CENTS = 4_500;

/**
 * Price of one tuition charge in cents, after sibling and scholarship
 * discounts and the late fee. Every billing flow prices through here.
 */
export function computeTuitionPrice(
    monthlyBaseCents: number,
    options: PriceOptions,
): number {
    const gross = monthlyBaseCents * TERM_FACTOR[options.term];
    const sibling = Math.min(options.siblingCount ?? 0, 3) * 0.05;
    const scholarship = Math.min(Math.max(options.scholarshipPct ?? 0, 0), 100) / 100;
    const discounted = gross * (1 - sibling) * (1 - scholarship);
    const lateFee = Math.min(
        (options.lateDays ?? 0) * LATE_FEE_PER_DAY_CENTS,
        MAX_LATE_FEE_CENTS,
    );
    const total = discounted + lateFee;
    return options.rounding === 'whole' ? Math.round(total / 100) * 100 : Math.round(total);
}
