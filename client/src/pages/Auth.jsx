// AI Financial Twin - Auth.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { BrainCircuit, Mail, Lock, User, KeyRound, Chrome, ArrowRight, ShieldCheck } from 'lucide-react';

const Auth = () => {
  const { handleLogin, handleRegister } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const [isRegister, setIsRegister] = useState(searchParams.get('register') === 'true');
  const [isForgot, setIsForgot] = useState(false);
  const [isOtp, setIsOtp] = useState(false);
  
  // Input fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    setIsRegister(searchParams.get('register') === 'true');
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (isOtp) {
      if (otpCode.length === 6) {
        setSuccessMsg('Identity verified! Redirecting...');
        setTimeout(() => navigate('/dashboard'), 1000);
      } else {
        setErrorMsg('Invalid code format. Enter 6 digits.');
      }
      return;
    }

    if (isForgot) {
      if (!email) {
        setErrorMsg('Please enter your email.');
        return;
      }
      setSuccessMsg('OTP Code dispatched to your inbox.');
      setIsOtp(true);
      return;
    }

    if (isRegister) {
      if (!name || !email || !password) {
        setErrorMsg('Please fill in all inputs.');
        return;
      }
      const result = await handleRegister(name, email, password);
      if (result.success) {
        navigate('/dashboard');
      } else {
        setErrorMsg(result.message || 'Registration failed.');
      }
    } else {
      if (!email || !password) {
        setErrorMsg('Please enter credentials.');
        return;
      }
      const result = await handleLogin(email, password);
      if (result.success) {
        navigate('/dashboard');
      } else {
        setErrorMsg(result.message || 'Verification failed. Incorrect email or password.');
      }
    }
  };

  const loadDemoCredentials = () => {
    setEmail('demo@aether.ai');
    setPassword('password123');
    setErrorMsg('');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#07080d] flex items-center justify-center p-6 text-slate-700 dark:text-slate-200 transition-all">
      <div className="w-full max-w-md glass-panel p-8 bg-white/70 dark:bg-slate-950/40 shadow-2xl relative overflow-hidden border border-slate-200/50 dark:border-slate-800/40">
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-violet-600/10 rounded-full blur-2xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl" />

        {/* Brand */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center text-white mb-3 shadow-lg shadow-violet-500/20">
            <BrainCircuit className="w-6 h-6 animate-pulse" />
          </div>
          <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white leading-tight">
            AetherFinance
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {isForgot ? 'Secure Password Recovery' : isRegister ? 'Set up your AI financial vault' : 'Synchronize your financial assets'}
          </p>
        </div>

        {/* Form Error/Success message banner */}
        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-semibold text-center animate-shake">
            {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-semibold text-center">
            {successMsg}
          </div>
        )}

        {/* Main form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isForgot && !isOtp && isRegister && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Shiva Prasad"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="glass-input pl-10"
                />
              </div>
            </div>
          )}

          {!isOtp && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="e.g. name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="glass-input pl-10"
                />
              </div>
            </div>
          )}

          {!isForgot && !isOtp && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="glass-input pl-10"
                />
              </div>
            </div>
          )}

          {isOtp && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">OTP Security Token</label>
              <div className="relative">
                <ShieldCheck className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  required
                  maxLength="6"
                  placeholder="Enter 6-digit code"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  className="glass-input pl-10 tracking-widest text-center text-lg font-bold"
                />
              </div>
              <p className="text-[10px] text-slate-400 text-center">Type any 6 digits for local sandbox testing.</p>
            </div>
          )}

          {/* Remember Me / Forgot Password switches */}
          {!isForgot && !isOtp && (
            <div className="flex items-center justify-between text-xs pt-1.5">
              <label className="flex items-center gap-2 font-semibold text-slate-500 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded bg-slate-100 border-slate-300 dark:bg-slate-900 dark:border-slate-800 text-violet-600 focus:ring-0 cursor-pointer"
                />
                Remember Me
              </label>
              <button
                type="button"
                onClick={() => setIsForgot(true)}
                className="font-bold text-violet-500 hover:text-violet-400"
              >
                Forgot Password?
              </button>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full glow-btn flex items-center justify-center gap-2 mt-4"
          >
            <span>{isOtp ? 'Verify OTP Token' : isForgot ? 'Request Reset Code' : isRegister ? 'Initialize Vault' : 'Sync Vault Credentials'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Auth Mode Toggle Link */}
        <div className="text-center mt-6 text-xs text-slate-400">
          {isForgot || isOtp ? (
            <button
              onClick={() => { setIsForgot(false); setIsOtp(false); }}
              className="font-bold text-violet-500 hover:text-violet-400"
            >
              Back to Sign In
            </button>
          ) : isRegister ? (
            <span>
              Already synchronized?{' '}
              <button
                onClick={() => setIsRegister(false)}
                className="font-bold text-violet-500 hover:text-violet-400"
              >
                Sign In
              </button>
            </span>
          ) : (
            <span>
              New to AetherFinance?{' '}
              <button
                onClick={() => setIsRegister(true)}
                className="font-bold text-violet-500 hover:text-violet-400"
              >
                Create Account
              </button>
            </span>
          )}
        </div>

        {/* Separator */}
        {!isForgot && !isOtp && (
          <>
            <div className="flex items-center my-6">
              <div className="flex-1 border-t border-slate-200/50 dark:border-slate-800/60" />
              <span className="px-3 text-[10px] uppercase font-bold text-slate-400">Or Demo Credentials</span>
              <div className="flex-1 border-t border-slate-200/50 dark:border-slate-800/60" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Google Button UI */}
              <button
                type="button"
                onClick={() => {
                  setEmail('google.auth@aether.ai');
                  setName('Google Account');
                  setSuccessMsg('Google Login success! Loading dashboard...');
                  setTimeout(() => handleLogin('demo@aether.ai', 'password123').then(() => navigate('/dashboard')), 800);
                }}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-xs font-semibold hover:border-violet-500/20 transition-all duration-300"
              >
                <Chrome className="w-4 h-4 text-rose-500" />
                Google
              </button>

              {/* Instant Demo Inject Button */}
              <button
                type="button"
                onClick={loadDemoCredentials}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-xs font-semibold hover:border-violet-500/20 text-violet-500 transition-all duration-300"
              >
                <KeyRound className="w-4 h-4" />
                Autofill Demo
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default Auth;
