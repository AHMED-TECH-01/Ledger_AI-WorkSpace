import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Bell, TrendingUp, HelpCircle, Flame, ArrowRight, Shield, RefreshCw } from 'lucide-react';
import { Client, Staff, SystemAlert, Activity } from '../types';

interface DashboardTabProps {
  clients: Client[];
  staff: Staff[];
  alerts: SystemAlert[];
  activities: Activity[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onOpenAudit: () => void;
  onOpenClientProfile: (clientId: string) => void;
  onTriggerActionCenter: (alertMsg: string) => void;
}

export default function DashboardTab({
  clients,
  staff,
  alerts,
  activities,
  searchQuery,
  setSearchQuery,
  onOpenAudit,
  onOpenClientProfile,
  onTriggerActionCenter
}: DashboardTabProps) {
  // Mode selection: 'client' (LedgerAI) vs 'firm' (AccuCount Pro)
  const [dashboardMode, setDashboardMode] = useState<'client' | 'firm'>('client');
  const [draftingEmailId, setDraftingEmailId] = useState<string | null>(null);
  const [emailStatus, setEmailStatus] = useState<'idle' | 'drafted' | 'sending' | 'sent'>('idle');

  // Filter clients based on general search
  const filteredActionClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.assignedStaff.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.industry.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 5); // Limit list to main actions as in dashboard

  const handleReviewAction = (clientName: string, detail: string) => {
    onTriggerActionCenter(`Opening quick auditor for ${clientName}. Checking for ${detail}...`);
  };

  const handleDraftEmail = (alertId: string) => {
    setDraftingEmailId(alertId);
    setEmailStatus('drafted');
  };

  const handleSendDraft = () => {
    setEmailStatus('sending');
    setTimeout(() => {
      setEmailStatus('sent');
      setTimeout(() => {
        setDraftingEmailId(null);
        setEmailStatus('idle');
      }, 1500);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      
      {/* Dynamic Sub-header Panel with Toggle Controls */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-[#1f1f22]/40 p-4 border border-[#464554]/30 rounded-xl">
        <div>
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-[#e4e1e6] tracking-tight">
              {dashboardMode === 'client' ? 'LedgerAI Dashboard' : 'Firm Performance Dashboard'}
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#4edea3]/15 text-[#4edea3] font-mono border border-[#4edea3]/30">
              {dashboardMode === 'client' ? 'CLIENT METRICS' : 'FIRM METRICS'}
            </span>
          </div>
          <p className="text-xs text-[#c7c4d7] mt-1">
            {dashboardMode === 'client' 
              ? 'Real-time document audits and urgent communication queues' 
              : 'Enterprise workforce analytics, quarterly goals, and capacity margins'}
          </p>
        </div>

        {/* Workspace Switcher */}
        <div className="flex p-1 bg-[#131316] border border-[#464554]/60 rounded-lg">
          <button
            onClick={() => setDashboardMode('client')}
            className={`px-4 py-1.5 rounded-md text-xs font-bold font-sans transition-all duration-300 cursor-pointer ${
              dashboardMode === 'client'
                ? 'bg-[#00a572]/20 text-[#4edea3] shadow-sm border border-[#4edea3]/20'
                : 'text-[#c7c4d7] hover:text-[#e4e1e6]'
            }`}
          >
            Client Overview
          </button>
          <button
            onClick={() => setDashboardMode('firm')}
            className={`px-4 py-1.5 rounded-md text-xs font-bold font-sans transition-all duration-300 cursor-pointer ${
              dashboardMode === 'firm'
                ? 'bg-[#00311f] text-[#4edea3] shadow-sm border border-[#4edea3]/20'
                : 'text-[#c7c4d7] hover:text-[#e4e1e6]'
            }`}
          >
            Firm Operations
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {dashboardMode === 'client' ? (
          /* =======================================================
             CLIENT OVERVIEW (LedgerAI Mode)
             ======================================================= */
          <motion.div
            key="client-overview"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Missing Documents Rate (Graph Card) */}
              <div className="bg-[#1f1f22] border border-[#464554]/60 rounded-xl p-5 flex flex-col justify-between hover:border-[#4edea3]/40 transition-all cursor-pointer group">
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-[#c7c4d7] mb-1 group-hover:text-[#4edea3] transition-colors">
                    Missing Documents Rate
                  </p>
                  <h3 className="text-4xl font-bold text-[#4edea3]">12%</h3>
                </div>
                {/* Micro chart bars */}
                <div className="h-10 w-full mt-4 flex items-end gap-1.5">
                  <div className="w-1/6 bg-[#4edea3]/20 h-[80%] rounded-t-sm transition-all hover:h-full"></div>
                  <div className="w-1/6 bg-[#4edea3]/20 h-[70%] rounded-t-sm transition-all hover:h-full"></div>
                  <div className="w-1/6 bg-[#4edea3]/20 h-[60%] rounded-t-sm transition-all hover:h-full"></div>
                  <div className="w-1/6 bg-[#4edea3]/30 h-[45%] rounded-t-sm transition-all hover:h-full"></div>
                  <div className="w-1/6 bg-[#4edea3]/40 h-[30%] rounded-t-sm transition-all hover:h-full"></div>
                  <div className="w-1/6 bg-[#4edea3] h-[20%] rounded-t-sm transition-all hover:h-full"></div>
                </div>
              </div>

              {/* Approaching Deadlines */}
              <div className="bg-[#1f1f22] border border-[#464554]/60 rounded-xl p-5 hover:border-[#ffb4ab]/40 transition-all cursor-pointer group">
                <p className="text-[10px] uppercase font-bold tracking-widest text-[#c7c4d7] mb-1 group-hover:text-[#ffb4ab] transition-colors">
                  Approaching Deadlines
                </p>
                <h3 className="text-4xl font-bold text-[#ffb4ab]">8 tasks</h3>
                <p className="text-xs text-[#ffb4ab]/80 mt-1">Due this week</p>
              </div>

              {/* AI-Processed Docs */}
              <div className="bg-[#1f1f22] border border-[#464554]/60 rounded-xl p-5 hover:border-[#4edea3]/40 transition-all cursor-pointer group">
                <p className="text-[10px] uppercase font-bold tracking-widest text-[#c7c4d7] mb-1 group-hover:text-[#4edea3] transition-colors">
                  AI-Processed Docs
                </p>
                <h3 className="text-4xl font-bold text-[#4edea3]">142</h3>
                <p className="text-xs text-[#00a572]/80 mt-1">Today's total</p>
              </div>

              {/* Active urgent clients */}
              <div className="bg-[#1f1f22] border border-[#464554]/60 rounded-xl p-5 flex items-center justify-between hover:border-[#ddb8ff]/40 transition-all cursor-pointer group">
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-[#c7c4d7] mb-1 group-hover:text-[#ddb8ff] transition-colors">
                    Active Urgent Clients
                  </p>
                  <h3 className="text-4xl font-bold text-[#ddb8ff]">5</h3>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#ddb8ff]/10 flex items-center justify-center transition-transform group-hover:rotate-12">
                  <span className="material-symbols-outlined text-[#ddb8ff] text-2xl">priority_high</span>
                </div>
              </div>
            </div>

            {/* Split Screen Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column: Master tracker (2/3 width) */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-[#1f1f22]/70 border border-[#464554]/60 rounded-xl overflow-hidden backdrop-blur-md">
                  <div className="p-5 border-b border-[#464554]/40 flex justify-between items-center">
                    <div>
                      <h2 className="text-xs font-bold tracking-widest uppercase text-[#e4e1e6]">
                        Master Client Action Tracker
                      </h2>
                      <p className="text-[11px] text-[#c7c4d7]/70 mt-0.5">Real-time alerts requiring validation</p>
                    </div>
                    <span className="text-[10px] font-mono bg-[#131316] border border-[#464554]/40 px-2 py-0.5 rounded text-[#908fa0]">
                      Showing {filteredActionClients.length} of {clients.length}
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#1b1b1e]/60 border-b border-[#464554]/40 text-[#c7c4d7]/90 text-[10px] font-bold tracking-widest uppercase">
                          <th className="px-6 py-4">Client</th>
                          <th className="px-6 py-4">Assigned Staff</th>
                          <th className="px-6 py-4">Missing Docs</th>
                          <th className="px-6 py-4">Next Deadline</th>
                          <th className="px-6 py-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#464554]/20">
                        {filteredActionClients.map((client) => {
                          const isHighRisk = client.riskLevel === 'HIGH';
                          return (
                            <tr 
                              key={client.id}
                              onClick={() => onOpenClientProfile(client.id)}
                              className="hover:bg-[#4edea3]/5 transition-colors cursor-pointer group"
                            >
                              {/* Client Name */}
                              <td className="px-6 py-4.5">
                                <span className="font-semibold text-[#4edea3] hover:underline block truncate max-w-[180px]">
                                  {client.name}
                                </span>
                                <span className="text-[10px] font-mono text-[#908fa0] uppercase">
                                  {client.industry}
                                </span>
                              </td>

                              {/* Staff Avatar */}
                              <td className="px-6 py-4.5">
                                <div className="flex items-center gap-2.5">
                                  <div className="w-7 h-7 rounded-full bg-[#8083ff]/20 text-[#c0c1ff] flex items-center justify-center text-[10px] font-bold border border-[#464554]/40">
                                    {client.assignedStaff.initials}
                                  </div>
                                  <span className="text-xs text-[#e4e1e6]/90 block truncate">{client.assignedStaff.name}</span>
                                </div>
                              </td>

                              {/* Missing Items */}
                              <td className="px-6 py-4.5">
                                {client.missingDocsCount > 0 ? (
                                  <span className="px-2.5 py-0.5 bg-[#93000a] text-[#ffdad6] rounded-full text-[10px] font-bold uppercase tracking-tight">
                                    {client.missingDocsCount} items
                                  </span>
                                ) : (
                                  <span className="px-2 py-0.5 bg-[#005236]/20 text-[#4edea3] rounded-full text-[10px] font-bold uppercase tracking-tight">
                                    Cleared
                                  </span>
                                )}
                              </td>

                              {/* Next Deadline */}
                              <td className="px-6 py-4.5 text-xs text-[#e4e1e6]/80">
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                  isHighRisk || client.complianceStatus === 'Overdue'
                                    ? 'bg-[#93000a] text-[#ffdad6]'
                                    : 'bg-[#b66dff]/15 text-[#ddb8ff]'
                                }`}>
                                  {client.nextDeadline.split(',')[0]}
                                </span>
                              </td>

                              {/* ACTION triggers info */}
                              <td className="px-6 py-4.5 text-right font-sans" onClick={(e) => e.stopPropagation()}>
                                <button 
                                  onClick={() => handleReviewAction(client.name, client.nextDeadlineLabel)}
                                  className="text-xs font-bold text-[#4edea3] hover:text-white flex items-center gap-1 ml-auto border-none bg-transparent cursor-pointer"
                                >
                                  {client.missingDocsCount > 0 ? 'AI Follow-up' : 'Review'}
                                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Table Footer */}
                  <div className="p-4 border-t border-[#464554]/40 flex justify-center bg-[#131316]/30">
                    <button 
                      onClick={() => onOpenAudit()}
                      className="text-[11px] font-bold tracking-widest text-[#c7c4d7] hover:text-[#4edea3] uppercase transition-colors border-none bg-transparent cursor-pointer"
                    >
                      View All {clients.length} Clients
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: AI Action Center Sidebar feed */}
              <div className="space-y-6">
                
                {/* AI Action center panel */}
                <div className="bg-[#2a2a2d]/60 border border-[#4edea3]/20 rounded-xl p-5 relative overflow-hidden shadow-md">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#4edea3]/10 blur-[50px] rounded-full z-0"></div>
                  
                  <div className="flex items-center gap-2.5 mb-5 relative z-10">
                    <div className="w-8 h-8 bg-[#4edea3]/20 rounded-lg flex items-center justify-center text-[#4edea3]">
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                    </div>
                    <h2 className="text-xs font-bold tracking-widest text-[#e4e1e6] uppercase">
                      AI Action Center
                    </h2>
                  </div>

                  {/* Alerts feeds container */}
                  <div className="space-y-4 relative z-10">
                    {alerts.slice(0, 2).map((alert) => (
                      <div 
                        key={alert.id}
                        className="bg-[#1f1f22] p-4 rounded-xl border border-[#464554]/60 hover:border-[#4edea3]/40 transition-colors group relative"
                      >
                        <span className="absolute top-3 right-3 text-[10px] font-mono text-[#908fa0]">
                          {alert.timeAgo}
                        </span>

                        <div className="flex gap-3">
                          {alert.type === 'error' ? (
                            <span className="material-symbols-outlined text-[#ffb4ab] shrink-0 text-xl font-bold">report_problem</span>
                          ) : (
                            <span className="material-symbols-outlined text-[#4edea3] shrink-0 text-xl">verified</span>
                          )}

                          <div className="space-y-2">
                            <p className="text-xs text-[#e4e1e6] leading-relaxed pr-10">
                              {alert.type === 'success' && <span className="font-mono text-[#4edea3] font-bold">{alert.highlightedText} </span>}
                              Document {alert.type === 'error' && <span className="font-mono text-[#4edea3] font-semibold">{alert.highlightedText} </span>}
                              {alert.message}
                            </p>

                            {/* Clickable sub actions */}
                            <button
                              onClick={() => handleDraftEmail(alert.id)}
                              className="px-3 py-1.5 bg-[#4edea3]/10 text-[#4edea3] hover:bg-[#4edea3] hover:text-black font-semibold text-[10px] uppercase rounded border border-[#4edea3]/20 transition-all cursor-pointer"
                            >
                              {alert.actionText}
                            </button>
                          </div>
                        </div>

                        {/* Interactive Email drafting micro drawer */}
                        <AnimatePresence>
                          {draftingEmailId === alert.id && (
                            <motion.div 
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-3 pt-3 border-t border-[#464554]/30 text-[11px] space-y-2 text-[#c7c4d7]"
                            >
                              <div className="bg-[#131316] p-2.5 rounded font-mono text-[10px] text-left">
                                <p className="text-[#908fa0]">Subject: Missing Compliance Files for Audit</p>
                                <p className="mt-1 text-[#e4e1e6]">Hi Team, Vanguard requires the complete page 4 of the April statement to finalize the VAT claim. Please submit via portal.</p>
                              </div>
                              <div className="flex justify-end gap-2">
                                <button 
                                  onClick={() => setDraftingEmailId(null)}
                                  className="px-2 py-1 text-[9px] text-[#908fa0]"
                                >
                                  Cancel
                                </button>
                                <button 
                                  onClick={handleSendDraft}
                                  disabled={emailStatus === 'sending'}
                                  className="px-3 py-1 text-[9px] bg-[#0d9488] text-white rounded font-bold"
                                >
                                  {emailStatus === 'sending' ? 'Sending...' : 'Send Draft Now'}
                                </button>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Sending success feedback */}
                        {draftingEmailId === alert.id && emailStatus === 'sent' && (
                          <div className="absolute inset-0 bg-[#1f1f22] flex items-center justify-center rounded-xl text-[#4edea3] font-bold text-xs">
                            <span className="material-symbols-outlined text-sm mr-2">check_circle</span>
                            Email Draft Dispatched Successfully
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <button 
                    onClick={() => handleReviewAction('Action Center', 'Historical Alerts')}
                    className="w-full mt-5 pt-3 border-t border-[#464554]/30 text-center text-[11px] font-bold uppercase tracking-widest text-[#908fa0] hover:text-[#4edea3] bg-transparent cursor-pointer border-none"
                  >
                    View Alert Log History
                  </button>
                </div>

                {/* Upcoming Deadlines Mini-Calendar widget */}
                <div className="bg-[#1f1f22] border border-[#464554]/60 rounded-xl p-5">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xs font-bold tracking-widest uppercase text-[#c7c4d7]">
                      Upcoming Deadlines
                    </h3>
                    <span className="text-[10px] font-bold text-[#4edea3] uppercase font-mono">
                      October 2024
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3.5 p-2 rounded-lg hover:bg-[#131316]/50 cursor-pointer group">
                      <div className="w-10 h-10 bg-[#2a2a2d] border border-[#464554]/60 rounded-lg flex flex-col items-center justify-center font-mono">
                        <span className="text-xs font-bold text-white">24</span>
                        <span className="text-[8px] uppercase tracking-wider text-[#908fa0] font-bold">Tue</span>
                      </div>
                      <div className="flex-1 truncate">
                        <h4 className="text-xs font-bold text-[#e4e1e6] group-hover:text-[#4edea3] transition-colors truncate">
                          Corp Tax: Stark Industries
                        </h4>
                        <p className="text-[10px] text-[#908fa0] truncate">Automated calculations complete</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3.5 p-2 rounded-lg hover:bg-[#131316]/50 cursor-pointer group">
                      <div className="w-10 h-10 bg-[#2a2a2d] border border-[#ffb4ab]/30 rounded-lg flex flex-col items-center justify-center font-mono">
                        <span className="text-xs font-bold text-[#ffb4ab]">26</span>
                        <span className="text-[8px] uppercase tracking-wider text-[#ffb4ab] font-bold">Thu</span>
                      </div>
                      <div className="flex-1 truncate">
                        <h4 className="text-xs font-bold text-[#ffb4ab] group-hover:underline truncate">
                          Payroll: CyberDyne Systems
                        </h4>
                        <p className="text-[10px] text-[#ffb4ab]/70 truncate">3 high-risk missing elements</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </motion.div>
        ) : (
          /* =======================================================
             FIRM PERFORMANCE OVERVIEW (AccuCount Pro Mode)
             ======================================================= */
          <motion.div
            key="firm-overview"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Banner Section */}
            <div className="bg-[#1f1f22] border border-[#464554]/60 rounded-xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-[#e4e1e6]">Quarterly Review Cycle: Q3 2024</h3>
                <p className="text-xs text-[#c7c4d7] mt-0.5">Firm-wide automation velocity tracks +15% above targets.</p>
              </div>
              <div className="flex items-center gap-3 bg-[#4edea3]/5 border border-[#4edea3]/20 rounded-xl p-3.5">
                <div className="w-8 h-8 rounded-full bg-[#4edea3]/20 flex items-center justify-center text-[#4edea3]">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#4edea3] uppercase tracking-wider">AI Automation Insight</p>
                  <p className="text-[11px] text-[#e4e1e6]">Average ledger closing cycles expedited by 2.4 days.</p>
                </div>
              </div>
            </div>

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Card 1: Total Revenue */}
              <div className="bg-[#1f1f22] border border-[#464554]/60 p-5 rounded-xl group hover:border-[#4edea3]/50 transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-3">
                  <span className="material-symbols-outlined text-[#4edea3] bg-[#4edea3]/10 p-1.5 rounded-lg text-lg">payments</span>
                  <span className="text-[#4edea3] font-mono text-xs font-bold">+12.4%</span>
                </div>
                <h3 className="text-[#c7c4d7] text-[10px] uppercase tracking-widest font-bold mb-1">Total Revenue</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold tracking-tight text-[#e4e1e6]">$4.2M</span>
                  <span className="font-mono text-[10px] text-[#908fa0]">YTD</span>
                </div>
              </div>

              {/* Card 2: Active Entities */}
              <div className="bg-[#1f1f22] border border-[#464554]/60 p-5 rounded-xl group hover:border-[#4edea3]/50 transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-3">
                  <span className="material-symbols-outlined text-[#4edea3] bg-[#4edea3]/10 p-1.5 rounded-lg text-lg">domain</span>
                  <span className="text-[#4edea3] font-mono text-xs font-bold">+8 entities</span>
                </div>
                <h3 className="text-[#c7c4d7] text-[10px] uppercase tracking-widest font-bold mb-1">Active Entities</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold tracking-tight text-[#e4e1e6]">842</span>
                  <span className="font-mono text-[10px] text-[#908fa0]">Nodes</span>
                </div>
              </div>

              {/* Card 3: Compliance Health */}
              <div className="bg-[#1f1f22] border border-[#464554]/60 p-5 rounded-xl group hover:border-[#4edea3]/50 transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-3">
                  <span className="material-symbols-outlined text-[#4edea3] bg-[#4edea3]/10 p-1.5 rounded-lg text-lg">verified_user</span>
                  <span className="text-[#908fa0] font-mono text-xs">Stable</span>
                </div>
                <h3 className="text-[#c7c4d7] text-[10px] uppercase tracking-widest font-bold mb-1">Compliance Health</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold tracking-tight text-[#e4e1e6]">98.2%</span>
                  <span className="font-mono text-[10px] text-[#908fa0]">Goal: 99%</span>
                </div>
              </div>

              {/* Card 4: Pending Reviews */}
              <div className="bg-[#1f1f22] border border-[#464554]/60 p-5 rounded-xl group hover:border-[#4edea3]/50 transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-3">
                  <span className="material-symbols-outlined text-[#ffb4ab] bg-[#ffb4ab]/10 p-1.5 rounded-lg text-lg">pending_actions</span>
                  <span className="text-[#ffb4ab] font-mono text-xs font-bold">-4%</span>
                </div>
                <h3 className="text-[#c7c4d7] text-[10px] uppercase tracking-widest font-bold mb-1">Pending Reviews</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold tracking-tight text-[#e4e1e6]">127</span>
                  <span className="font-mono text-[10px] text-[#908fa0]">docs</span>
                </div>
              </div>
            </div>

            {/* Layout Split */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              
              {/* Left Column: Interactive Graph + Workplace (2/3 width) */}
              <div className="xl:col-span-2 space-y-6">
                
                {/* Firm Health trend charts */}
                <div className="bg-[#1f1f22] border border-[#464554]/60 rounded-xl p-5">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="text-sm font-bold text-[#e4e1e6] uppercase tracking-wider">
                        Firm Health Trend
                      </h3>
                      <p className="text-[11px] text-[#908fa0]">Compliance accuracy benchmarks over past 6 calendar cycles</p>
                    </div>
                    <span className="text-[10px] font-bold font-mono border border-[#464554] px-3 py-1 rounded text-[#c7c4d7] bg-[#131316]">
                      Last 6 Months
                    </span>
                  </div>

                  {/* HTML design specification custom chart */}
                  <div className="h-44 relative w-full flex items-end gap-3.5 px-3">
                    
                    {/* March Bar */}
                    <div className="flex-1 bg-[#4edea3]/20 hover:bg-[#4edea3]/40 rounded-t-lg relative group h-[60%] transition-all">
                      <div className="absolute -top-9 left-1/2 -translate-x-1/2 bg-[#2a2a2d] text-white font-mono text-[10px] px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-[#464554] z-20 shadow-md">
                        Mar: 88%
                      </div>
                    </div>

                    {/* April Bar */}
                    <div className="flex-1 bg-[#4edea3]/20 hover:bg-[#4edea3]/40 rounded-t-lg relative group h-[65%] transition-all">
                      <div className="absolute -top-9 left-1/2 -translate-x-1/2 bg-[#2a2a2d] text-white font-mono text-[10px] px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-[#464554] z-20 shadow-md">
                        Apr: 90%
                      </div>
                    </div>

                    {/* May Bar */}
                    <div className="flex-1 bg-[#4edea3]/20 hover:bg-[#4edea3]/40 rounded-t-lg relative group h-[75%] transition-all">
                      <div className="absolute -top-9 left-1/2 -translate-x-1/2 bg-[#2a2a2d] text-white font-mono text-[10px] px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-[#464554] z-20 shadow-md">
                        May: 92%
                      </div>
                    </div>

                    {/* June Bar */}
                    <div className="flex-1 bg-[#4edea3]/35 hover:bg-[#4edea3]/50 rounded-t-lg relative group h-[85%] transition-all">
                      <div className="absolute -top-9 left-1/2 -translate-x-1/2 bg-[#2a2a2d] text-white font-mono text-[10px] px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-[#464554] z-20 shadow-md">
                        Jun: 95%
                      </div>
                    </div>

                    {/* July Bar */}
                    <div className="flex-1 bg-[#4edea3]/40 hover:bg-[#4edea3]/60 rounded-t-lg relative group h-[92%] transition-all">
                      <div className="absolute -top-9 left-1/2 -translate-x-1/2 bg-[#2a2a2d] text-white font-mono text-[10px] px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-[#464554] z-20 shadow-md">
                        Jul: 97%
                      </div>
                    </div>

                    {/* August Bar */}
                    <div className="flex-1 bg-[#4edea3] rounded-t-lg relative group h-[98%] hover:brightness-110 transition-all shadow-[0_0_15px_rgba(78,222,163,0.3)]">
                      <div className="absolute -top-9 left-1/2 -translate-x-1/2 bg-[#2a2a2d] text-white font-mono text-[10px] px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-[#464554] z-20 shadow-md">
                        Aug: 98.2%
                      </div>
                    </div>

                  </div>

                  {/* Chart X Labels */}
                  <div className="flex justify-between px-3 mt-4 text-[10px] font-bold tracking-widest text-[#908fa0] uppercase">
                    <span>March</span>
                    <span>April</span>
                    <span>May</span>
                    <span>June</span>
                    <span>July</span>
                    <span>August</span>
                  </div>
                </div>

                {/* Staff workload and assignments table */}
                <div className="bg-[#1f1f22] border border-[#464554]/60 rounded-xl overflow-hidden">
                  <div className="p-5 border-b border-[#464554]/40 flex justify-between items-center">
                    <h3 className="text-xs font-bold text-[#e4e1e6] uppercase tracking-wider">
                      Staff Workload &amp; Capacity Performance
                    </h3>
                    <button 
                      onClick={() => handleReviewAction('Staff Allocator', 'Workload Balancing')}
                      className="text-[#4edea3] hover:underline text-[11px] font-bold uppercase tracking-widest bg-transparent cursor-pointer border-none"
                    >
                      Audit Staff
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left font-sans">
                      <thead className="bg-[#1b1b1e]/80 border-b border-[#464554]/40 text-[#c7c4d7] text-[10px] font-bold tracking-widest uppercase">
                        <tr>
                          <th className="px-6 py-4">Accountant</th>
                          <th className="px-6 py-4">Client Load</th>
                          <th className="px-6 py-4">Completion Rate</th>
                          <th className="px-6 py-4">At-Risk</th>
                          <th className="px-6 py-4 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#464554]/20 text-xs">
                        {staff.map((member) => (
                          <tr key={member.id} className="hover:bg-[#1b1b1e] transition-colors">
                            <td className="px-6 py-4 flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-[#353438] flex items-center justify-center font-mono text-xs border border-[#464554]/60 text-white">
                                {member.initials}
                              </div>
                              <span className="font-semibold text-[#e4e1e6]">{member.name}</span>
                            </td>
                            
                            <td className="px-6 py-4 font-mono font-bold text-[#e4e1e6]">
                              {member.clientLoad} Units
                            </td>
                            
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2.5">
                                <div className="w-24 h-1.5 bg-[#353438] rounded-full overflow-hidden">
                                  <div 
                                    className={`h-full ${member.completionRate > 80 ? 'bg-[#4edea3]' : 'bg-[#ddb8ff]'}`}
                                    style={{ width: `${member.completionRate}%` }}
                                  ></div>
                                </div>
                                <span className="font-mono text-[#e4e1e6]">{member.completionRate}%</span>
                              </div>
                            </td>
                            
                            <td className={`px-6 py-4 font-mono font-bold ${member.atRiskCount > 5 ? 'text-[#ffb4ab]' : 'text-[#e4e1e6]'}`}>
                              {member.atRiskCount}
                            </td>
                            
                            <td className="px-6 py-4 text-right">
                              <span className={`inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                                member.status === 'Optimal'
                                  ? 'bg-[#4edea3]/10 text-[#4edea3] border border-[#4edea3]/20'
                                  : 'bg-[#93000a]/30 text-[#ffb4ab] border border-[#ffb4ab]/20'
                              }`}>
                                {member.status === 'Optimal' ? 'Optimal' : 'At Capacity'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>

              {/* Right Column: System Insights + Recent events (1/3 width) */}
              <div className="space-y-6">
                
                {/* AI System Insights Card */}
                <div className="bg-[#1f1f22] border border-[#4edea3]/20 rounded-xl p-5 relative overflow-hidden shadow-md">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#e4e1e6] mb-5 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#4edea3] text-lg">psychology</span>
                    System Insights
                  </h3>

                  <div className="space-y-4">
                    {/* Insight 1 */}
                    <div className="p-4 bg-[#1b1b1e] rounded-xl border-l-4 border-[#0d9488] shadow-sm">
                      <p className="text-[10px] font-bold text-[#4edea3] uppercase tracking-wide mb-1">Resource Overload alert</p>
                      <p className="text-xs text-[#e4e1e6] leading-relaxed">
                        Staff member <span className="font-bold text-[#4edea3]">Sarah Kaine</span> has 20% higher workload than regional averages. Recommend reassigning 3 at-risk nodes.
                      </p>
                      <button 
                        onClick={() => handleReviewAction('Sarah Kaine Reassignment', 'Staff Balance')}
                        className="mt-3 text-xs font-bold text-[#4edea3] hover:underline bg-transparent border-none cursor-pointer p-0"
                      >
                        Take Reallocation Action
                      </button>
                    </div>

                    {/* Insight 2 */}
                    <div className="p-4 bg-[#1b1b1e] rounded-xl border-l-4 border-[#4edea3] shadow-sm">
                      <p className="text-[10px] font-bold text-[#4edea3] uppercase tracking-wide mb-1">Performance peak attained</p>
                      <p className="text-xs text-[#e4e1e6] leading-relaxed">
                        Central compliance yields trace at <span className="font-bold text-[#4edea3]">98.2%</span>, exceeding initial baseline targets formulated in Q2 cycles.
                      </p>
                    </div>

                    {/* Insight 3 */}
                    <div className="p-4 bg-[#1b1b1e] rounded-xl border-l-4 border-[#ddb8ff]/50 shadow-sm">
                      <p className="text-[10px] font-bold text-[#ddb8ff] uppercase tracking-wide mb-1">Workflow suggestions</p>
                      <p className="text-xs text-[#e4e1e6] leading-relaxed">
                        Automating 'Annual Audit' collection protocols for local entities guarantees recovery of up to <span className="font-bold text-[#ddb8ff]">14.5 hours</span> in monthly human effort.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Recent activity timeline feed */}
                <div className="bg-[#1f1f22] border border-[#464554]/60 rounded-xl p-5">
                  <h3 className="text-xs font-bold tracking-widest text-[#e4e1e6] uppercase mb-5">
                    Recent Firm Activity
                  </h3>

                  <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-[#464554]/30">
                    {activities.map((act) => (
                      <div key={act.id} className="relative pl-8 group">
                        
                        {/* Timeline Bullet icon */}
                        <div className={`absolute left-0 top-1.5 w-6 h-6 rounded-full flex items-center justify-center border border-[#464554]/40 scale-95 group-hover:scale-105 transition-transform ${act.color}`}>
                          <span className="material-symbols-outlined text-[13px]">
                            {act.icon === 'add' ? 'add' : act.icon === 'check' ? 'check' : act.icon === 'priority_high' ? 'priority_high' : 'history'}
                          </span>
                        </div>

                        <div>
                          <p className="text-xs font-semibold text-[#e4e1e6] leading-snug">
                            {act.title}
                          </p>
                          <p className="text-[11px] text-[#908fa0] mt-0.5">
                            {act.subtitle} · <span className="font-mono text-[10px]">{act.timeAgo}</span>
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button 
                    onClick={() => handleReviewAction('Audit log', 'Full Event Log')}
                    className="w-full mt-6 py-2.5 bg-[#353438]/50 border border-[#464554]/60 rounded-lg text-[11px] font-bold uppercase tracking-widest text-[#e4e1e6] hover:bg-[#353438] transition-colors cursor-pointer"
                  >
                    View Comprehensive Activities Log
                  </button>
                </div>

              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
