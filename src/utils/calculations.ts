export const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value);
};

export const formatPercentage = (value: number): string => {
    const formatted = new Intl.NumberFormat('en-US', {
        style: 'percent',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value / 100);
    return value > 0 ? `+${formatted}` : formatted;
};

export const calculateTotalBalance = (
    prices: Record<string, number>,
    wallet: Record<string, number>
): number => {
    return Object.entries(wallet).reduce((total, [id, quantity]) => {
        const price = prices[id] || 0;
        return total + price * quantity;
    }, 0);
};

export const calculatePnL = (
    prices: Record<string, number>,
    wallet: Record<string, number>,
    changePercentages: Record<string, number>
): { absolute: number; percentage: number } => {
    let totalValue = 0;
    let totalValue24hAgo = 0;

    Object.entries(wallet).forEach(([id, quantity]) => {
        const currentPrice = prices[id] || 0;
        const changePct = changePercentages[id] || 0;
        const value = currentPrice * quantity;

        // Price 24h ago = currentPrice / (1 + changePct/100)
        const price24hAgo = currentPrice / (1 + changePct / 100);
        const value24hAgo = price24hAgo * quantity;

        totalValue += value;
        totalValue24hAgo += value24hAgo;
    });

    const absolutePnL = totalValue - totalValue24hAgo;
    const percentagePnL = totalValue24hAgo !== 0
        ? (absolutePnL / totalValue24hAgo) * 100
        : 0;

    return { absolute: absolutePnL, percentage: percentagePnL };
};
