'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { formatCurrency, formatPercentage } from '@/utils/calculations';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { CoinMarketData } from '@/types/crypto';

interface AssetRowProps {
    asset: CoinMarketData;
    quantity: number;
}

export default function AssetRow({ asset, quantity }: AssetRowProps) {
    const [priceFlash, setPriceFlash] = useState<'up' | 'down' | null>(null);
    const [prevPrice, setPrevPrice] = useState(asset.current_price);

    useEffect(() => {
        if (asset.current_price > prevPrice) {
            setPriceFlash('up');
            setTimeout(() => setPriceFlash(null), 1000);
        } else if (asset.current_price < prevPrice) {
            setPriceFlash('down');
            setTimeout(() => setPriceFlash(null), 1000);
        }
        setPrevPrice(asset.current_price);
    }, [asset.current_price, prevPrice]);

    const value = asset.current_price * quantity;
    const isPositive = asset.price_change_percentage_24h >= 0;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="group grid grid-cols-4 md:grid-cols-6 items-center p-5 rounded-2xl bg-white hover:bg-slate-50/80 transition-all border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-md"
        >
            <div className="col-span-1 flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-slate-50 flex items-center justify-center p-1.5 border border-slate-100">
                    <Image
                        src={asset.image}
                        alt={asset.name}
                        width={32}
                        height={32}
                        className="object-contain"
                    />
                </div>
                <div className="hidden md:block">
                    <p className="font-extrabold text-sm leading-tight text-slate-900">{asset.name}</p>
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-tighter">{asset.symbol}</p>
                </div>
                <div className="md:hidden">
                    <p className="text-sm font-black text-slate-900 uppercase">{asset.symbol}</p>
                </div>
            </div>

            <div className="col-span-1 flex flex-col items-end md:items-start">
                <motion.span
                    animate={priceFlash === 'up' ? { color: '#059669', y: -2 } : priceFlash === 'down' ? { color: '#dc2626', y: 2 } : { color: '#0f172a', y: 0 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="text-sm font-bold font-mono"
                >
                    {formatCurrency(asset.current_price)}
                </motion.span>
            </div>

            <div className="col-span-1 flex flex-col items-end md:items-start overflow-hidden">
                <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${isPositive ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-rose-50 text-rose-600 border border-rose-100'}`}>
                    {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    {formatPercentage(asset.price_change_percentage_24h)}
                </div>
            </div>

            <div className="hidden md:block col-span-1">
                <span className="text-sm text-slate-500 font-bold">{quantity} <span className="text-xs font-black opacity-60 uppercase">{asset.symbol}</span></span>
            </div>

            <div className="col-span-1 flex flex-col items-end">
                <span className="text-sm font-black text-slate-900">{formatCurrency(value)}</span>
            </div>

            <div className="hidden md:flex col-span-1 justify-end">
                <button className="text-xs font-black text-blue-600 hover:text-white transition-all bg-blue-50 border border-blue-100 hover:bg-blue-600 px-4 py-2 rounded-xl active:scale-95">
                    Trade
                </button>
            </div>
        </motion.div>
    );
}
