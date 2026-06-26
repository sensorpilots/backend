import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  Cpu,
  Power,
  Plus,
  Compass,
  AlertOctagon,
  CheckCircle,
  HelpCircle
} from 'lucide-react';

interface Device {
  id: string;
  name: string;
  type: string;
  status: 'active' | 'warning' | 'offline';
  ip: string;
  measurement: string;
  lastUpdated: string;
}

const initialDevices: Device[] = [
  { id: 'dev-01', name: 'Temp Sensor Node A', type: 'Temperature', status: 'active', ip: '192.168.1.101', measurement: '42.4 °C', lastUpdated: 'Just now' },
  { id: 'dev-02', name: 'Vibration Gauge Node B', type: 'Vibration', status: 'active', ip: '192.168.1.102', measurement: '1.4 G', lastUpdated: '1 min ago' },
  { id: 'dev-03', name: 'High-Temp Sensor Node C', type: 'Temperature', status: 'warning', ip: '192.168.1.103', measurement: '58.9 °C', lastUpdated: '10 mins ago' },
  { id: 'dev-04', name: 'Flow Gauge Node D', type: 'Pressure', status: 'offline', ip: '192.168.1.104', measurement: '0.0 Bar', lastUpdated: '1 day ago' },
  { id: 'dev-05', name: 'Barometric Sensor Node E', type: 'Pressure', status: 'active', ip: '192.168.1.105', measurement: '1.01 Bar', lastUpdated: '5 mins ago' },
];

export default function Devices() {
  const [devices, setDevices] = useState<Device[]>(initialDevices);
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newType, setNewType] = useState('Temperature');

  // Toggle active / offline
  const toggleDevice = (id: string) => {
    setDevices(
      devices.map((d) => {
        if (d.id === id) {
          const nextStatus = d.status === 'offline' ? 'active' : 'offline';
          return {
            ...d,
            status: nextStatus,
            measurement: nextStatus === 'offline' ? '0.0' : d.measurement,
            lastUpdated: 'Just now',
          };
        }
        return d;
      })
    );
  };

  const handleAddDevice = (e: FormEvent) => {
    e.preventDefault();
    if (!newName) return;
    const randomIpSuffix = Math.floor(Math.random() * 150) + 106;
    const newDevice: Device = {
      id: `dev-0${devices.length + 1}`,
      name: newName,
      type: newType,
      status: 'active',
      ip: `192.168.1.${randomIpSuffix}`,
      measurement: newType === 'Temperature' ? '25.0 °C' : newType === 'Vibration' ? '0.2 G' : '1.0 Bar',
      lastUpdated: 'Just now',
    };
    setDevices([...devices, newDevice]);
    setNewName('');
    setIsAdding(false);
  };

  const getStatusIcon = (status: Device['status']) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-4 h-4 text-[#52c41a]" />;
      case 'warning':
        return <AlertOctagon className="w-4 h-4 text-[#C0754D]" />;
      case 'offline':
        return <Power className="w-4 h-4 text-white/20" />;
      default:
        return <HelpCircle className="w-4 h-4 text-white/40" />;
    }
  };

  const getStatusClass = (status: Device['status']) => {
    switch (status) {
      case 'active':
        return 'bg-[#52c41a]/10 border-[#52c41a]/30 text-[#52c41a]';
      case 'warning':
        return 'bg-[#C0754D]/10 border-[#C0754D]/30 text-[#C0754D]';
      case 'offline':
        return 'bg-white/[0.02] border-white/[0.08] text-white/30';
      default:
        return 'bg-white/5 border-white/10 text-white/50';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">System Node Directory</h1>
          <p className="text-white/40 text-[13px] mt-0.5">List of deployed physical sensor clusters, status checks, and connections.</p>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center justify-center gap-2 px-4 py-2 text-[13px] font-semibold bg-gradient-to-r from-[#104C64] to-[#C0754D] hover:from-[#155d7a] hover:to-[#ce7f55] text-white rounded-lg transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Provision Node
        </button>
      </div>

      {/* Add Device Modal/Overlay Panel */}
      {isAdding && (
        <div className="glassmorphic rounded-xl p-6 border border-white/[0.06] bg-white/[0.02]">
          <h3 className="text-lg font-bold text-white mb-4">Provision New Sensor Node</h3>
          <form onSubmit={handleAddDevice} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-[11px] font-mono text-white/40 uppercase tracking-wider mb-2">
                Node Label
              </label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Moisture Probe Node F"
                className="w-full px-4 py-2.5 rounded-lg border border-white/[0.08] bg-white/[0.02] text-white text-[13px] placeholder-white/20 focus:outline-none focus:border-[#104C64] transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-white/40 uppercase tracking-wider mb-2">
                Sensor Category
              </label>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-white/[0.08] bg-[#0D1620] text-white text-[13px] focus:outline-none focus:border-[#104C64] transition-all"
              >
                <option value="Temperature">Temperature Probe</option>
                <option value="Vibration">Vibration Gauge</option>
                <option value="Pressure">Pressure Gauge</option>
              </select>
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 py-2.5 px-4 bg-[#104C64] hover:bg-[#155d7a] text-white font-medium rounded-lg text-[13px] transition-colors cursor-pointer"
              >
                Register
              </button>
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="py-2.5 px-4 border border-white/[0.08] hover:bg-white/[0.02] text-white/80 rounded-lg text-[13px] transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Grid of Devices */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {devices.map((device) => (
          <div
            key={device.id}
            className={`
              glassmorphic rounded-xl border p-5 flex flex-col justify-between min-h-[190px] transition-all duration-300
              ${device.status === 'offline' ? 'opacity-65 border-white/[0.04]' : 'border-white/[0.08] hover:border-[#104C64]/40'}
            `}
          >
            <div>
              {/* Top info and status badge */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                    device.status === 'active' ? 'bg-[#104C64]/10 border-[#104C64]/30 text-[#C8E1EB]' : 'bg-white/[0.02] border-white/[0.08] text-white/30'
                  }`}>
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-[14px] font-bold text-white leading-tight font-heading">{device.name}</h3>
                    <span className="text-[11px] font-mono text-white/30 uppercase tracking-wider">{device.type}</span>
                  </div>
                </div>
                
                <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-mono tracking-wider uppercase ${getStatusClass(device.status)}`}>
                  {getStatusIcon(device.status)}
                  {device.status}
                </span>
              </div>

              {/* Value and Measurement info */}
              <div className="mt-5">
                <div className="flex justify-between items-baseline">
                  <span className="text-[12px] font-mono text-white/30">Measurement Log</span>
                  <span className="text-xl font-bold font-heading text-white">{device.measurement}</span>
                </div>
              </div>
            </div>

            {/* Diagnostics and Action Footer */}
            <div className="mt-6 pt-4 border-t border-white/[0.04] flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/35">IP: {device.ip}</span>
              <div className="flex items-center gap-3">
                {device.status !== 'offline' && (
                  <button className="flex items-center gap-1 text-[#C0754D] hover:text-[#D59080] transition-colors cursor-pointer">
                    <Compass className="w-3.5 h-3.5" />
                    Calibrate
                  </button>
                )}
                <button
                  onClick={() => toggleDevice(device.id)}
                  className={`flex items-center gap-1 cursor-pointer transition-colors ${
                    device.status === 'offline' ? 'text-[#52c41a] hover:text-[#73d13d]' : 'text-white/30 hover:text-[#D59080]'
                  }`}
                >
                  <Power className="w-3.5 h-3.5" />
                  {device.status === 'offline' ? 'Enable' : 'Disable'}
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
