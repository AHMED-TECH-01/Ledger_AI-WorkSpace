import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

interface LoginViewProps {
  onLogin: () => void;
  onGoToSignUp: () => void;
}

export default function LoginView({ onLogin, onGoToSignUp }: LoginViewProps) {
  const [email, setEmail] = useState('admin@kineticledger.com');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMsg('Please enter your email address');
      return;
    }
    setErrorMsg('');
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 850);
  };

  return (
    <div className="relative min-h-screen bg-[#131316] overflow-x-hidden flex flex-col justify-between" style={{
      backgroundImage: 'radial-gradient(circle at 50% 50%, #0d948815 0%, #131316 70%)'
    }}>
      {/* Visual Accents & Background Particles */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-20">
        <div className="absolute top-1/4 -left-12 w-64 h-64 bg-[#0d9488] rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-12 w-96 h-96 bg-[#8083ff] rounded-full blur-[160px]"></div>
      </div>

      {/* Floating Header */}
      <header className="relative w-full z-50">
        <div className="flex justify-between items-center h-16 px-6 max-w-7xl mx-auto">
          <div className="text-xl font-bold text-[#c0c1ff] tracking-tight flex items-center gap-2">
            <span className="material-symbols-outlined text-[#4edea3] text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance</span>
            FinTrust AI
          </div>
          <div 
            onClick={onLogin}
            className="text-xs font-semibold tracking-wider uppercase text-[#c7c4d7] cursor-pointer hover:text-[#4edea3] transition-colors"
          >
            Enter Demo Workspace
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center px-6 relative z-10 py-10">
        <motion.div 
          id="login-container"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="w-full max-w-[420px] bg-[#1b1b1e] border border-[#464554] rounded-xl p-8 shadow-2xl relative"
        >
          {/* subtle glow border effect */}
          <div className="absolute -inset-[1px] bg-gradient-to-r from-transparent via-[#0d9488]/30 to-transparent rounded-xl z-[-1]"></div>

          {/* Logo / Brand Anchor */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center p-3 rounded-lg bg-[#2a2a2d] mb-4">
              <span className="material-symbols-outlined text-[#4edea3] text-3xl">account_balance</span>
            </div>
            <h1 className="text-2xl font-bold text-[#e4e1e6] mb-1">Welcome Back</h1>
            <p className="text-xs text-[#c7c4d7] font-medium font-sans">Kinetic Ledger: Secure Institutional Intelligence</p>
          </div>

          {/* Form */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            {errorMsg && (
              <div className="p-3 bg-[#93000a]/20 border border-[#93000a]/40 text-[#ffdad6] text-xs rounded text-center">
                {errorMsg}
              </div>
            )}

            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold tracking-widest uppercase text-[#c7c4d7] block" htmlFor="email">
                Email Address
              </label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#908fa0] group-focus-within:text-[#4edea3] transition-colors">
                  mail
                </span>
                <input 
                  id="email"
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#0e0e11] border border-[#464554] rounded-lg py-2.5 pl-10 pr-4 text-[#e4e1e6] focus:outline-none focus:ring-1 focus:ring-[#4edea3] focus:border-[#4edea3] transition-all placeholder:text-[#908fa0]/50 text-sm font-sans"
                  placeholder="name@institution.com"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[11px] font-bold tracking-widest uppercase text-[#c7c4d7] block" htmlFor="password">
                  Password
                </label>
                <a href="#" className="text-[11px] font-bold text-[#4edea3] hover:underline" onClick={(e) => e.preventDefault()}>
                  Forgot password?
                </a>
              </div>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#908fa0] group-focus-within:text-[#4edea3] transition-colors">
                  lock
                </span>
                <input 
                  id="password"
                  type={showPassword ? 'text' : 'password'} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#0e0e11] border border-[#464554] rounded-lg py-2.5 pl-10 pr-10 text-[#e4e1e6] focus:outline-none focus:ring-1 focus:ring-[#4edea3] focus:border-[#4edea3] transition-all placeholder:text-[#908fa0]/50 text-sm font-sans"
                  placeholder="••••••••"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#908fa0] hover:text-[#e4e1e6] transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Sign In Button */}
            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#0d9488] hover:bg-[#0f766e] text-white font-semibold text-xs tracking-wider uppercase py-3 rounded-lg transition-all duration-200 active:scale-[0.98] shadow-lg shadow-[#0d9488]/20 flex items-center justify-center gap-2 cursor-pointer border-none"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={14} className="ml-1" />
                </>
              )}
            </button>

            {/* Divider */}
            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-[#464554]"></div>
              <span className="flex-shrink mx-4 text-[10px] font-bold tracking-widest text-[#908fa0] uppercase">
                OR CONTINUE WITH
              </span>
              <div className="flex-grow border-t border-[#464554]"></div>
            </div>

            {/* SSO Providers */}
            <div className="grid grid-cols-2 gap-4">
              <button 
                type="button"
                onClick={onLogin}
                className="flex items-center justify-center gap-2 bg-[#2a2a2d] border border-[#464554] hover:bg-[#353438] hover:border-[#908fa0] rounded-lg py-2.5 text-xs font-semibold text-[#e4e1e6] transition-all cursor-pointer"
              >
                <img 
                  alt="Google" 
                  className="w-4 h-4" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtBraFSh8Rc6ul2Q0iBVFQnUIkK1ge2jkiApBLMWPTf42qk3zsD1jiug1-SyshHrfUz1OoJpab9ItahstGLQihV7ZyPSG7VvjuzQzPlFuuHppCPLsA6qAQ8h7qgX_txDgcilhFlb5J4bVlknEeyUCdMmJUwmZRL1CBrjonfAlEMZ7xwA40geT8GdD1hHmDESpgJSIfCQPxAccv_QoNwgd9isK-7BCIUEjNLFHYVKHnTSDroIptxEeA-IJfR1H2N1ri8pYFV5CFD3dm" 
                />
                Google
              </button>
              <button 
                type="button"
                onClick={onLogin}
                className="flex items-center justify-center gap-2 bg-[#2a2a2d] border border-[#464554] hover:bg-[#353438] hover:border-[#908fa0] rounded-lg py-2.5 text-xs font-semibold text-[#e4e1e6] transition-all cursor-pointer"
              >
                <img 
                  alt="Microsoft" 
                  className="w-4 h-4" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuClbEIC923aOmfrp4SBvSzAuOQVwW7H7vdwjn2AxB9Z27JdewDggaC3GGJZKM0d4doFXUdqAc7bBC4rj8HwOcr_Oiw-oqyqSS2qlPTvunzhtKvcV1RRri7admP0_yIRdRy1YNFLqNbyNC2Z2u00OvkleB61HnOIJQpr81QYSxLqPi_6pWZyKMWFmONs8x9c1t7eINsNlnH2qxKmyK8DkDtshbJ8VFOe6BeHAezEnwt7WrHK1nXnonO7m_6RX06NLUVNtEVNm0y7jXVQ" 
                />
                Office 364
              </button>
            </div>
          </form>

          {/* Footer Link */}
          <div className="mt-8 text-center">
            <p className="text-xs text-[#c7c4d7]">
              Need assistance?{' '}
              <a href="#" className="font-semibold text-[#4edea3] hover:underline" onClick={(e) => { e.preventDefault(); alert("Support request simulated. Demo session defaults to active administrator access."); }}>
                Contact Administrator
              </a>
            </p>
            <p className="text-[11px] text-[#908fa0] mt-3">
              Don't have an enterprise account?{' '}
              <button 
                onClick={onGoToSignUp}
                className="font-bold text-[#c0c1ff] hover:text-[#4edea3] transition-colors focus:outline-none bg-transparent border-none p-0 cursor-pointer underline"
              >
                Create Account
              </button>
            </p>
          </div>
        </motion.div>
      </main>

      {/* Global Footer */}
      <footer className="relative w-full z-10">
        <div className="flex flex-col md:flex-row justify-between items-center py-6 px-6 max-w-7xl mx-auto border-t border-[#464554]/40 text-[10px] tracking-widest text-[#908fa0]">
          <div className="text-center md:text-left mb-3 md:mb-0">
            © 2026 FINTRUST AI. INSTITUTIONAL GRADE FINANCIAL INTELLIGENCE.
          </div>
          <div className="flex gap-6 justify-center">
            <a className="hover:text-[#c0c1ff] transition-colors" href="#" onClick={(e) => e.preventDefault()}>SECURITY</a>
            <a className="hover:text-[#c0c1ff] transition-colors" href="#" onClick={(e) => e.preventDefault()}>PRIVACY</a>
            <a className="hover:text-[#c0c1ff] transition-colors" href="#" onClick={(e) => e.preventDefault()}>COMPLIANCE</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
