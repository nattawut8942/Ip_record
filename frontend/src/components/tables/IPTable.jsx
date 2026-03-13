import { ShieldCheck, User, FileText, RefreshCw, Trash2, Layers } from 'lucide-react';
import Badge from '../ui/Badge';
import EmptyState from '../ui/EmptyState';
import { getTypeInfo } from '../../constants/deviceTypes';
import { useAppStore } from '../../store/useAppStore';

const IPTable = ({ ips, onToggleStatus, onDelete, onEdit }) => {
  const searchTerm   = useAppStore((s) => s.searchTerm);
  const filterType   = useAppStore((s) => s.filterType);
  const filterSubnet = useAppStore((s) => s.filterSubnet);

  const filtered = ips.filter((ip) => {
    const q = searchTerm.toLowerCase();
    const matchSearch =
      ip.address.includes(searchTerm) ||
      (ip.label || '').toLowerCase().includes(q) ||
      (ip.owner || '').toLowerCase().includes(q) ||
      (ip.project || '').toLowerCase().includes(q) ||
      (ip.location || '').toLowerCase().includes(q);
    const matchType   = filterType === 'All' || ip.type === filterType;
    const matchSubnet = filterSubnet === 'All' || ip.address.startsWith(filterSubnet);
    return matchSearch && matchType && matchSubnet;
  });

  return (
    <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
      {/* Table Header */}
      <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-slate-900 rounded-lg text-white shadow-lg"><Layers size={20} /></div>
          <h3 className="text-xl font-black italic uppercase text-slate-800 tracking-tighter leading-none">Global Monitor</h3>
        </div>
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{filtered.length} nodes</span>
      </div>

      <div className="overflow-x-auto max-h-[700px] custom-scrollbar">
        <table className="w-full text-left">
          <thead className="bg-slate-50/80 backdrop-blur-sm text-[10px] font-black uppercase text-slate-500 tracking-widest border-b border-slate-100 sticky top-0 z-20">
            <tr>
              <th className="px-6 py-5">Device Name / IP</th>
              <th className="px-6 py-5">Hardware</th>
              <th className="px-6 py-5">Location</th>
              <th className="px-6 py-5">Reserved By</th>
              <th className="px-6 py-5">Status</th>
              <th className="px-6 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((ip) => {
              const typeInfo = getTypeInfo(ip.type);
              const Icon = typeInfo.icon;
              return (
                <tr key={ip.id} className={`group transition-colors ${ip.reserved ? 'bg-purple-50/20' : 'hover:bg-slate-50/50'}`}>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-xs font-black uppercase text-slate-900 tracking-tight mb-1">
                        {ip.label || 'Unlabeled Node'}
                      </span>
                      <div className="flex items-center gap-1.5 font-mono text-sm font-black text-blue-600">
                        {ip.address}
                        {ip.reserved && <ShieldCheck size={12} className="text-purple-500" />}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-lg ${typeInfo.bg} ${typeInfo.color}`}><Icon size={14} /></div>
                      <span className="text-[10px] font-black uppercase text-slate-500">{ip.type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-bold text-slate-600">{ip.location || '-'}</td>
                  <td className="px-6 py-4">
                    {ip.reserved ? (
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 border border-purple-200">
                          <User size={10} />
                        </div>
                        <span className="text-xs font-black text-purple-700">{ip.owner}</span>
                      </div>
                    ) : (
                      <span className="text-[10px] font-bold text-slate-300 uppercase italic">Pool</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <Badge status={ip.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => onEdit(ip)} title="แก้ไข" className="p-2 border border-slate-200 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-blue-600 transition-all">
                        <FileText size={14} />
                      </button>
                      <button onClick={() => onToggleStatus(ip.id, ip.status)} title="Toggle Status" className="p-2 border border-slate-200 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-all">
                        <RefreshCw size={14} />
                      </button>
                      <button onClick={() => onDelete(ip.id)} title="ลบ" className="p-2 border border-slate-200 rounded-xl hover:bg-red-50 text-slate-400 hover:text-red-600 transition-all">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && <EmptyState message="No IP Records Found" />}
      </div>
    </div>
  );
};

export default IPTable;
