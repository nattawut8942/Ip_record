import { useState, useEffect, useMemo } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { subscribeToIPs, createIP, updateIP, deleteIP, toggleIPStatus, scanAllIPs } from '../services/firestore';
import { sortByIP, extractSubnets } from '../utils/ipUtils';
import { isInactive } from '../utils/dateUtils';

export const useIPRecords = () => {
  const user = useAuthStore((s) => s.user);
  const [ips, setIps]           = useState([]);
  const [isScanning, setScanning] = useState(false);

  // Real-time listener
  useEffect(() => {
    if (!user) return;
    const unsub = subscribeToIPs((raw) => setIps(raw.sort(sortByIP)));
    return unsub;
  }, [user]);

  // Computed stats
  const stats = useMemo(() => ({
    total:    ips.length,
    online:   ips.filter((ip) => ip.status === 'online').length,
    reserved: ips.filter((ip) => ip.reserved).length,
    inactive: ips.filter((ip) => isInactive(ip.lastSeen)).length,
  }), [ips]);

  // Unique subnets
  const subnets = useMemo(() => extractSubnets(ips), [ips]);

  // CRUD handlers
  const handleCreate = (data) => createIP(data);
  const handleUpdate = (id, data) => updateIP(id, data);
  const handleDelete = (id) => deleteIP(id);
  const handleToggle = (id, currentStatus) => toggleIPStatus(id, currentStatus);

  const handleScan = async () => {
    if (isScanning || ips.length === 0) return;
    setScanning(true);
    await scanAllIPs(ips);
    setTimeout(() => setScanning(false), 1500);
  };

  return { ips, stats, subnets, isScanning, handleCreate, handleUpdate, handleDelete, handleToggle, handleScan };
};
