import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const AppLayout = ({ subnets, isScanning, onScan, onRegisterNode, onReserveIP, onInitSubnet }) => (
  <div className="flex h-screen bg-[#F8FAFC] text-slate-800 font-sans overflow-hidden text-[13px]">
    <Sidebar />
    <div className="flex-1 flex flex-col overflow-hidden">
      <Header
        subnets={subnets}
        isScanning={isScanning}
        onScan={onScan}
        onRegisterNode={onRegisterNode}
        onReserveIP={onReserveIP}
        onInitSubnet={onInitSubnet}
      />
      <main className="flex-1 overflow-y-auto p-10 space-y-10 custom-scrollbar bg-[#F8FAFC]">
        <Outlet />
      </main>
    </div>
  </div>
);

export default AppLayout;
