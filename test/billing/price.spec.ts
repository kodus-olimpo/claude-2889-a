import { computeTuitionPrice } from '../../src/billing/price';

describe('computeTuitionPrice rounding', () => {
    it('keeps cents by default', () => {
        expect(computeTuitionPrice(123_45, { term: 'monthly' })).toBe(12345);
    });
    it('rounds to whole units when asked', () => {
        expect(computeTuitionPrice(123_45, { term: 'monthly', rounding: 'whole' })).toBe(12300);
    });
    it('rounds after the late fee', () => {
        expect(computeTuitionPrice(100_00, { term: 'monthly', lateDays: 3, rounding: 'whole' })).toBe(10500);
    });
});
