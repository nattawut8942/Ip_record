import { create } from 'zustand';

export const useAppStore = create((set) => ({
  activeTab:    'dashboard',
  searchTerm:   '',
  filterType:   'All',
  filterSubnet: 'All',
  isScanning:   false,

  setActiveTab:    (tab)    => set({ activeTab: tab }),
  setSearchTerm:   (term)   => set({ searchTerm: term }),
  setFilterType:   (type)   => set({ filterType: type }),
  setFilterSubnet: (subnet) => set({ filterSubnet: subnet }),
  setIsScanning:   (v)      => set({ isScanning: v }),
}));
