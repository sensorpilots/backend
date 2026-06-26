import {
  TrendingUp,
  Cpu,
  AlertTriangle,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Database,
  RefreshCw
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

// Mock data for Recharts
const telemetryData = [
  { time: '08:00', temp: 42, vibration: 1.2, power: 220 },
  { time: '09:00', temp: 45, vibration: 1.5, power: 225 },
  { time: '10:00', temp: 52, vibration: 2.1, power: 240 },
  { time: '11:00', temp: 48, vibration: 1.8, power: 230 },
  { time: '12:00', temp: 46, vibration: 1.4, power: 228 },
  { time: '13:00', temp: 58, vibration: 2.8, power: 250 },
  { time: '14:00', temp: 50, vibration: 1.9, power: 235 },
];

const bandwidthData = [
  { name: 'Node A', throughput: 450 },
  { name: 'Node B', throughput: 380 },
  { name: 'Node C', throughput: 590 },
  { name: 'Node D', throughput: 280 },
  { name: 'Node E', throughput: 410 },
];

const mockAlerts = [
  { id: '1', node: 'Node C', msg: 'Vibration threshold exceeded (2.8G)', time: '10 mins ago', type: 'critical' },
  { id: '2', node: 'Node A', msg: 'System calibration sync completed', time: '25 mins ago', type: 'info' },
  { id: '3', node: 'Node D', msg: 'Connection latency spike (140ms)', time: '1 hr ago', type: 'warning' },
  { id: '4', node: 'Node B', msg: 'Recalibrating light sensor offsets', time: '2 hrs ago', type: 'info' },
];

export default function DashboardOverview() {
  return (
    <div className="space-y-6">
      
      {/* Page Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">System Status Control</h1>
          <p className="text-white/40 text-[13px] mt-0.5">Real-time telemetric feeds and cluster nodes health metrics.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 text-[12px] font-mono border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05] text-white/80 rounded-lg transition-colors cursor-pointer">
          <RefreshCw className="w-3.5 h-3.5" />
          Poll Cluster State
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1 */}
        <div className="glassmorphic rounded-xl p-5 border border-white/[0.06] bg-white/[0.01]">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-mono tracking-wider text-white/40 uppercase">Active Nodes</span>
            <div className="w-8 h-8 rounded-lg bg-[#104C64]/20 border border-[#104C64]/40 flex items-center justify-center">
              <Cpu className="w-4 h-4 text-[#C8E1EB]" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-bold text-white font-heading">14 / 16</h3>
            <div className="flex items-center gap-1 mt-1 text-[11px] text-[#52c41a]">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Normal operational limits</span>
            </div>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="glassmorphic rounded-xl p-5 border border-white/[0.06] bg-white/[0.01]">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-mono tracking-wider text-white/40 uppercase">Cluster Throughput</span>
            <div className="w-8 h-8 rounded-lg bg-[#C0754D]/10 border border-[#C0754D]/40 flex items-center justify-center">
              <Database className="w-4 h-4 text-[#C0754D]" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-bold text-white font-heading">2,481 p/s</h3>
            <div className="flex items-center gap-1 mt-1 text-[11px] text-[#52c41a]">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>+12.4% traffic spike</span>
            </div>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="glassmorphic rounded-xl p-5 border border-white/[0.06] bg-white/[0.01]">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-mono tracking-wider text-white/40 uppercase">Active Warnings</span>
            <div className="w-8 h-8 rounded-lg bg-[#D59080]/15 border border-[#D59080]/40 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-[#D59080]" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-bold text-white font-heading">2 Critical</h3>
            <div className="flex items-center gap-1 mt-1 text-[11px] text-[#D59080]">
              <Activity className="w-3.5 h-3.5" />
              <span>Needs immediate response</span>
            </div>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="glassmorphic rounded-xl p-5 border border-white/[0.06] bg-white/[0.01]">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-mono tracking-wider text-white/40 uppercase">Calibration Health</span>
            <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center">
              <Activity className="w-4 h-4 text-white/60" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-bold text-white font-heading">98.4%</h3>
            <div className="flex items-center gap-1 mt-1 text-[11px] text-white/30">
              <ArrowDownRight className="w-3.5 h-3.5 text-white/30" />
              <span>Stable since calibration</span>
            </div>
          </div>
        </div>

      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Line Chart - 2 Columns */}
        <div className="glassmorphic rounded-xl p-5 border border-white/[0.06] bg-white/[0.01] lg:col-span-2 flex flex-col min-h-[360px]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-[14px] font-bold text-white uppercase tracking-wider font-mono">Sensors Telemetry Stream</h4>
              <p className="text-[11px] text-white/40 mt-0.5">Plotting temperature (°C) and vibration index (G) over hours.</p>
            </div>
          </div>
          
          <div className="flex-1 w-full text-xs">
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={telemetryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" tickLine={false} />
                <YAxis stroke="rgba(255,255,255,0.3)" tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0D1620',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    color: '#FFF',
                  }}
                />
                <Legend wrapperStyle={{ paddingTop: 10 }} />
                <Line
                  type="monotone"
                  dataKey="temp"
                  name="Temperature (°C)"
                  stroke="#C0754D"
                  strokeWidth={2}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="vibration"
                  name="Vibration Index"
                  stroke="#104C64"
                  strokeWidth={2}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Small Area Chart - 1 Column */}
        <div className="glassmorphic rounded-xl p-5 border border-white/[0.06] bg-white/[0.01] flex flex-col min-h-[360px]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-[14px] font-bold text-white uppercase tracking-wider font-mono">Node Throughput</h4>
              <p className="text-[11px] text-white/40 mt-0.5">Distribution of telemetry throughput across cluster nodes.</p>
            </div>
          </div>

          <div className="flex-1 w-full text-xs">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={bandwidthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" tickLine={false} />
                <YAxis stroke="rgba(255,255,255,0.3)" tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0D1620',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    color: '#FFF',
                  }}
                />
                <Bar dataKey="throughput" name="MB/s" fill="rgba(16, 76, 100, 0.6)" stroke="#104C64" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Log Feed & Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Event Logs panel */}
        <div className="glassmorphic rounded-xl p-5 border border-white/[0.06] bg-white/[0.01]">
          <div className="mb-4">
            <h4 className="text-[14px] font-bold text-white uppercase tracking-wider font-mono">Telemetry Event Logs</h4>
            <p className="text-[11px] text-white/40 mt-0.5">Recent system interrupts and operational actions.</p>
          </div>
          <div className="space-y-3">
            {mockAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-center justify-between p-3 rounded-lg border border-white/[0.04] bg-white/[0.01]"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2 h-2 rounded-full shrink-0
                      ${alert.type === 'critical' ? 'bg-[#D59080] animate-pulse' : ''}
                      ${alert.type === 'warning' ? 'bg-[#C0754D]' : ''}
                      ${alert.type === 'info' ? 'bg-[#104C64]' : ''}
                    `}
                  />
                  <div>
                    <p className="text-[13px] text-white/80 font-medium leading-tight">{alert.msg}</p>
                    <span className="text-[10px] text-white/30 font-mono mt-0.5 block">{alert.node}</span>
                  </div>
                </div>
                <span className="text-[11px] text-white/30 shrink-0 font-mono">{alert.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Diagnostics Panel */}
        <div className="glassmorphic rounded-xl p-5 border border-white/[0.06] bg-white/[0.01] flex flex-col justify-between">
          <div>
            <div className="mb-4">
              <h4 className="text-[14px] font-bold text-white uppercase tracking-wider font-mono">Cluster Diagnostics</h4>
              <p className="text-[11px] text-white/40 mt-0.5">Calibration diagnostics and active device parameters.</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-[12px] font-mono mb-1.5">
                  <span className="text-white/60">Core Temperature Threshold</span>
                  <span className="text-white/90">62°C / 80°C</span>
                </div>
                <div className="w-full h-1.5 bg-white/[0.04] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#104C64] to-[#C0754D] rounded-full" style={{ width: '77.5%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[12px] font-mono mb-1.5">
                  <span className="text-white/60">Vibration Amplitude Offset</span>
                  <span className="text-white/90">0.45 G / 2.0 G</span>
                </div>
                <div className="w-full h-1.5 bg-white/[0.04] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#104C64] to-[#104C64] rounded-full" style={{ width: '22.5%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[12px] font-mono mb-1.5">
                  <span className="text-white/60">Internal Control Deck Sync</span>
                  <span className="text-white/90">Online</span>
                </div>
                <div className="w-full h-1.5 bg-white/[0.04] rounded-full overflow-hidden">
                  <div className="h-full bg-[#52c41a] rounded-full" style={{ width: '100%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/[0.04] flex items-center justify-between text-[12px] text-white/40">
            <span>Control Deck Version: 1.0.0</span>
            <span>Uptime: 45h 12m</span>
          </div>

        </div>

      </div>

    </div>
  );
}
