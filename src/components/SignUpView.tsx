import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Gavel, Brain, Shield, ChevronDown } from 'lucide-react';

interface SignUpViewProps {
  onSignUp: () => void;
  onGoToLogin: () => void;
}

export default function SignUpView({ onSignUp, onGoToLogin }: SignUpViewProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onSignUp();
    }, 850);
  };

  return (
    <div className="min-h-screen bg-[#131316] text-[#e4e1e6] flex flex-col md:flex-row overflow-hidden font-sans">
      
      {/* Left Side: Brand Panel */}
      <section className="relative w-full md:w-1/2 flex items-center justify-center p-6 lg:p-16 xl:p-24 overflow-hidden border-b md:border-b-0 md:border-r border-[#464554]/40 bg-[#131316]">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#0d9488]/20 blur-[120px] rounded-full animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#8083ff]/10 blur-[120px] rounded-full"></div>
        </div>

        <div className="relative z-10 w-full max-w-lg">
          <div className="mb-10">
            <div className="flex items-center gap-2.5 mb-6">
              <span className="material-symbols-outlined text-[#0d9488] text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance</span>
              <span className="text-xl font-bold text-[#e4e1e6] tracking-tight">Kinetic Ledger</span>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-[#e4e1e6] mb-4 tracking-tight leading-[1.15]">
              The backbone for <span className="text-[#0d9488]">high-velocity</span> finance
            </h1>
            
            <p className="text-body-sm text-[#c7c4d7] max-w-md font-sans">
              Join the world's leading institutional platforms using Kinetic Ledger to orchestrate complex financial workflows at scale.
            </p>
          </div>

          {/* Feature Cards Stack */}
          <div className="space-y-4">
            {/* Feature: Compliance */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="bg-[#1f1f22]/60 hover:bg-[#1f1f22]/90 border border-[#464554]/40 p-5 rounded-xl flex gap-4 items-start group hover:border-[#0d9488]/50 transition-all duration-300 backdrop-blur-md"
            >
              <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded bg-[#0d9488]/10 text-[#0d9488]">
                <Gavel size={20} />
              </div>
              <div>
                <h3 className="text-[15px] font-bold text-[#e4e1e6] mb-1">Compliance</h3>
                <p className="text-xs text-[#c7c4d7]">
                  Automated regulatory adherence protocols baked into every transaction ledger.
                </p>
              </div>
            </motion.div>

            {/* Feature: Intelligence */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="bg-[#1f1f22]/60 hover:bg-[#1f1f22]/90 border border-[#464554]/40 p-5 rounded-xl flex gap-4 items-start group hover:border-[#0d9488]/50 transition-all duration-300 backdrop-blur-md"
            >
              <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded bg-[#0d9488]/10 text-[#0d9488]">
                <Brain size={20} />
              </div>
              <div>
                <h3 className="text-[15px] font-bold text-[#e4e1e6] mb-1">Intelligence</h3>
                <p className="text-xs text-[#c7c4d7]">
                  AI-driven anomaly detection and predictive liquidity forecasting in real-time.
                </p>
              </div>
            </motion.div>

            {/* Feature: Integrity */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="bg-[#1f1f22]/60 hover:bg-[#1f1f22]/90 border border-[#464554]/40 p-5 rounded-xl flex gap-4 items-start group hover:border-[#0d9488]/50 transition-all duration-300 backdrop-blur-md"
            >
              <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded bg-[#0d9488]/10 text-[#0d9488]">
                <Shield size={20} />
              </div>
              <div>
                <h3 className="text-[15px] font-bold text-[#e4e1e6] mb-1">Integrity</h3>
                <p className="text-xs text-[#c7c4d7]">
                  Immutable cryptographic proof for end-to-end auditability across the entire lifecycle.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Right Side: Registration Form */}
      <section className="w-full md:w-1/2 bg-[#131316] flex items-center justify-center p-6 lg:p-16 xl:p-24">
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="w-full max-w-md"
        >
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#e4e1e6] mb-1">Create your account</h2>
            <p className="text-xs text-[#c7c4d7]">
              Already have an account?{' '}
              <button 
                onClick={onGoToLogin} 
                className="text-[#0d9488] font-semibold hover:underline bg-transparent border-none p-0 cursor-pointer"
              >
                Log in
              </button>
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Full Name */}
            <div className="space-y-1">
              <label htmlFor="full_name" className="text-[10px] font-bold tracking-widest uppercase text-[#c7c4d7] block">
                Full Name
              </label>
              <input 
                type="text" 
                id="full_name" 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Johnathan Doe" 
                required
                className="w-full bg-[#1b1b1e] border border-[#464554] text-[#e4e1e6] rounded-lg focus:ring-1 focus:ring-[#0d9488] focus:border-[#0d9488] transition-all px-4 py-2.5 text-sm outline-none font-sans"
              />
            </div>

            {/* Work Email */}
            <div className="space-y-1">
              <label htmlFor="work_email" className="text-[10px] font-bold tracking-widest uppercase text-[#c7c4d7] block">
                Work Email
              </label>
              <input 
                type="email" 
                id="work_email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="j.doe@company.com" 
                required
                className="w-full bg-[#1b1b1e] border border-[#464554] text-[#e4e1e6] rounded-lg focus:ring-1 focus:ring-[#0d9488] focus:border-[#0d9488] transition-all px-4 py-2.5 text-sm outline-none font-sans"
              />
            </div>

            {/* Company Name */}
            <div className="space-y-1">
              <label htmlFor="company_name" className="text-[10px] font-bold tracking-widest uppercase text-[#c7c4d7] block">
                Company Name
              </label>
              <input 
                type="text" 
                id="company_name" 
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Global Finance Corp" 
                required
                className="w-full bg-[#1b1b1e] border border-[#464554] text-[#e4e1e6] rounded-lg focus:ring-1 focus:ring-[#0d9488] focus:border-[#0d9488] transition-all px-4 py-2.5 text-sm outline-none font-sans"
              />
            </div>

            {/* Role Dropdown */}
            <div className="space-y-1">
              <label htmlFor="role" className="text-[10px] font-bold tracking-widest uppercase text-[#c7c4d7] block">
                Your Role
              </label>
              <div className="relative">
                <select 
                  id="role" 
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  required
                  className="w-full bg-[#1b1b1e] border border-[#464554] text-[#e4e1e6] rounded-lg focus:ring-1 focus:ring-[#0d9488] focus:border-[#0d9488] transition-all px-4 py-2.5 text-sm outline-none appearance-none font-sans cursor-pointer"
                >
                  <option value="" disabled>Select your professional role</option>
                  <option value="analyst">Financial Analyst/Accountant</option>
                  <option value="cto">Chief Technology Officer</option>
                  <option value="compliance">Compliance Officer</option>
                  <option value="operations">Head of Operations</option>
                  <option value="developer">Platform Engineer</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#908fa0]">
                  <ChevronDown size={18} />
                </div>
              </div>
            </div>

            {/* Secure Password */}
            <div className="space-y-1">
              <label htmlFor="password" className="text-[10px] font-bold tracking-widest uppercase text-[#c7c4d7] block">
                Secure Password
              </label>
              <div className="relative">
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  id="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••" 
                  required
                  className="w-full bg-[#1b1b1e] border border-[#464554] text-[#e4e1e6] rounded-lg focus:ring-1 focus:ring-[#0d9488] focus:border-[#0d9488] transition-all px-4 py-2.5 text-sm outline-none font-sans"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#908fa0] hover:text-[#e4e1e6] transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">visibility</span>
                </button>
              </div>
              <p className="text-[10px] text-[#908fa0] mt-1.5 italic font-sans">
                Must be at least 12 characters with symbols and numbers.
              </p>
            </div>

            {/* Terms checkbox */}
            <div className="flex items-start gap-3 py-2">
              <div className="flex items-center h-5">
                <input 
                  id="terms" 
                  type="checkbox" 
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  required
                  className="w-4 h-4 bg-[#1b1b1e] border border-[#464554] rounded text-[#0d9488] focus:ring-[#0d9488] focus:ring-offset-[#131316] cursor-pointer"
                />
              </div>
              <label htmlFor="terms" className="text-xs text-[#c7c4d7] leading-tight font-sans">
                I agree to the <a href="#" className="text-[#e4e1e6] underline hover:text-[#0d9488]" onClick={(e) => e.preventDefault()}>Terms of Service</a> and <a href="#" className="text-[#e4e1e6] underline hover:text-[#0d9488]" onClick={(e) => e.preventDefault()}>Privacy Policy</a>, including institutional data processing agreements.
              </label>
            </div>

            {/* Primary Action */}
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-[#0d9488] hover:bg-[#0f766e] disabled:opacity-50 active:scale-[0.98] text-white font-semibold py-3.5 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 group shadow-lg shadow-[#0d9488]/20 border-none cursor-pointer"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  Create Account
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </>
              )}
            </button>
          </form>

          {/* Trusted by sector */}
          <div className="mt-10 pt-6 border-t border-[#464554]/40 flex justify-between items-center opacity-70">
            <span className="text-[10px] font-bold tracking-widest text-[#908fa0] uppercase">Trusted by</span>
            <div className="flex gap-4 text-xs font-bold text-[#e4e1e6] tracking-widest">
              <span>QUANTUM</span>
              <span>VERIDIAN</span>
              <span>AXIOS</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Visual bottom accent */}
      <div className="fixed bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#0d9488]/30 to-transparent"></div>
    </div>
  );
}
