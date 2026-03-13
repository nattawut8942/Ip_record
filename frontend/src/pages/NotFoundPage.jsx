import { Link } from 'react-router-dom';
import { ROUTES } from '../constants/routes';

const NotFoundPage = () => (
  <div className="flex flex-col items-center justify-center h-full space-y-6 text-center">
    <p className="text-[120px] font-black italic text-slate-100 leading-none">404</p>
    <h1 className="text-2xl font-black uppercase italic tracking-tighter text-slate-800">Page Not Found</h1>
    <p className="text-sm text-slate-400 font-bold">ไม่พบหน้าที่ต้องการ กลับไปหน้าหลักได้เลย</p>
    <Link to={ROUTES.DASHBOARD} className="px-8 py-4 bg-slate-900 text-white rounded-3xl font-black uppercase tracking-widest text-[10px] shadow-xl hover:bg-slate-800 transition-all">
      ← Back to Dashboard
    </Link>
  </div>
);

export default NotFoundPage;
