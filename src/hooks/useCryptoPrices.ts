import { useQuery } from '@tanstack/react-query';
import { fetchPrices } from '@/services/cryptoService';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { useState, useEffect } from 'react';

export const useCryptoPrices = () => {
    const wallet = usePortfolioStore((state) => state.wallet);
    const ids = Object.keys(wallet);
    const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

    const query = useQuery({
        queryKey: ['cryptoPrices', ids],
        queryFn: () => fetchPrices(ids),
        refetchInterval: 10000,
        enabled: ids.length > 0,
        staleTime: 30000,
    });

    useEffect(() => {
        if (query.data) {
            setLastUpdated(new Date());
        }
    }, [query.data]);

    const isStale = new Date().getTime() - lastUpdated.getTime() > 30000;

    return {
        ...query,
        lastUpdated,
        isStale,
    };
};
