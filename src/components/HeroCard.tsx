'use client';

import { useCryptoPrices } from '@/hooks/useCryptoPrices';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { useMemo } from 'react';
import { calculateTotalBalance, calculatePnL, formatCurrency, formatPercentage } from '@/utils/calculations';
import { TrendingUp, TrendingDown, Clock, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HeroCard() {
    const { data, isLoading, lastUpdated, isStale } = useCryptoPrices();
    const wallet = usePortfolioStore((state) => state.wallet);

    const stats = useMemo(() => {
        if (!data) return null;

        const prices = Object.fromEntries(data.map(c => [c.id, c.current_price]));
        const changes = Object.fromEntries(data.map(c => [c.id, c.price_change_percentage_24h]));

        const totalBalance = calculateTotalBalance(prices, wallet);
        const pnl = calculatePnL(prices, wallet, changes);

        return {
            totalBalance,
            absolutePnL: pnl.absolute,
            percentagePnL: pnl.percentage,
        };
    }, [data, wallet]);

    if (isLoading) {
        return (
            <div className="w-full h-48 bg-white animate-pulse rounded-3xl border border-slate-200 shadow-sm" />
        );
    }

    const isPositive = (stats?.absolutePnL ?? 0) >= 0;

    return (
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 p-8 rounded-3xl shadow-xl shadow-blue-500/20 border border-white/20 group">
            <div className="absolute top-0 right-0 p-4 flex items-center gap-2 text-white/60 text-xs">
                <Clock size={12} />
                <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
                {isStale && (
                    <div className="flex items-center gap-1 text-amber-300 font-semibold px-2 py-0.5 bg-black/20 rounded-full">
                        <AlertCircle size={12} />
                        <span>Stale</span>
                    </div>
                )}
            </div>

            <div className="space-y-1">
                <h2 className="text-white/80 text-sm font-semibold uppercase tracking-wider">Total Balance</h2>
                <motion.p
                    key={stats?.totalBalance}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-extrabold text-white tracking-tight"
                >
                    {formatCurrency(stats?.totalBalance ?? 0)}
                </motion.p>
            </div>

            <div className="mt-8 flex items-center gap-4">
                <div className="flex items-center gap-1 px-4 py-1.5 rounded-full text-sm font-bold bg-white/15 text-white backdrop-blur-md border border-white/20">
                    {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                    {formatCurrency(stats?.absolutePnL ?? 0)}
                </div>
                <div className="text-sm font-bold text-white/90">
                    {formatPercentage(stats?.percentagePnL ?? 0)} (24h)
                </div>
            </div>

            {/* Decorative pulse effect */}
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-colors duration-500" />
        </div>
    );
}
