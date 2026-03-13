import { Activity, Layers, AlertCircle, User } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { useNavigate, useLocation } from 'react-router-dom';

const NavItem = ({ icon: Icon, label, to, active, activeColor = 'bg-slate-900' }) => {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(to)}
      className={`w-full flex items-center gap-3 px-5 py-4 rounded-3xl font-black uppercase tracking-widest text-[10px] transition-all ${
        active ? `${activeColor} text-white shadow-xl` : 'text-slate-400 hover:bg-slate-50'
      }`}
    >
      <Icon size={18} />
      {label}
    </button>
  );
};

const Sidebar = () => {
  const location = useLocation();
  const path = location.pathname;

  return (
    <aside className="w-64 bg-white border-r border-slate-200 p-8 flex flex-col shadow-sm shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-16">
        <div className="bg-slate-900 p-2.5 rounded-2xl text-white shadow-xl rotate-3">
          <Activity size={24} />
        </div>
        <h1 className="text-2xl font-black italic tracking-tighter text-slate-900 uppercase leading-none">
          IP MASTER
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-3">
        <NavItem
          icon={Layers}
          label="Dashboard"
          to={ROUTES.DASHBOARD}
          active={path === ROUTES.DASHBOARD}
        />
        <NavItem
          icon={AlertCircle}
          label="Zombie Audit"
          to={ROUTES.AUDIT}
          active={path === ROUTES.AUDIT}
          activeColor="bg-red-600"
        />
      </nav>

      {/* User info */}
      <div className="mt-auto">
        <div className="bg-slate-50 rounded-3xl p-5 border border-slate-100 flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-blue-600 shadow-sm border border-slate-100">
            <User size={18} />
          </div>
          <div className="overflow-hidden">
            <p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1">Operator</p>
            <p className="text-xs font-black text-slate-700 truncate italic">Authorized</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
