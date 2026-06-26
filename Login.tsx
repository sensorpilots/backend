import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { auth, googleProvider } from '../lib/firebase';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { Lock, Mail, ShieldAlert, Cpu, ArrowRight } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/dashboard');
    } catch (err: any) {
      let friendlyMessage = err.message || 'An unexpected error occurred.';
      if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        friendlyMessage = 'Invalid operational credentials. Please check your email and password.';
      }
      setErrorMsg(friendlyMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/dashboard');
    } catch (err: any) {
      if (err.code !== 'auth/popup-closed-by-user') {
        setErrorMsg(err.message || 'An unexpected Google authentication error occurred.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0D1620] flex items-center justify-center p-6 font-body relative overflow-hidden">
      {/* Visual Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#104C64]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-[#C0754D]/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Main card */}
      <div className="w-full max-w-[440px] z-10">
        <div className="glassmorphic rounded-2xl p-8 md:p-10 shadow-2xl relative">
          
          {/* Accent border highlight */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#104C64] via-[#C0754D] to-[#D59080] rounded-t-2xl" />

          {/* Logo / Title */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#104C64] to-[#202410] flex items-center justify-center border border-white/10 mb-4">
              <Cpu className="w-6 h-6 text-[#C0754D]" />
            </div>
            <h2 className="text-[26px] font-bold tracking-tight text-white font-heading">SYNTHOS LOGIN</h2>
            <p className="text-white/40 text-[12px] uppercase font-mono tracking-widest mt-1">
              Access Industrial Dashboard
            </p>
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="mb-6 p-4 rounded-lg bg-[#D59080]/15 border border-[#D59080]/30 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#D59080] shrink-0 mt-0.5" />
              <div className="text-[13px] text-white/80 leading-relaxed">{errorMsg}</div>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-[11px] font-mono text-white/40 uppercase tracking-widest mb-2">
                Operational Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. operator@synthos.io"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-white/[0.08] bg-white/[0.02] text-white text-[14px] placeholder-white/20 focus:outline-none focus:border-[#104C64]/70 focus:bg-white/[0.04] transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-[11px] font-mono text-white/40 uppercase tracking-widest">
                  Secure Password
                </label>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-white/[0.08] bg-white/[0.02] text-white text-[14px] placeholder-white/20 focus:outline-none focus:border-[#104C64]/70 focus:bg-white/[0.04] transition-all"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 py-3.5 px-5 rounded-lg bg-gradient-to-r from-[#104C64] to-[#C0754D] hover:from-[#155d7a] hover:to-[#ce7f55] text-white text-[14px] font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#104C64]/20 transition-all disabled:opacity-50 font-body"
            >
              {loading ? 'Verifying Coordinates...' : 'Establish Network Link'}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 my-5">
              <div className="h-[1px] flex-1 bg-white/[0.06]" />
              <span className="text-[10px] font-mono text-white/30 uppercase tracking-wider">OR</span>
              <div className="h-[1px] flex-1 bg-white/[0.06]" />
            </div>

            {/* Google Sign In Button */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full py-3 px-5 rounded-lg border border-white/[0.08] bg-white/[0.01] hover:bg-white/[0.04] text-white text-[13px] font-mono uppercase tracking-wider flex items-center justify-center gap-3 cursor-pointer transition-all disabled:opacity-50"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
              </svg>
              Google Auth Interface
            </button>
          </form>

          {/* Footer Info */}
          <div className="mt-8 pt-6 border-t border-white/[0.04] text-center">
            <span className="text-[13px] text-white/40">New deployment? </span>
            <Link
              to="/register"
              className="text-[13px] text-[#C0754D] hover:text-[#D59080] font-medium no-underline transition-colors"
            >
              Register Terminal ID
            </Link>
          </div>

        </div>

        {/* Back Link */}
        <div className="text-center mt-6">
          <a
            href="http://localhost:5173"
            className="text-[12px] font-mono text-white/25 hover:text-white/50 no-underline transition-colors"
          >
            ← Return to Landing Site
          </a>
        </div>
      </div>
    </div>
  );
}
