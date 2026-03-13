const themes = {
  blue:   'text-blue-600 bg-blue-50 border-blue-100',
  green:  'text-green-600 bg-green-50 border-green-100',
  purple: 'text-purple-600 bg-purple-50 border-purple-100',
  red:    'text-red-600 bg-red-50 border-red-100',
};

const StatCard = ({ label, value, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm group hover:shadow-md transition-all">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-[10px] font-black uppercase text-slate-400 mb-1 tracking-widest">{label}</p>
        <p className="text-3xl font-black text-slate-900">{value}</p>
      </div>
      <div className={`p-3 rounded-2xl border transition-transform group-hover:scale-110 ${themes[color]}`}>
        <Icon size={20} />
      </div>
    </div>
  </div>
);

export default StatCard;
