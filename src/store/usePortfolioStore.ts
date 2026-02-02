import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PortfolioState } from '@/types/crypto';

export const usePortfolioStore = create<PortfolioState>()(
    persist(
        (set) => ({
            wallet: {
                bitcoin: 0.5,
                ethereum: 5,
                solana: 50,
            },
            updateQuantity: (id, quantity) =>
                set((state) => ({
                    wallet: {
                        ...state.wallet,
                        [id]: quantity,
                    },
                })),
        }),
        {
            name: 'portfolio-storage',
        }
    )
);
