# Crypto Portfolio Dashboard

A production-grade cryptocurrency financial dashboard built with Next.js, TypeScript, Zustand, and TanStack Query.

## Architecture Decisions

### 1. Service Layer & Adapters
We use a dedicated service layer (`src/services/cryptoService.ts`) to abstract API calls. This ensures that if we switch providers (e.g., from CoinGecko to CoinMarketCap), we only change one file. An adapter pattern is used to map raw API responses to our clean `Asset` interface, providing type safety throughout the UI.

### 2. Pure Calculation Logic
All financial calculations (P&L, Total Balance) are extracted into pure, testable functions in `src/utils/calculations.ts`. This separation of "Functional Core" from "Imperative Shell" (React components) enables 100% unit test coverage for critical financial logic.

### 3. Atomic & Performance-First Components
Components are designed to handle high-frequency data updates. We use `useMemo` for derived states to prevent unnecessary re-renders and `framer-motion` for hardware-accelerated animations, ensuring a "jitter-free" experience during price refreshes.

## State Strategy

### Persistent Client State (Zustand)
We use **Zustand** with the `persist` middleware to manage the user's "Wallet" (asset quantities). This provides a lightweight, performant way to store static data that survives page refreshes without the boilerplate of Redux.

### Server State & Polling (TanStack Query)
**TanStack Query** manages all live price data. It handles:
- **Polling**: Automatic 10s refreshes.
- **Caching**: Stale-while-revalidate logic.
- **Loading/Error States**: Providing built-in flags for robust UI synchronization.

### Derived State
We avoid storing calculated values in local state. Instead, we derive "Total Balance" and "PnL" on the fly using `useMemo`, ensuring the UI is always a direct reflection of the underlying quantity and the latest price.

## Trade-offs

- **Polling vs. WebSockets**: We chose polling (10s) to stay within the CoinGecko Free/Demo API limits. While WebSockets offer lower latency, they are more complex to scale and require a provider that supports them.
- **Vitest vs. Jest**: Vitest was chosen for its native ESM support and performance, offering significantly faster test execution times in a Next.js environment compared to traditional Jest setups.
- **Mock Wallet**: For this dashboard, we use a manual quantity entry system rather than full Web3 wallet integration to focus on state and performance architecture rather than blockchain connectivity.

## Future Improvements

1. **Sparkline Charts**: Incorporate historical price data with SVG charts for each asset row to show trends over 7 days.
2. **Advanced Filtering**: Add sorting by P&L %, Total Value, and Alphabetical name, along with a more robust search.
3. **E2E Testing**: Add Playwright or Cypress tests to verify the full user flow (adding an asset -> price update -> P&L change).
4. **Localization**: Support for different currencies (GBP, EUR, JPY) using `Intl.NumberFormat` dynamically based on user settings.

---
*Developed by Emmanuel Andy Eze*
