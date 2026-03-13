import { Search, Network, RefreshCw, Plus, ShieldCheck } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

const Header = ({ subnets, isScanning, onScan, onRegisterNode, onReserveIP, onInitSubnet }) => {
  const searchTerm   = useAppStore((s) => s.searchTerm);
  const filterSubnet = useAppStore((s) => s.filterSubnet);
  const setSearchTerm   = useAppStore((s) => s.setSearchTerm);
  const setFilterSubnet = useAppStore((s) => s.setFilterSubnet);

  return (
    <header className="h-28 bg-white border-b border-slate-200 px-10 flex justify-between items-center shrink-0 z-10 shadow-sm">
      {/* Search + Subnet Filter */}
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-80">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
          <input
            id="search-input"
            className="w-full bg-slate-50 border border-slate-200 rounded-[2rem] py-4 pl-14 pr-6 font-bold outline-none focus:ring-2 focus:ring-blue-500/20"
            placeholder="Search Global..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center bg-slate-50 border border-slate-200 rounded-[2rem] px-6 h-14">
          <Network size={16} className="mr-3 text-slate-400" />
          <select
            id="subnet-filter"
            className="bg-transparent text-[10px] font-black uppercase text-slate-500 py-2 focus:outline-none appearance-none"
            value={filterSubnet}
            onChange={(e) => setFilterSubnet(e.target.value)}
          >
            <option value="All">All Subnets</option>
            {subnets.map((s) => (
              <option key={s} value={s}>{s}.x</option>
            ))}
          </select>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 ml-6">
        <button
          id="btn-scan"
          onClick={onScan}
          disabled={isScanning}
          className="px-6 py-4 bg-white border border-slate-200 rounded-3xl text-[10px] font-black uppercase tracking-widest shadow-sm active:scale-95 transition-all"
        >
          <RefreshCw size={14} className={`inline mr-2 ${isScanning ? 'animate-spin text-blue-500' : ''}`} />
          Scan Net
        </button>

        <button
          id="btn-register"
          onClick={onRegisterNode}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-3xl text-[10px] font-black uppercase tracking-widest shadow-xl active:scale-95 transition-all"
        >
          <Plus size={16} className="inline mr-2" />
          Register Node
        </button>

        <button
          id="btn-reserve"
          onClick={onReserveIP}
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-4 rounded-3xl text-[10px] font-black uppercase tracking-widest shadow-xl active:scale-95 transition-all"
        >
          <ShieldCheck size={16} className="inline mr-2" />
          Reserve IP
        </button>

        <button
          id="btn-init-subnet"
          onClick={onInitSubnet}
          className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-4 rounded-3xl text-[10px] font-black uppercase tracking-widest shadow-xl active:scale-95 transition-all"
        >
          <Network size={16} className="inline mr-2 text-blue-400" />
          Init Subnet
        </button>
      </div>
    </header>
  );
};

export default Header;
