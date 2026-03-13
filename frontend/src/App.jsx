import { useState, useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { signInAnonymously, onAuthStateChanged } from './services/auth';
import { useAuthStore } from './store/useAuthStore';
import { useIPRecords } from './controllers/useIPRecords';
import { useSubnet } from './controllers/useSubnet';
import AppRouter from './routes/AppRouter';
import DeviceModal from './components/modals/DeviceModal';
import SubnetModal from './components/modals/SubnetModal';
import { DEVICE_TYPES } from './constants/deviceTypes';

const EMPTY_DEVICE = {
  address: '', label: '', owner: '', notes: '',
  type: 'Computer', reserved: false, location: '', project: '',
};

const App = () => {
  const setUser = useAuthStore((s) => s.setUser);

  // Auth
  useEffect(() => {
    const unsub = onAuthStateChanged((user) => {
      setUser(user);
    });
    signInAnonymously().catch(console.error);
    return unsub;
  }, [setUser]);

  // IP Records controller
  const { ips, stats, subnets, isScanning, handleCreate, handleUpdate, handleDelete, handleToggle, handleScan } = useIPRecords();

  // Subnet controller
  const { handleInitializeSubnet, isLoading: subnetLoading } = useSubnet();

  // Modal state
  const [deviceModal, setDeviceModal] = useState({ open: false, data: EMPTY_DEVICE });
  const [subnetModal, setSubnetModal] = useState(false);

  const openRegister = () => setDeviceModal({ open: true, data: { ...EMPTY_DEVICE, reserved: false } });
  const openReserve  = () => setDeviceModal({ open: true, data: { ...EMPTY_DEVICE, reserved: true } });
  const openEdit     = (ip) => setDeviceModal({ open: true, data: ip });
  const closeDevice  = () => setDeviceModal((p) => ({ ...p, open: false }));

  const handleSubmitDevice = async (data) => {
    if (data.id) {
      const { id, ...rest } = data;
      await handleUpdate(id, rest);
    } else {
      await handleCreate(data);
    }
    closeDevice();
  };

  const handlers = {
    onToggleStatus: handleToggle,
    onDelete:       handleDelete,
    onEdit:         openEdit,
    onScan:         handleScan,
    onRegisterNode: openRegister,
    onReserveIP:    openReserve,
    onInitSubnet:   () => setSubnetModal(true),
  };

  return (
    <BrowserRouter>
      <AppRouter
        ips={ips}
        stats={stats}
        subnets={subnets}
        isScanning={isScanning}
        handlers={handlers}
      />

      {/* Modals */}
      <DeviceModal
        isOpen={deviceModal.open}
        onClose={closeDevice}
        onSubmit={handleSubmitDevice}
        initialData={deviceModal.data}
        DEVICE_TYPES={DEVICE_TYPES}
      />
      <SubnetModal
        isOpen={subnetModal}
        onClose={() => setSubnetModal(false)}
        onInitialize={handleInitializeSubnet}
      />
    </BrowserRouter>
  );
};

export default App;
