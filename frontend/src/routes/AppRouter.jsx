import { Routes, Route } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import DashboardPage from '../pages/DashboardPage';
import ZombieAuditPage from '../pages/ZombieAuditPage';
import NotFoundPage from '../pages/NotFoundPage';
import { ROUTES } from '../constants/routes';

const AppRouter = ({ ips, stats, subnets, isScanning, handlers }) => {
  const {
    onToggleStatus, onDelete, onEdit,
    onScan, onRegisterNode, onReserveIP, onInitSubnet,
  } = handlers;

  return (
    <Routes>
      <Route
        element={
          <AppLayout
            subnets={subnets}
            isScanning={isScanning}
            onScan={onScan}
            onRegisterNode={onRegisterNode}
            onReserveIP={onReserveIP}
            onInitSubnet={onInitSubnet}
          />
        }
      >
        <Route
          path={ROUTES.DASHBOARD}
          element={
            <DashboardPage
              ips={ips}
              stats={stats}
              onToggleStatus={onToggleStatus}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          }
        />
        <Route
          path={ROUTES.AUDIT}
          element={<ZombieAuditPage ips={ips} onDelete={onDelete} />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

export default AppRouter;
