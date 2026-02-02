'use client';

import { useCryptoPrices } from '@/hooks/useCryptoPrices';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import AssetRow from './AssetRow';
import { AlertCircle, RefreshCw, LayoutGrid } from 'lucide-react';

export default function AssetList() {
    const { data, isLoading, isError, refetch, isFetching } = useCryptoPrices();
    const wallet = usePortfolioStore((state) => state.wallet);

    if (isLoading || (isError && isFetching)) {

        return (
            <div className="space-y-4 mt-8">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="h-20 bg-white animate-pulse rounded-2xl border border-slate-100 shadow-sm" />
                ))}
            </div>
        );
    }

    if (isError) {
        return (
            <div className="mt-12 p-8 bg-rose-50 border border-rose-100 rounded-3xl text-center space-y-4 shadow-sm">
                <div className="mx-auto w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center text-rose-600">
                    <AlertCircle size={24} />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-slate-900">Failed to load assets</h3>
                    <p className="text-slate-500 text-sm">We're having trouble connecting to the network.</p>
                </div>
                <button
                    onClick={() => refetch()}
                    className="px-6 py-2 bg-rose-600 hover:bg-rose-700 transition-colors rounded-xl text-sm font-bold text-white flex items-center gap-2 mx-auto shadow-lg shadow-rose-200"
                >
                    <RefreshCw size={16} />
                    Retry Connection
                </button>
            </div>
        );
    }

    if (!data || data.length === 0) {
        return (
            <div className="mt-12 p-12 bg-white border border-slate-100 rounded-3xl text-center space-y-6 shadow-sm">
                <div className="mx-auto w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 border border-slate-100">
                    <LayoutGrid size={32} />
                </div>
                <div className="space-y-2">
                    <h3 className="text-xl font-bold text-slate-900">Your vault is empty</h3>
                    <p className="text-slate-500 max-w-xs mx-auto text-sm leading-relaxed">Start your portfolio by adding some crypto assets to your wallet.</p>
                </div>
                <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 transition-all rounded-2xl font-bold text-sm text-white shadow-lg shadow-blue-200 active:scale-95">
                    Get Started
                </button>
            </div>
        );
    }

    return (
        <div className="mt-10 space-y-4">
            <div className="grid grid-cols-4 md:grid-cols-6 px-4 py-2 text-xs font-bold text-slate-400 border-b border-slate-100 uppercase tracking-widest bg-slate-50/50 rounded-t-xl">
                <div className="col-span-1">Asset</div>
                <div className="col-span-1 flex md:block justify-end">Price</div>
                <div className="col-span-1 flex md:block justify-end">24h</div>
                <div className="hidden md:block col-span-1">Holdings</div>
                <div className="col-span-1 flex justify-end">Total</div>
                <div className="hidden md:block col-span-1" />
            </div>
            <div className="space-y-2">

                {data.map((asset) => (
                    <AssetRow
                        key={asset.id}
                        asset={asset}
                        quantity={wallet[asset.id] || 0}
                    />
                ))}
            </div>
        </div>
    );
}
