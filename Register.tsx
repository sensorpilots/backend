import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { auth } from '../lib/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { Lock, Mail, ShieldAlert, Cpu, ArrowRight, User } from 'lucide-react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
      setErrorMsg('Please complete all form credentials.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // Update display name
      if (userCredential.user) {
        await updateProfile(userCredential.user, {
          displayName: name
        });
      }

      setSuccessMsg('Terminal registration successful! Establishing link...');
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (err: any) {
      let friendlyMsg = err.message || 'An unexpected registration error occurred.';
      if (err.code === 'auth/email-already-in-use') {
        friendlyMsg = 'This operational email is already registered. Please login or use a different email.';
      } else if (err.code === 'auth/invalid-email') {
        friendlyMsg = 'The email address is invalid.';
      } else if (err.code === 'auth/weak-password') {
        friendlyMsg = 'The password is too weak. Please use a stronger password.';
      }
      setErrorMsg(friendlyMsg);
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
            <h2 className="text-[26px] font-bold tracking-tight text-white font-heading">SYNTHOS REGISTER</h2>
            <p className="text-white/40 text-[12px] uppercase font-mono tracking-widest mt-1">
              Initialize New Operator Account
            </p>
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="mb-6 p-4 rounded-lg bg-[#D59080]/15 border border-[#D59080]/30 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#D59080] shrink-0 mt-0.5" />
              <div className="text-[13px] text-white/80 leading-relaxed">{errorMsg}</div>
            </div>
          )}

          {/* Success Message */}
          {successMsg && (
            <div className="mb-6 p-4 rounded-lg bg-[#104C64]/20 border border-[#104C64]/50 flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-[#52c41a] animate-pulse mt-2 shrink-0" />
              <div className="text-[13px] text-white/90 leading-relaxed">{successMsg}</div>
            </div>
          )}

          {/* Register Form */}
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono text-white/40 uppercase tracking-widest mb-1.5">
                Operator Username
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. FlightCommander"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-white/[0.08] bg-white/[0.02] text-white text-[14px] placeholder-white/20 focus:outline-none focus:border-[#104C64]/70 focus:bg-white/[0.04] transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono text-white/40 uppercase tracking-widest mb-1.5">
                Operator Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. commander@synthos.io"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-white/[0.08] bg-white/[0.02] text-white text-[14px] placeholder-white/20 focus:outline-none focus:border-[#104C64]/70 focus:bg-white/[0.04] transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono text-white/40 uppercase tracking-widest mb-1.5">
                Access Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-white/[0.08] bg-white/[0.02] text-white text-[14px] placeholder-white/20 focus:outline-none focus:border-[#104C64]/70 focus:bg-white/[0.04] transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono text-white/40 uppercase tracking-widest mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-white/[0.08] bg-white/[0.02] text-white text-[14px] placeholder-white/20 focus:outline-none focus:border-[#104C64]/70 focus:bg-white/[0.04] transition-all"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 py-3.5 px-5 rounded-lg bg-gradient-to-r from-[#104C64] to-[#C0754D] hover:from-[#155d7a] hover:to-[#ce7f55] text-white text-[14px] font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#104C64]/20 transition-all disabled:opacity-50"
            >
              {loading ? 'Initializing Core...' : 'Provision Operator'}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          {/* Footer Info */}
          <div className="mt-8 pt-6 border-t border-white/[0.04] text-center">
            <span className="text-[13px] text-white/40">Already provisioned? </span>
            <Link
              to="/login"
              className="text-[13px] text-[#C0754D] hover:text-[#D59080] font-medium no-underline transition-colors"
            >
              Enter Control Deck
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
