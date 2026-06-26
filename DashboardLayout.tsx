import { useState } from 'react';
import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Cpu,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  User as UserIcon,
  Shield,
  Activity
} from 'lucide-react';

export default function DashboardLayout() {
  const { user, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { label: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Devices', path: '/dashboard/devices', icon: Cpu },
    { label: 'Settings', path: '/dashboard/settings', icon: Settings },
  ];

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  const isActive = (path: string) => {
    if (path === '/dashboard') {
      return location.pathname === '/dashboard';
    }
    return location.pathname.startsWith(path);
  };

  const userDisplayName = user?.user_metadata?.name || user?.email?.split('@')[0] || 'Operator';

  return (
    <div className="min-h-screen bg-[#0D1620] text-[#F5F7FA] flex flex-col font-body">
      {/* Mobile Top Navbar */}
      <header className="lg:hidden flex items-center justify-between px-6 py-4 bg-[#0B1820]/90 border-b border-white/[0.06] backdrop-blur-md sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-[#C0754D]" />
          <span className="font-mono text-[12px] tracking-[0.1em] text-white/80">SYNTHOS // ADMIN</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="relative p-1.5 text-white/50 hover:text-white/80 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#D59080] rounded-full" />
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-1 text-white/60 hover:text-white/80 focus:outline-none"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      <div className="flex flex-1 relative">
        {/* Sidebar Container */}
        <aside
          className={`
            fixed inset-y-0 left-0 z-50 w-64 bg-[#0B1820] border-r border-white/[0.06] flex flex-col transition-transform duration-300 ease-in-out lg:static lg:translate-x-0
            ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
          `}
        >
          {/* Logo Section */}
          <div className="hidden lg:flex items-center gap-2.5 px-6 py-6 border-b border-white/[0.04]">
            <Activity className="w-5 h-5 text-[#C0754D] animate-pulse" />
            <span className="font-mono text-[13px] tracking-[0.12em] text-white/90">SYNTHOS // SYSTEM</span>
          </div>

          {/* User Profile Card */}
          <div className="p-4 mx-4 mt-6 rounded-xl border border-white/[0.06] bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#104C64]/30 border border-[#104C64]/50 flex items-center justify-center text-white/80">
                <UserIcon className="w-5 h-5" />
              </div>
              <div className="overflow-hidden">
                <p className="text-[14px] font-semibold text-white/95 truncate">{userDisplayName}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <Shield className="w-3 h-3 text-[#C0754D]" />
                  <span className="text-[10px] text-white/40 tracking-wider uppercase font-mono">SYS_OP</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-4 mt-8 space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg text-[13px] transition-all duration-300 font-medium no-underline
                    ${
                      active
                        ? 'bg-[rgba(16,76,100,0.25)] text-[#C8E1EB] border border-[rgba(16,76,100,0.45)]'
                        : 'text-white/45 hover:text-white/80 hover:bg-white/[0.02]'
                    }
                  `}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-[#C0754D]' : ''}`} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Bottom Session Action */}
          <div className="p-4 border-t border-white/[0.04]">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[13px] text-white/45 hover:text-[#D59080] hover:bg-white/[0.02] transition-all duration-300 font-medium cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Disconnect
            </button>
          </div>
        </aside>

        {/* Mobile Sidebar Overlay */}
        {mobileOpen && (
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-45 lg:hidden"
          />
        )}

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-w-0 bg-[#0D1620]">
          {/* Header for Desktop */}
          <header className="hidden lg:flex items-center justify-between px-8 py-5 border-b border-white/[0.04] bg-[#0D1620]">
            <div>
              <span className="text-[12px] text-white/30 font-mono tracking-widest uppercase">
                Console Console /{' '}
                <span className="text-white/60">
                  {location.pathname.split('/').pop() || 'Overview'}
                </span>
              </span>
            </div>
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/[0.04] bg-white/[0.01]">
                <span className="w-2 h-2 rounded-full bg-[#52c41a] animate-pulse" />
                <span className="text-[11px] font-mono text-white/50 uppercase tracking-wider">
                  Network Link Active
                </span>
              </div>
              <button className="relative p-1.5 text-white/40 hover:text-[#C8E1EB] transition-colors">
                <Bell className="w-4.5 h-4.5" />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#D59080] rounded-full" />
              </button>
            </div>
          </header>

          {/* Child Page Rendering Area */}
          <div className="flex-1 p-6 md:p-8 overflow-y-auto max-w-7xl w-full mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
