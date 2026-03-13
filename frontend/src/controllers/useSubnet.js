import { useState } from 'react';
import { initializeSubnet } from '../services/firestore';

export const useSubnet = () => {
  const [isLoading, setLoading] = useState(false);

  const handleInitializeSubnet = async (prefix) => {
    setLoading(true);
    await initializeSubnet(prefix);
    setLoading(false);
  };

  return { handleInitializeSubnet, isLoading };
};
