import { Loader2 } from 'lucide-react';

const Loader = ({ text = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center py-24 space-y-4">
    <Loader2 className="animate-spin text-blue-500" size={40} />
    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{text}</p>
  </div>
);

export default Loader;
