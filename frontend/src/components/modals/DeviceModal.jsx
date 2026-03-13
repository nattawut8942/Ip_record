import { X } from 'lucide-react';

const DeviceModal = ({ isOpen, onClose, onSubmit, initialData, DEVICE_TYPES }) => {
  const [data, setData] = React.useState(initialData);

  React.useEffect(() => setData(initialData), [initialData]);

  if (!isOpen) return null;

  const isReserved = data.reserved;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className={`p-8 flex justify-between items-center ${isReserved ? 'bg-purple-600' : 'bg-blue-600'} text-white`}>
          <div>
            <h2 className="text-2xl font-black italic uppercase tracking-tighter leading-none mb-1">
              {isReserved ? 'Secure Reservation' : 'Node Registration'}
            </h2>
            <p className="text-[10px] uppercase font-bold text-white/70 tracking-widest italic">
              ตั้งค่าข้อมูลเครือข่ายและระบุตำแหน่ง
            </p>
          </div>
          <button onClick={onClose} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all">
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form className="p-10 space-y-4" onSubmit={(e) => { e.preventDefault(); onSubmit(data); }}>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-1 italic">IP Address *</label>
              <input
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 font-mono font-bold focus:ring-2 focus:ring-blue-500/20 outline-none"
                value={data.address}
                onChange={(e) => setData({ ...data, address: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-1 italic">ประเภทอุปกรณ์</label>
              <select
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 font-bold focus:ring-2 focus:ring-blue-500/20 outline-none appearance-none"
                value={data.type}
                onChange={(e) => setData({ ...data, type: e.target.value })}
              >
                {DEVICE_TYPES.map((t) => (
                  <option key={t.id} value={t.id}>{t.id}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-1 italic">ชื่ออุปกรณ์ (Label)</label>
              <input className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 font-bold outline-none" value={data.label} onChange={(e) => setData({ ...data, label: e.target.value })} />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-1 italic">ตำแหน่ง (Location)</label>
              <input className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 font-bold outline-none" placeholder="Building, Room, Floor" value={data.location} onChange={(e) => setData({ ...data, location: e.target.value })} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-1 italic">โปรเจกต์ (Project)</label>
              <input className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 font-bold outline-none" value={data.project} onChange={(e) => setData({ ...data, project: e.target.value })} />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-1 italic">ผู้ดูแล (Reserved By)</label>
              <input required={isReserved} className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 font-bold outline-none" value={data.owner} onChange={(e) => setData({ ...data, owner: e.target.value })} />
            </div>
          </div>

          <button
            type="submit"
            className={`w-full py-4 rounded-2xl text-white font-black uppercase tracking-widest shadow-lg active:scale-[0.98] transition-all mt-4 ${isReserved ? 'bg-purple-600 hover:bg-purple-700' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            {data.id ? 'อัปเดตข้อมูล' : 'บันทึกข้อมูล'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default DeviceModal;
