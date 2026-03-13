import { useState } from 'react';
import { X, Network, Loader2 } from 'lucide-react';

const SubnetModal = ({ isOpen, onClose, onInitialize }) => {
  const [prefix, setPrefix]   = useState('192.168.1');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onInitialize(prefix);
    setLoading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden">
        <div className="p-8 bg-slate-900 text-white flex justify-between items-center">
          <div>
            <h2 className="text-xl font-black italic uppercase tracking-tighter">Initialize Subnet</h2>
            <p className="text-[10px] uppercase font-bold text-slate-400">สร้าง IP 254 รายการอัตโนมัติ</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <form className="p-10 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-slate-400 ml-1 italic">
              Network Prefix (3 ชุดแรก)
            </label>
            <input
              required
              disabled={loading}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 font-mono font-bold text-center text-xl focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
              placeholder="e.g. 192.168.1"
              value={prefix}
              onChange={(e) => setPrefix(e.target.value)}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-black uppercase tracking-widest rounded-2xl shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <Network size={18} />}
            {loading ? 'กำลังสร้าง Subnet...' : 'สร้างรายการทั้งหมด'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SubnetModal;
