import {
  Monitor, Cpu, Smartphone, Wifi, Laptop, Tablet as TabletIcon,
  Layers, Bot
} from 'lucide-react';

export const DEVICE_TYPES = [
  { id: 'Computer',     icon: Monitor,    color: 'text-blue-600',   bg: 'bg-blue-50' },
  { id: 'Mini PC',      icon: Cpu,        color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { id: 'HandHeld',     icon: Smartphone, color: 'text-emerald-600',bg: 'bg-emerald-50' },
  { id: 'Access Point', icon: Wifi,       color: 'text-orange-600', bg: 'bg-orange-50' },
  { id: 'Notebook',     icon: Laptop,     color: 'text-sky-600',    bg: 'bg-sky-50' },
  { id: 'Tablet',       icon: TabletIcon, color: 'text-pink-600',   bg: 'bg-pink-50' },
  { id: 'Switch',       icon: Layers,     color: 'text-slate-600',  bg: 'bg-slate-50' },
  { id: 'AGV',          icon: Bot,        color: 'text-yellow-600', bg: 'bg-yellow-50' },
];

export const getTypeInfo = (typeName) =>
  DEVICE_TYPES.find((t) => t.id === typeName) || DEVICE_TYPES[0];
