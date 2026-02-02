import axios from 'axios';
import { CoinMarketData } from '@/types/crypto';

const COINGECKO_API_BASE = 'https://api.coingecko.com/api/v3';

export const fetchPrices = async (ids: string[]): Promise<CoinMarketData[]> => {
    const { data } = await axios.get(`${COINGECKO_API_BASE}/coins/markets`, {
        params: {
            vs_currency: 'usd',
            ids: ids.join(','),
            order: 'market_cap_desc',
            sparkline: false,
            price_change_percentage: '24h',
        },
    });
    return data;
};
