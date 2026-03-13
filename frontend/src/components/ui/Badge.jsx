const statusConfig = {
  online:  { dot: 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]', text: 'text-green-600' },
  offline: { dot: 'bg-red-500',  text: 'text-red-500' },
};

const Badge = ({ status }) => {
  const cfg = statusConfig[status] || statusConfig.offline;
  return (
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${cfg.dot}`} />
      <span className={`text-[10px] font-black uppercase ${cfg.text}`}>{status}</span>
    </div>
  );
};

export default Badge;
