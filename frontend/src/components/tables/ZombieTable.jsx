import { AlertCircle } from 'lucide-react';
import EmptyState from '../ui/EmptyState';
import { getTypeInfo } from '../../constants/deviceTypes';
import { daysSince, isInactive } from '../../utils/dateUtils';

const ZombieTable = ({ ips, onDelete }) => {
  const zombies = ips.filter((ip) => isInactive(ip.lastSeen));

  return (
    <div className="space-y-6">
      {/* Summary Banner */}
      <div className="bg-white border border-red-100 p-10 rounded-[3rem] flex justify-between items-center shadow-sm relative overflow-hidden">
        <div className="absolute right-0 top-0 p-10 opacity-5 pointer-events-none text-red-600">
          <AlertCircle size={200} />
        </div>
        <div className="flex items-center gap-6 relative z-10">
          <div className="p-6 bg-red-50 rounded-[2rem] border border-red-100 shadow-lg shadow-red-50">
            <AlertCircle className="text-red-600" size={40} />
          </div>
          <div>
            <h3 className="text-3xl font-black uppercase italic text-slate-800 tracking-tighter leading-none mb-2">
              Zombie Audit
            </h3>
            <p className="text-slate-400 text-xs font-black uppercase tracking-widest italic opacity-70">
              อุปกรณ์ที่ไม่มีการเคลื่อนไหวนานเกิน 30 วัน
            </p>
          </div>
        </div>
        <div className="text-7xl font-black text-red-600 italic tracking-tighter relative z-10">
          {zombies.length}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-100">
            <tr>
              <th className="px-6 py-6">IP Address</th>
              <th className="px-6 py-6">Hardware Info</th>
              <th className="px-6 py-6 text-right">System Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {zombies.map((ip) => {
              const typeInfo = getTypeInfo(ip.type);
              const Icon = typeInfo.icon;
              return (
                <tr key={ip.id} className="hover:bg-red-50/20 transition-colors group">
                  <td className="px-6 py-6">
                    <div className="flex flex-col">
                      <span className="font-mono text-xl font-black text-slate-900 tracking-tight">{ip.address}</span>
                      <span className="text-[10px] font-black uppercase text-red-500 italic">
                        Offline {daysSince(ip.lastSeen)} Days
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-lg ${typeInfo.bg} ${typeInfo.color}`}><Icon size={14} /></div>
                      <div className="flex flex-col">
                        <span className="text-xs font-black uppercase text-slate-700">{ip.label || 'Node'}</span>
                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">
                          {ip.type} • {ip.location || 'Unknown'}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-6 text-right">
                    <button
                      onClick={() => onDelete(ip.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-red-100 transition-all active:scale-95"
                    >
                      Flush IP
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {zombies.length === 0 && <EmptyState message="No Zombie Nodes" />}
      </div>
    </div>
  );
};

export default ZombieTable;
