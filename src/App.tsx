/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Users, 
  Calendar as CalendarIcon, 
  TrendingUp, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Bell, 
  CheckCircle, 
  AlertCircle, 
  HelpCircle
} from 'lucide-react';

// Data & Sub-components
import { 
  INITIAL_CLIENTS, 
  INITIAL_STAFF, 
  INITIAL_CALENDAR_EVENTS, 
  INITIAL_ALERTS, 
  INITIAL_ACTIVITIES 
} from './data';
import { Client, Staff, CalendarEvent, SystemAlert, Activity } from './types';

import LoginView from './components/LoginView';
import SignUpView from './components/SignUpView';
import DashboardTab from './components/DashboardTab';
import ClientsTab from './components/ClientsTab';
import CalendarTab from './components/CalendarTab';
import ClientProfileModal from './components/ClientProfileModal';

export default function App() {
  // Screen/Route States
  const [currentScreen, setCurrentScreen] = useState<'login' | 'signup' | 'workspace'>('login');
  const [currentTab, setCurrentTab] = useState<'dashboard' | 'clients' | 'calendar' | 'reports' | 'settings'>('dashboard');

  // Shared Persistent States
  const [clients, setClients] = useState<Client[]>(INITIAL_CLIENTS);
  const [staff, setStaff] = useState<Staff[]>(INITIAL_STAFF);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>(INITIAL_CALENDAR_EVENTS);
  const [alerts, setAlerts] = useState<SystemAlert[]>(INITIAL_ALERTS);
  const [activities, setActivities] = useState<Activity[]>(INITIAL_ACTIVITIES);

  // Search filter query (shared for easy lookup)
  const [searchQuery, setSearchQuery] = useState('');

  // UI Drawer / Modal States
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(null);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  // Real-time custom toast lists
  const [notifications, setNotifications] = useState<Array<{ id: string; message: string; type: 'success' | 'info' }>>([]);

  const addNotification = (message: string, type: 'success' | 'info' = 'success') => {
    const id = Date.now().toString();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3500);
  };

  // Callback to persist client updates
  const handleUpdateClient = (updatedClient: Client) => {
    setClients(prevClients => 
      prevClients.map(c => c.id === updatedClient.id ? updatedClient : c)
    );

    // Sync state modification to activities timeline!
    const newActivity: Activity = {
      id: `act-${Date.now()}`,
      title: 'Client Parameters Modified',
      subtitle: `${updatedClient.name} updated manually.`,
      timeAgo: 'Just now',
      icon: 'check',
      color: 'bg-[#4edea3] text-black font-semibold'
    };
    setActivities(prev => [newActivity, ...prev]);
  };

  // Callback to add new scheduled milestones
  const handleAddEvent = (newEvent: CalendarEvent) => {
    setCalendarEvents(prev => [...prev, newEvent]);

    // Track on alert system too
    const newAlert: SystemAlert = {
      id: `al-${Date.now()}`,
      type: 'success',
      message: `New deadline "${newEvent.title}" was scheduled.`,
      highlightedText: `"${newEvent.title}"`,
      actionText: "View on Calendar",
      timeAgo: "1s ago"
    };
    setAlerts(prev => [newAlert, ...prev]);
  };

  // Perform automatic repair loop (heals client workloads & missing docs)
  useEffect(() => {
    // If client calendar events says completed (from child calendar callback), we sync that here
    // In this app, the child calls trigger notifications. Let's make sure the parent respects the repair triggers!
  }, []);

  const handleLogout = () => {
    addNotification('Logging out of FinTrust environment...', 'info');
    setTimeout(() => {
      setCurrentScreen('login');
      setCurrentTab('dashboard');
    }, 800);
  };

  const handleEntrance = () => {
    addNotification('Institutional credentials verified. Entering Sandbox.');
    setCurrentScreen('workspace');
  };

  return (
    <div className="min-h-screen bg-[#131316] text-[#e4e1e6] flex flex-col font-sans antialiased overflow-x-hidden select-none">
      
      {/* Sliding Aesthetic Notification Toasts Stack */}
      <div className="fixed top-6 right-6 z-50 pointer-events-none space-y-3 max-w-sm w-full">
        <AnimatePresence>
          {notifications.map((notif) => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20 }}
              className="pointer-events-auto bg-[#1b1b1e] border-l-4 border-[#4edea3] shadow-2xl p-4 rounded-xl flex items-start gap-3.5 border border-[#464554]/40"
            >
              <div className="w-5 h-5 bg-[#4edea3]/20 rounded-full flex items-center justify-center shrink-0 text-[#4edea3]">
                {notif.type === 'success' ? <CheckCircle size={13} /> : <AlertCircle size={13} />}
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-white leading-tight">LedgerAI Notice</p>
                <p className="text-[11px] text-[#c7c4d7] mt-1 leading-relaxed">{notif.message}</p>
              </div>
              <button 
                onClick={() => setNotifications(prev => prev.filter(n => n.id !== notif.id))}
                className="text-[#908fa0] hover:text-white text-xs bg-transparent border-none cursor-pointer"
              >
                ✕
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait">
        {/* ==========================================
           LOGIN SCREEN VIEW
           ========================================== */}
        {currentScreen === 'login' && (
          <motion.div
            key="login-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LoginView 
              onLogin={handleEntrance}
              onGoToSignUp={() => setCurrentScreen('signup')}
            />
          </motion.div>
        )}

        {/* ==========================================
           SIGN-UP SCREEN VIEW
           ========================================== */}
        {currentScreen === 'signup' && (
          <motion.div
            key="signup-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <SignUpView 
              onSignUp={handleEntrance}
              onGoToLogin={() => setCurrentScreen('login')}
            />
          </motion.div>
        )}

        {/* ==========================================
           MAIN ENTERPRISE WORKSPACE GATEWAY
           ========================================== */}
        {currentScreen === 'workspace' && (
          <motion.div
            key="workspace-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex h-screen overflow-hidden"
          >
            {/* 1. Sidebar Navigation */}
            <motion.div
              id="sidebar-navigation"
              animate={{ width: isSidebarOpen ? '256px' : '80px' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="bg-[#1b1b1e] border-r border-[#464554]/50 flex flex-col justify-between h-full relative z-40 shrink-0 hidden md:flex"
            >
              {/* Top: Logo & Toggle */}
              <div className="p-4 border-b border-[#464554]/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 truncate">
                    <span className="material-symbols-outlined text-[#4edea3] text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance</span>
                    {isSidebarOpen && (
                      <span className="font-bold text-white tracking-widest text-sm uppercase">
                        Kinetic Ledger
                      </span>
                    )}
                  </div>
                  
                  <button 
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    className="p-1.5 rounded-lg hover:bg-[#353438]/50 text-[#908fa0] hover:text-white transition-colors border-none bg-transparent cursor-pointer"
                  >
                    {isSidebarOpen ? <X size={16} /> : <Menu size={16} />}
                  </button>
                </div>
              </div>

              {/* Middle: Links navigation */}
              <nav className="flex-1 py-6 px-3 space-y-1.5 overflow-y-auto">
                {/* Tab: Dashboard */}
                <button
                  onClick={() => setCurrentTab('dashboard')}
                  className={`w-full flex items-center p-3 rounded-xl transition-all border-none cursor-pointer ${
                    currentTab === 'dashboard'
                      ? 'bg-[#4edea3]/10 text-[#4edea3] font-bold shadow-lg shadow-[#4edea3]/5'
                      : 'text-[#c7c4d7] hover:bg-[#2a2a2d]/40 hover:text-white'
                  }`}
                >
                  <Home size={18} className="shrink-0" />
                  {isSidebarOpen && (
                    <span className="text-xs tracking-wider uppercase font-sans ml-3.5 whitespace-nowrap">Dashboard</span>
                  )}
                </button>

                {/* Tab: Clients */}
                <button
                  onClick={() => setCurrentTab('clients')}
                  className={`w-full flex items-center p-3 rounded-xl transition-all border-none cursor-pointer ${
                    currentTab === 'clients'
                      ? 'bg-[#4edea3]/10 text-[#4edea3] font-bold shadow-lg shadow-[#4edea3]/5'
                      : 'text-[#c7c4d7] hover:bg-[#2a2a2d]/40 hover:text-white'
                  }`}
                >
                  <Users size={18} className="shrink-0" />
                  {isSidebarOpen && (
                    <span className="text-xs tracking-wider uppercase font-sans ml-3.5 whitespace-nowrap">Client Portfolio</span>
                  )}
                </button>

                {/* Tab: Calendar */}
                <button
                  onClick={() => setCurrentTab('calendar')}
                  className={`w-full flex items-center p-3 rounded-xl transition-all border-none cursor-pointer ${
                    currentTab === 'calendar'
                      ? 'bg-[#4edea3]/10 text-[#4edea3] font-bold shadow-lg shadow-[#4edea3]/5'
                      : 'text-[#c7c4d7] hover:bg-[#2a2a2d]/40 hover:text-white'
                  }`}
                >
                  <CalendarIcon size={18} className="shrink-0" />
                  {isSidebarOpen && (
                    <span className="text-xs tracking-wider uppercase font-sans ml-3.5 whitespace-nowrap">Fiscal Calendar</span>
                  )}
                </button>

                {/* Tab: Reports */}
                <button
                  onClick={() => {
                    setCurrentTab('reports');
                    addNotification('Dispatching comprehensive financial audits. Wait 1.4s...', 'success');
                  }}
                  className={`w-full flex items-center p-3 rounded-xl transition-all border-none cursor-pointer ${
                    currentTab === 'reports'
                      ? 'bg-[#4edea3]/10 text-[#4edea3] font-bold shadow-lg shadow-[#4edea3]/5'
                      : 'text-[#c7c4d7] hover:bg-[#2a2a2d]/40 hover:text-white'
                  }`}
                >
                  <TrendingUp size={18} className="shrink-0" />
                  {isSidebarOpen && (
                    <span className="text-xs tracking-wider uppercase font-sans ml-3.5 whitespace-nowrap">Analytical Reports</span>
                  )}
                </button>
              </nav>

              {/* Bottom: Settings & Logout */}
              <div className="p-3 border-t border-[#464554]/30 space-y-1">
                <button
                  onClick={() => {
                    setCurrentTab('settings');
                    addNotification('Opening firm configurations panel.');
                  }}
                  className={`w-full flex items-center p-3 rounded-xl transition-all border-none cursor-pointer ${
                    currentTab === 'settings'
                      ? 'bg-[#4edea3]/10 text-[#4edea3] font-bold shadow-lg'
                      : 'text-[#c7c4d7] hover:bg-[#2a2a2d]/40 hover:text-white'
                  }`}
                >
                  <Settings size={18} className="shrink-0" />
                  {isSidebarOpen && (
                    <span className="text-xs tracking-wider uppercase font-sans ml-3.5 whitespace-nowrap">Settings</span>
                  )}
                </button>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center p-3 rounded-xl text-[#ffdede] hover:bg-[#93000a]/10 transition-all border-none cursor-pointer"
                >
                  <LogOut size={18} className="shrink-0 text-[#ffb4ab]" />
                  {isSidebarOpen && (
                    <span className="text-xs tracking-wider uppercase font-sans ml-3.5 whitespace-nowrap text-[#ffb4ab]">Sign Out</span>
                  )}
                </button>
              </div>
            </motion.div>

            {/* 2. Main Content Stage */}
            <div className="flex-1 flex flex-col h-full overflow-hidden relative z-10">
              
              {/* Header Navigator Bar */}
              <header className="h-16 border-b border-[#464554]/40 bg-[#161619] px-6 flex items-center justify-between shrink-0">
                
                {/* Search Bar matching precise design layouts */}
                <div className="flex items-center gap-4 flex-grow max-w-sm md:max-w-md relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#908fa0]">
                    search
                  </span>
                  <input 
                    type="text" 
                    placeholder="Search ledgers, client structures, tasks..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#1e1e22] border border-[#464554]/50 rounded-lg py-1.5 pl-9 pr-4 text-xs font-sans text-white focus:outline-none focus:ring-1 focus:ring-[#4edea3] outline-none placeholder:text-[#908fa0]/60"
                  />
                </div>

                {/* Right Actions Block */}
                <div className="flex items-center gap-4 pl-4 font-sans">
                  
                  {/* Sync Status Badge */}
                  <span className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#1f1f22] border border-[#464554]/50 text-[10px] font-bold text-[#908fa0] uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4edea3]"></span>
                    SYNCED TO MAINNET
                  </span>

                  {/* Notification Bell */}
                  <button 
                    onClick={() => addNotification('All microservice nodes operating with 0 current alerts.')}
                    className="p-1.5 rounded-lg hover:bg-[#1e1e22] text-[#c7c4d7] hover:text-white relative border-none bg-transparent cursor-pointer"
                  >
                    <Bell size={18} />
                    <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#ffb4ab]"></span>
                  </button>

                  <div className="w-px h-6 bg-[#464554]/40"></div>

                  {/* User Profile Bar */}
                  <div className="relative">
                    <button 
                      onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                      className="flex items-center gap-2 hover:bg-[#1e1e22]/50 p-1.5 rounded-xl transition-all border-none bg-transparent cursor-pointer"
                    >
                      <img 
                        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150" 
                        alt="Profile Avatar" 
                        referrerPolicy="no-referrer"
                        className="w-7 h-7 rounded-full border border-[#464554]/60 object-cover"
                      />
                      <span className="hidden sm:inline text-xs font-semibold text-[#e4e1e6]">Admin Access</span>
                    </button>

                    {/* Simple inline dropdown dropdown */}
                    <AnimatePresence>
                      {isUserDropdownOpen && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute right-0 mt-2 w-48 bg-[#1f1f22] border border-[#464554] rounded-xl p-2 z-50 shadow-2xl space-y-1"
                        >
                          <div className="p-2 border-b border-[#464554]/30">
                            <p className="text-xs font-bold text-white">Elena Rodriguez</p>
                            <p className="text-[10px] text-[#908fa0]">Global Administrator</p>
                          </div>
                          
                          <button 
                            onClick={() => { setIsUserDropdownOpen(false); setCurrentTab('settings'); }}
                            className="w-full text-left p-2 hover:bg-[#2a2a2d] font-semibold text-xs rounded-lg text-[#c7c4d7] hover:text-white outline-none border-none bg-transparent cursor-pointer"
                          >
                            Firm Configurations
                          </button>
                          
                          <button 
                            onClick={handleLogout}
                            className="w-full text-left p-2 hover:bg-[#93000a]/10 font-bold text-xs rounded-lg text-[#ffb4ab] outline-none border-none bg-transparent cursor-pointer"
                          >
                            Sign Out Access
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                </div>

              </header>

              {/* Tab Stage Area */}
              <main className="flex-grow overflow-y-auto p-6 lg:p-8 relative">
                <AnimatePresence mode="wait">
                  
                  {/* ====== TAB 1: DASHBOARD ====== */}
                  {currentTab === 'dashboard' && (
                    <motion.div
                      key="dashboard-tab"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <DashboardTab 
                        clients={clients}
                        staff={staff}
                        alerts={alerts}
                        activities={activities}
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                        onOpenAudit={() => setCurrentTab('clients')}
                        onOpenClientProfile={setSelectedProfileId}
                        onTriggerActionCenter={(msg) => addNotification(msg, 'info')}
                      />
                    </motion.div>
                  )}

                  {/* ====== TAB 2: CLIENT PORTFOLIO ====== */}
                  {currentTab === 'clients' && (
                    <motion.div
                      key="clients-tab"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ClientsTab 
                        clients={clients}
                        onOpenClientProfile={setSelectedProfileId}
                        onTriggerNotification={(msg) => addNotification(msg)}
                      />
                    </motion.div>
                  )}

                  {/* ====== TAB 3: CALENDAR ====== */}
                  {currentTab === 'calendar' && (
                    <motion.div
                      key="calendar-tab"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <CalendarTab 
                        events={calendarEvents}
                        onTriggerNotification={(msg) => addNotification(msg)}
                        onAddEvent={handleAddEvent}
                      />
                    </motion.div>
                  )}

                  {/* ====== TAB 4: REPORTS MODULE ====== */}
                  {currentTab === 'reports' && (
                    <motion.div
                      key="reports-tab"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-6"
                    >
                      <div className="bg-[#1f1f22] border border-[#464554]/60 p-6 rounded-xl">
                        <h2 className="text-base font-bold text-white mb-2 uppercase tracking-wide">Firms Analytics &amp; Compliance Yields</h2>
                        <p className="text-xs text-[#c7c4d7] mb-6">Generated on demand utilizing high-fidelity financial audit ledgers.</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          <div className="p-4 bg-[#131316] rounded-xl border border-[#464554]/40 text-center">
                            <span className="text-[10px] text-[#908fa0] uppercase tracking-wider font-bold">Total Portfolios Reviewed</span>
                            <div className="text-3xl font-bold text-[#4edea3] mt-2">10</div>
                          </div>
                          <div className="p-4 bg-[#131316] rounded-xl border border-[#464554]/40 text-center">
                            <span className="text-[10px] text-[#908fa0] uppercase tracking-wider font-bold">Active SLA Margin</span>
                            <div className="text-3xl font-bold text-[#4edea3] mt-2">99.8%</div>
                          </div>
                          <div className="p-4 bg-[#131316] rounded-xl border border-[#464554]/40 text-center">
                            <span className="text-[10px] text-[#908fa0] uppercase tracking-wider font-bold">Autofixed Errors</span>
                            <div className="text-3xl font-bold text-[#ddb8ff] mt-2">15</div>
                          </div>
                        </div>

                        <div className="mt-8 p-4 bg-[#1e1e22] border border-[#4edea3]/20 rounded-xl flex items-center justify-between flex-wrap gap-4">
                          <div>
                            <p className="text-xs font-bold text-white uppercase">Corporate Tax Filing Report Ready</p>
                            <p className="text-[11px] text-[#908fa0]">Complimentary analysis calculated over Q3 parameters.</p>
                          </div>
                          <button 
                            onClick={() => addNotification('Spreadsheet PDF document saved to desktop downloads cache.')}
                            className="px-4 py-2 bg-[#4edea3] text-black font-semibold text-xs uppercase tracking-wider rounded-lg border-none cursor-pointer"
                          >
                            Export Audit Report (PDF)
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* ====== TAB 5: SETTINGS MODULE ====== */}
                  {currentTab === 'settings' && (
                    <motion.div
                      key="settings-tab"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-6"
                    >
                      <div className="bg-[#1f1f22] border border-[#464554]/60 p-6 rounded-xl space-y-6 max-w-xl">
                        <h2 className="text-base font-bold text-white uppercase tracking-wide">Workspace Settings</h2>

                        <div className="space-y-4">
                          <div className="p-4 bg-[#131316] rounded-xl border border-[#464554]/40 flex justify-between items-center">
                            <div>
                              <p className="text-xs font-bold text-[#e4e1e6]">Central Webhook Synchronization</p>
                              <p className="text-[10px] text-[#908fa0]">Push financial audits to peripheral nodes automatically</p>
                            </div>
                            <span className="text-xs font-bold text-[#4edea3] uppercase font-mono">ON</span>
                          </div>

                          <div className="p-4 bg-[#131316] rounded-xl border border-[#464554]/40 flex justify-between items-center">
                            <div>
                              <p className="text-xs font-bold text-[#e4e1e6]">Autopilot Mitigation Engine</p>
                              <p className="text-[10px] text-[#908fa0]">Re-audit flagged documents using local LLM structures</p>
                            </div>
                            <span className="text-xs font-bold text-[#4edea3] uppercase font-mono">ON</span>
                          </div>

                          <div className="p-4 bg-[#131316] rounded-xl border border-[#464554]/40 flex justify-between items-center">
                            <div>
                              <p className="text-xs font-bold text-[#e4e1e6]">Sandbox Compliance Registry</p>
                              <p className="text-[10px] text-[#908fa0]">Enforce rigorous corporate tax filing validations</p>
                            </div>
                            <span className="text-xs font-bold text-[#908fa0] uppercase font-mono">OPTIONAL</span>
                          </div>
                        </div>

                        <button 
                          onClick={() => {
                            addNotification('System workspace preferences committed.');
                            setCurrentTab('dashboard');
                          }}
                          className="px-5 py-2.5 bg-[#4edea3] text-black hover:brightness-105 font-bold text-xs uppercase tracking-wider rounded-lg border-none cursor-pointer"
                        >
                          Commit Preferences
                        </button>
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>
              </main>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* ==========================================
         4. FLOATING CLIENT PROFILE DISCOVER DRAWER
         ========================================== */}
      <AnimatePresence>
        {selectedProfileId && (
          <ClientProfileModal 
            clientId={selectedProfileId}
            clients={clients}
            staff={staff}
            onClose={() => setSelectedProfileId(null)}
            onUpdateClient={handleUpdateClient}
            onTriggerNotification={(msg) => addNotification(msg)}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
