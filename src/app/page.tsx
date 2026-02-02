import HeroCard from '@/components/HeroCard';
import AssetList from '@/components/AssetList';
import { Wallet, Bell, Settings, Search } from 'lucide-react';

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-8 md:py-12 space-y-12">
      {/* Navigation Header */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
            <Wallet className="text-white" size={22} />
          </div>
          <h1 className="text-2xl font-black tracking-tighter text-slate-900">Crypto Dashboard</h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center px-4 py-2.5 bg-white border border-slate-100 shadow-sm rounded-xl gap-2 group transition-all focus-within:ring-2 focus-within:ring-blue-100">
            <Search size={18} className="text-slate-300 group-focus-within:text-blue-500 transition-colors" />
            <input
              type="text"
              placeholder="Search assets..."
              className="bg-transparent border-none outline-none text-sm w-56 text-slate-900 placeholder:text-slate-400 font-medium"
            />
          </div>
          <button className="p-2.5 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-blue-600 hover:border-blue-100 transition-all shadow-sm">
            <Bell size={20} />
          </button>
          <button className="p-2.5 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-slate-600 transition-all shadow-sm">
            <Settings size={20} />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <HeroCard />

      {/* Main Content */}
      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Portfolio Overview</h2>
          <div className="flex gap-3">
            <button className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
              History
            </button>
            <button className="px-5 py-2.5 bg-blue-600 rounded-xl text-sm font-bold text-white shadow-lg shadow-blue-200 hover:scale-[1.02] transition-all active:scale-95">
              Add Asset
            </button>
          </div>
        </div>

        <AssetList />
      </section>

      {/* Footer Info */}
      <footer className="pt-16 pb-8 border-t border-slate-100 text-slate-400 text-xs flex flex-col md:flex-row justify-between gap-6">
        <div className="space-y-2">
          <p className="font-bold text-slate-500">Crypto Dashboard</p>
          <p>© 2026. All price data provided by CoinGecko.</p>
        </div>
        <div className="flex gap-8 font-semibold">
          <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Help Center</a>
        </div>
      </footer>
    </main>
  );
}
