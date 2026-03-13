import StatCard from '../components/ui/StatCard';
import IPTable from '../components/tables/IPTable';
import { Database, CheckCircle2, ShieldCheck, AlertCircle } from 'lucide-react';

const DashboardPage = ({ ips, stats, onToggleStatus, onDelete, onEdit }) => (
  <div className="space-y-10 animate-in fade-in duration-500">
    {/* Stats Row */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      <StatCard label="Total Units" value={stats.total}    icon={Database}     color="blue" />
      <StatCard label="Live Now"    value={stats.online}   icon={CheckCircle2} color="green" />
      <StatCard label="Reserved"    value={stats.reserved} icon={ShieldCheck}  color="purple" />
      <StatCard label="Zombies"     value={stats.inactive} icon={AlertCircle}  color="red" />
    </div>

    {/* IP Table */}
    <IPTable
      ips={ips}
      onToggleStatus={onToggleStatus}
      onDelete={onDelete}
      onEdit={onEdit}
    />
  </div>
);

export default DashboardPage;
