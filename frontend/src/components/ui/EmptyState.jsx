import { CheckCircle2 } from 'lucide-react';

const EmptyState = ({ message = 'No data found' }) => (
  <div className="p-32 text-center">
    <CheckCircle2 size={80} className="mx-auto mb-6 opacity-20 text-green-500" />
    <p className="font-black uppercase tracking-[0.3em] text-slate-300 italic">{message}</p>
  </div>
);

export default EmptyState;
