import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Database,
  User,
  Shield,
  Eye,
  EyeOff,
  Bell,
  Save,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';

export default function Settings() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.user_metadata?.name || user?.email?.split('@')[0] || 'Operator');
  const [email] = useState(user?.email || 'operator@synthos.io');
  
  const [supabaseUrl, setSupabaseUrl] = useState(import.meta.env.VITE_SUPABASE_URL || 'https://xxxxxxxxxxxxxxxxxxxx.supabase.co');
  const [supabaseKey, setSupabaseKey] = useState(import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.xxxxxxxxxxxxxxxxxxxxxx');
  const [showKey, setShowKey] = useState(false);

  const [pollInterval, setPollInterval] = useState('5000');
  const [alertSound, setAlertSound] = useState(true);
  const [diagnosticAuto, setDiagnosticAuto] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
  };

  const handleSaveKeys = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header section */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">System Settings</h1>
        <p className="text-white/40 text-[13px] mt-0.5">Configure operational thresholds, cluster links, and operator profiles.</p>
      </div>

      {/* Success notification banner */}
      {success && (
        <div className="p-4 rounded-lg bg-[#52c41a]/15 border border-[#52c41a]/30 flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-[#52c41a]" />
          <span className="text-[13px] text-white/95 font-medium">Configuration updated and synchronized successfully.</span>
        </div>
      )}

      {/* Primary configuration columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Profile and System parameters */}
        <div className="space-y-6">
          
          {/* Operator Profile Card */}
          <div className="glassmorphic rounded-xl p-5 border border-white/[0.06] bg-white/[0.01]">
            <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-white/[0.04]">
              <User className="w-4.5 h-4.5 text-[#C0754D]" />
              <h3 className="text-[14px] font-bold text-white uppercase tracking-wider font-mono">Operator Configuration</h3>
            </div>
            
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-[11px] font-mono text-white/40 uppercase tracking-widest mb-2">
                  Operator Username
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-white/[0.08] bg-white/[0.02] text-white text-[13px] focus:outline-none focus:border-[#104C64] transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-white/40 uppercase tracking-widest mb-2">
                  Assigned Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  disabled
                  className="w-full px-4 py-2.5 rounded-lg border border-white/[0.08] bg-white/[0.01] text-white/40 text-[13px] focus:outline-none cursor-not-allowed"
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border border-white/[0.04] bg-white/[0.01]">
                <div className="flex items-center gap-2.5">
                  <Shield className="w-4 h-4 text-[#104C64]" />
                  <div>
                    <span className="text-[12px] font-medium text-white/80 block">Access Clearances</span>
                    <span className="text-[10px] text-white/30 font-mono">Operator Level: Command (SYS_OP)</span>
                  </div>
                </div>
                <span className="px-2 py-0.5 text-[9px] font-mono border border-[#C0754D]/50 text-[#C0754D] rounded-full uppercase">ROOT_CMD</span>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-[#104C64] hover:bg-[#155d7a] text-white font-medium rounded-lg text-[13px] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Commit Profile Changes
              </button>
            </form>
          </div>

          {/* Telemetry Polling Controls */}
          <div className="glassmorphic rounded-xl p-5 border border-white/[0.06] bg-white/[0.01]">
            <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-white/[0.04]">
              <Bell className="w-4.5 h-4.5 text-[#C0754D]" />
              <h3 className="text-[14px] font-bold text-white uppercase tracking-wider font-mono">Cluster Signals & Alerts</h3>
            </div>

            <div className="space-y-4 text-[13px]">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-white/80 font-medium block">Telemetry Polling Speed</span>
                  <span className="text-[11px] text-white/30 block">Interval to refresh sensor indicators.</span>
                </div>
                <select
                  value={pollInterval}
                  onChange={(e) => setPollInterval(e.target.value)}
                  className="px-3 py-1.5 rounded border border-white/[0.08] bg-[#0D1620] text-white text-[12px] focus:outline-none focus:border-[#104C64]"
                >
                  <option value="1000">1 Second</option>
                  <option value="5000">5 Seconds</option>
                  <option value="15000">15 Seconds</option>
                  <option value="30000">30 Seconds</option>
                </select>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/[0.04]">
                <div>
                  <span className="text-white/80 font-medium block">Sound Alert Signals</span>
                  <span className="text-[11px] text-white/30 block">Acoustic alert triggers on warning signals.</span>
                </div>
                <input
                  type="checkbox"
                  checked={alertSound}
                  onChange={(e) => setAlertSound(e.target.checked)}
                  className="w-4 h-4 accent-[#104C64] bg-[#0D1620] cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/[0.04]">
                <div>
                  <span className="text-white/80 font-medium block">Automatic Node Diagnostics</span>
                  <span className="text-[11px] text-white/30 block">Auto-ping offline nodes every 60 seconds.</span>
                </div>
                <input
                  type="checkbox"
                  checked={diagnosticAuto}
                  onChange={(e) => setDiagnosticAuto(e.target.checked)}
                  className="w-4 h-4 accent-[#104C64] bg-[#0D1620] cursor-pointer"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Database configuration column */}
        <div className="space-y-6">
          
          {/* Supabase connection parameters */}
          <div className="glassmorphic rounded-xl p-5 border border-white/[0.06] bg-white/[0.01]">
            <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-white/[0.04]">
              <Database className="w-4.5 h-4.5 text-[#C0754D]" />
              <h3 className="text-[14px] font-bold text-white uppercase tracking-wider font-mono">Live Database Integration</h3>
            </div>

            <div className="mb-4 p-4 rounded-lg bg-[#C0754D]/10 border border-[#C0754D]/35 flex gap-3 text-[13px] text-white/80 leading-relaxed">
              <AlertTriangle className="w-5 h-5 text-[#C0754D] shrink-0 mt-0.5" />
              <div>
                For persistent storage, provide your credentials. This configures the connection dynamically. Leave blank to continue using simulated data.
              </div>
            </div>

            <form onSubmit={handleSaveKeys} className="space-y-4">
              <div>
                <label className="block text-[11px] font-mono text-white/40 uppercase tracking-widest mb-2">
                  Supabase URL Endpoint
                </label>
                <input
                  type="text"
                  value={supabaseUrl}
                  onChange={(e) => setSupabaseUrl(e.target.value)}
                  placeholder="https://xxxxxxxx.supabase.co"
                  className="w-full px-4 py-2.5 rounded-lg border border-white/[0.08] bg-white/[0.02] text-white text-[13px] placeholder-white/20 focus:outline-none focus:border-[#104C64] transition-all"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-white/40 uppercase tracking-widest mb-2">
                  Supabase Anon Key
                </label>
                <div className="relative">
                  <input
                    type={showKey ? 'text' : 'password'}
                    value={supabaseKey}
                    onChange={(e) => setSupabaseKey(e.target.value)}
                    className="w-full pl-4 pr-10 py-2.5 rounded-lg border border-white/[0.08] bg-white/[0.02] text-white text-[13px] focus:outline-none focus:border-[#104C64] transition-all font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/45 hover:text-[#C8E1EB]"
                  >
                    {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-gradient-to-r from-[#104C64] to-[#C0754D] hover:from-[#155d7a] hover:to-[#ce7f55] text-white font-semibold rounded-lg text-[13px] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Synchronize Connection
              </button>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
}
