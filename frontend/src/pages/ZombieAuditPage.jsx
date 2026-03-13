import ZombieTable from '../components/tables/ZombieTable';

const ZombieAuditPage = ({ ips, onDelete }) => (
  <div className="animate-in zoom-in-95 duration-300">
    <ZombieTable ips={ips} onDelete={onDelete} />
  </div>
);

export default ZombieAuditPage;
