import { describe, it, expect } from 'vitest';
import {
    calculateTotalBalance,
    calculatePnL,
    formatCurrency,
    formatPercentage
} from '../utils/calculations';

describe('Financial Calculations', () => {
    const mockPrices = {
        bitcoin: 50000,
        ethereum: 3000,
    };

    const mockWallet = {
        bitcoin: 1, // 50000
        ethereum: 10, // 30000
        // Total = 80000
    };

    const mockChanges = {
        bitcoin: 10, // Price 24h ago = 50000 / 1.1 = 45454.54
        ethereum: -5, // Price 24h ago = 3000 / 0.95 = 3157.89
    };

    it('calculates total balance correctly', () => {
        const total = calculateTotalBalance(mockPrices, mockWallet);
        expect(total).toBe(80000);
    });

    it('calculates P&L correctly', () => {
        const { absolute, percentage } = calculatePnL(mockPrices, mockWallet, mockChanges);

        const valBitcoin24h = (50000 / 1.1) * 1;
        const valEthereum24h = (3000 / 0.95) * 10;
        const total24h = valBitcoin24h + valEthereum24h;
        const expectedAbsolute = 80000 - total24h;
        const expectedPercentage = (expectedAbsolute / total24h) * 100;

        expect(absolute).toBeCloseTo(expectedAbsolute, 2);
        expect(percentage).toBeCloseTo(expectedPercentage, 2);
    });

    it('formats currency correctly', () => {
        expect(formatCurrency(1234.56)).toBe('$1,234.56');
        expect(formatCurrency(0)).toBe('$0.00');
    });

    it('formats percentage correctly', () => {
        expect(formatPercentage(5.678)).toBe('+5.68%');
        expect(formatPercentage(-2.341)).toBe('-2.34%');
    });
});
