import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Search, Download, Filter, Eye, AlertTriangle, Lightbulb, Zap, CheckCircle2 } from 'lucide-react';
import { Client } from '../types';

interface ClientsTabProps {
  clients: Client[];
  onOpenClientProfile: (clientId: string) => void;
  onTriggerNotification: (msg: string) => void;
}

export default function ClientsTab({ clients, onOpenClientProfile, onTriggerNotification }: ClientsTabProps) {
  // Filtering States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCompliance, setSelectedCompliance] = useState('All Statuses');
  const [selectedEntity, setSelectedEntity] = useState('All Entities');
  const [selectedRisk, setSelectedRisk] = useState('All Risks');
  const [selectedIndustry, setSelectedIndustry] = useState('All Industries');

  // Mitigation state for expiring VAT certificates
  const [criticalVatMitigated, setCriticalVatMitigated] = useState(false);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Derive unique industries for dropdown
  const industries = useMemo(() => {
    const list = new Set(clients.map(c => c.industry));
    return ['All Industries', ...Array.from(list)];
  }, [clients]);

  // Perform active filtering on Client Table
  const filteredClients = useMemo(() => {
    return clients.filter(client => {
      // Search Box match
      const matchesSearch = client.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            client.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            client.assignedStaff.name.toLowerCase().includes(searchQuery.toLowerCase());

      // Compliance level filter
      let matchesCompliance = true;
      if (selectedCompliance !== 'All Statuses') {
        matchesCompliance = client.complianceStatus.toLowerCase() === selectedCompliance.toLowerCase();
      }

      // Entity type filter
      let matchesEntity = true;
      if (selectedEntity !== 'All Entities') {
        matchesEntity = client.entityType.toLowerCase() === selectedEntity.toLowerCase();
      }

      // Risk filters
      let matchesRisk = true;
      if (selectedRisk !== 'All Risks') {
        matchesRisk = client.riskLevel.toLowerCase() === selectedRisk.replace('All ', '').toLowerCase();
      }

      // Industry match
      let matchesIndustry = true;
      if (selectedIndustry !== 'All Industries') {
        matchesIndustry = client.industry.toLowerCase() === selectedIndustry.toLowerCase();
      }

      return matchesSearch && matchesCompliance && matchesEntity && matchesRisk && matchesIndustry;
    });
  }, [clients, searchQuery, selectedCompliance, selectedEntity, selectedRisk, selectedIndustry]);

  // Slice for pagination
  const paginatedClients = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredClients.slice(start, start + itemsPerPage);
  }, [filteredClients, currentPage]);

  const totalPages = Math.ceil(filteredClients.length / itemsPerPage) || 1;

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCompliance('All Statuses');
    setSelectedEntity('All Entities');
    setSelectedRisk('All Risks');
    setSelectedIndustry('All Industries');
    setCurrentPage(1);
    onTriggerNotification('Portfolio filters successfully reset.');
  };

  const handleMitigateVat = () => {
    setCriticalVatMitigated(true);
    onTriggerNotification('Emergency VAT renewal dispatched to BioGrowth Labs, CyberDyne, and Stark.');
  };

  const handleActionClick = (e: React.MouseEvent, client: Client) => {
    e.stopPropagation();
    onOpenClientProfile(client.id);
  };

  return (
    <div className="space-y-6">
      
      {/* Portfolio Title row */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-end gap-4 mb-2">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="bg-[#4edea3]/10 text-[#4edea3] font-mono text-[11px] px-2.5 py-0.5 rounded-full border border-[#4edea3]/35 font-bold tracking-wider">
              124 TOTAL CLIENTS
            </span>
            <span className="text-[#c7c4d7] text-xs font-medium">• Updated 2m ago</span>
          </div>
          <h2 className="text-xl font-bold text-[#e4e1e6] tracking-tight">Active Portfolio View</h2>
        </div>

        {/* Action button triggers */}
        <div className="flex gap-2">
          <button 
            onClick={() => onTriggerNotification('Export of portfolio dispatched. Spreadsheet generated.')}
            className="flex items-center gap-2 px-3 py-1.5 bg-[#1b1b1e] border border-[#464554]/60 hover:bg-[#2a2a2d] text-[#e4e1e6] text-[11px] font-bold tracking-wider uppercase rounded-md transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">download</span> Export Data
          </button>
          <button 
            onClick={() => onTriggerNotification('Opening saved filter configurations...')}
            className="flex items-center gap-2 px-3 py-1.5 bg-[#1b1b1e] border border-[#464554]/60 hover:bg-[#2a2a2d] text-[#e4e1e6] text-[11px] font-bold tracking-wider uppercase rounded-md transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">filter_list</span> Saved Views
          </button>
        </div>
      </div>

      {/* Main client workflow area, includes Sidebar drawer on the right (Desktop view) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Column: Filter bar + client table (3/4 width) */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Active Filter Input box */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 p-4 bg-[#1f1f22] border border-[#464554]/50 rounded-xl">
            
            {/* Search Box on Filter Card */}
            <div className="flex flex-col gap-1 sm:col-span-2 lg:col-span-5 relative mb-2">
              <span className="material-symbols-outlined absolute left-3 top-[37px] -translate-y-1/2 text-[#908fa0] text-sm">search</span>
              <input 
                type="text"
                placeholder="Search by client name, industry, or staff..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                className="w-full bg-[#131316] border border-[#464554]/50 rounded-lg py-2 pl-9 pr-4 text-xs font-sans text-white focus:ring-1 focus:ring-[#4edea3] focus:border-[#4edea3] outline-none placeholder:text-[#908fa0]/50"
              />
            </div>

            {/* Selector 1: Compliance */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-[#c7c4d7] tracking-wider">COMPLIANCE STATUS</label>
              <select 
                value={selectedCompliance}
                onChange={(e) => { setSelectedCompliance(e.target.value); setCurrentPage(1); }}
                className="bg-[#353438]/50 border border-[#464554]/40 rounded-lg py-2 px-3 text-xs text-white focus:ring-1 focus:ring-[#4edea3] outline-none font-sans cursor-pointer"
              >
                <option>All Statuses</option>
                <option value="Compliant">Compliant</option>
                <option value="Missing Docs">Missing Docs</option>
                <option value="Overdue">Overdue</option>
              </select>
            </div>

            {/* Selector 2: Entity Type */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-[#c7c4d7] tracking-wider">ENTITY TYPE</label>
              <select 
                value={selectedEntity}
                onChange={(e) => { setSelectedEntity(e.target.value); setCurrentPage(1); }}
                className="bg-[#353438]/50 border border-[#464554]/40 rounded-lg py-2 px-3 text-xs text-white focus:ring-1 focus:ring-[#4edea3] outline-none font-sans cursor-pointer"
              >
                <option>All Entities</option>
                <option value="LLC">LLC</option>
                <option value="Corp">Corp</option>
                <option value="Partnership">Partnership</option>
              </select>
            </div>

            {/* Selector 3: Risk Level */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-[#c7c4d7] tracking-wider">RISK LEVEL</label>
              <select 
                value={selectedRisk}
                onChange={(e) => { setSelectedRisk(e.target.value); setCurrentPage(1); }}
                className="bg-[#353438]/50 border border-[#464554]/40 rounded-lg py-2 px-3 text-xs text-white focus:ring-1 focus:ring-[#4edea3] outline-none font-sans cursor-pointer"
              >
                <option>All Risks</option>
                <option value="All High">High</option>
                <option value="All Med">Medium</option>
                <option value="All Low">Low</option>
              </select>
            </div>

            {/* Selector 4: Industry */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-[#c7c4d7] tracking-wider">INDUSTRY</label>
              <select 
                value={selectedIndustry}
                onChange={(e) => { setSelectedIndustry(e.target.value); setCurrentPage(1); }}
                className="bg-[#353438]/50 border border-[#464554]/40 rounded-lg py-2 px-3 text-xs text-white focus:ring-1 focus:ring-[#4edea3] outline-none font-sans cursor-pointer"
              >
                {industries.map(ind => (
                  <option key={ind} value={ind}>{ind}</option>
                ))}
              </select>
            </div>

            {/* Reset Button */}
            <div className="flex items-end">
              <button 
                onClick={handleResetFilters}
                className="w-full bg-[#353438]/60 border border-[#464554] hover:bg-[#464554] py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider text-[#4edea3] transition-all cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          </div>

          {/* Core Datatable Grid representing High density SaaS style */}
          <div className="bg-[#1b1b1e] border border-[#464554]/60 rounded-xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#2a2a2d]/40 border-b border-[#464554]/50 text-[#c7c4d7] text-[10px] font-bold tracking-widest uppercase">
                    <th className="py-4 px-6">Client Name</th>
                    <th className="py-4 px-6">Assigned Manager</th>
                    <th className="py-4 px-6">Compliance Health</th>
                    <th className="py-4 px-6 text-center">Risk Factor</th>
                    <th className="py-4 px-6">Next Deadline</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#464554]/30 text-xs">
                  {paginatedClients.length > 0 ? (
                    paginatedClients.map((client) => {
                      const isHighRisk = client.riskLevel === 'HIGH';
                      const isLowRisk = client.riskLevel === 'LOW';
                      
                      // Custom colors based on compliance status
                      let healthColor = 'bg-[#4edea3]';
                      let labelColor = 'text-[#4edea3]';
                      if (client.complianceStatus === 'Missing Docs') {
                        healthColor = 'bg-[#ffb4ab]';
                        labelColor = 'text-[#ffb4ab]';
                      } else if (client.complianceStatus === 'Overdue') {
                        healthColor = 'bg-[#93000a]';
                        labelColor = 'text-[#ff8f8f]';
                      }

                      return (
                        <tr 
                          key={client.id}
                          onClick={() => onOpenClientProfile(client.id)}
                          className="hover:bg-[#4edea3]/5 transition-colors cursor-pointer group"
                        >
                          {/* Client Name & Tag */}
                          <td className="py-4.5 px-6">
                            <div className="flex flex-col">
                              <span className="font-semibold text-white group-hover:text-[#4edea3] transition-colors truncate max-w-[200px]">
                                {client.name}
                              </span>
                              <span className="text-[10px] text-[#908fa0] font-mono uppercase tracking-wide">
                                {client.industry}
                              </span>
                            </div>
                          </td>

                          {/* Member Avatar */}
                          <td className="py-4.5 px-6">
                            <div className="flex items-center gap-2.5">
                              {client.assignedStaff.avatarUrl ? (
                                <img 
                                  src={client.assignedStaff.avatarUrl} 
                                  alt={client.assignedStaff.name} 
                                  referrerPolicy="no-referrer"
                                  className="w-7 h-7 rounded-full border border-[#464554]/40 object-cover"
                                />
                              ) : (
                                <div className="w-7 h-7 rounded-full bg-[#8083ff]/10 text-[#c0c1ff] flex items-center justify-center font-bold text-[10px] border border-[#464554]/40">
                                  {client.assignedStaff.initials}
                                </div>
                              )}
                              <span className="text-xs text-[#e4e1e6] block truncate">{client.assignedStaff.name}</span>
                            </div>
                          </td>

                          {/* Progress Health bar */}
                          <td className="py-4.5 px-6">
                            <div className="flex flex-col gap-1.5">
                              <div className="w-full max-w-[140px] h-1.5 bg-[#1f1f22] rounded-full overflow-hidden">
                                <div 
                                  className={`h-full ${healthColor} shadow-[0_0_8px_rgba(78,222,163,0.3)]`}
                                  style={{ width: `${client.complianceRate}%` }}
                                ></div>
                              </div>
                              <span className={`text-[10px] font-mono uppercase font-semibold ${labelColor}`}>
                                {client.complianceLabel}
                              </span>
                            </div>
                          </td>

                          {/* AI Risk matrix */}
                          <td className="py-4.5 px-6">
                            <div className="flex flex-col items-center justify-center gap-1">
                              <div className="flex items-center gap-1 text-white">
                                <span className="material-symbols-outlined text-[14px] text-[#ddb8ff]" style={{ fontVariationSettings: "'FILL' 1" }}>
                                  auto_awesome
                                </span>
                                <span className="font-mono text-xs font-bold font-mono">{client.riskScore < 10 ? `0${client.riskScore}` : client.riskScore}</span>
                              </div>
                              <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                                isHighRisk 
                                  ? 'bg-[#93000a]/20 text-[#ffb4ab] border border-[#ffb4ab]/30'
                                  : isLowRisk 
                                    ? 'bg-[#005236]/30 text-[#4edea3] border border-[#0d9488]/30'
                                    : 'bg-[#c0c1ff]/10 text-[#c0c1ff] border border-[#8083ff]/20'
                              }`}>
                                {client.riskLevel}
                              </span>
                            </div>
                          </td>

                          {/* Deadlines info */}
                          <td className="py-4.5 px-6">
                            <div className="flex flex-col">
                              <span className={`text-xs font-semibold ${isHighRisk ? 'text-[#ffb4ab]' : 'text-white'}`}>
                                {client.nextDeadline}
                              </span>
                              <span className="text-[10px] text-[#908fa0]">{client.nextDeadlineLabel}</span>
                            </div>
                          </td>

                          {/* Row actions */}
                          <td className="py-4.5 px-6 text-right" onClick={(e) => e.stopPropagation()}>
                            <div className="flex items-center justify-end gap-1.5">
                              <button 
                                onClick={(e) => handleActionClick(e, client)}
                                className="p-1.5 text-[#908fa0] hover:text-[#4edea3] hover:bg-[#4edea3]/10 rounded-lg transition-colors border-none bg-transparent cursor-pointer"
                              >
                                <Eye size={16} />
                              </button>
                              <button 
                                onClick={(e) => handleActionClick(e, client)}
                                className={`px-2.5 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer border ${
                                  isHighRisk 
                                    ? 'bg-[#93000a] text-white hover:opacity-90 border-[#ffb4ab]/30 shadow-md shadow-[#93000a]/20' 
                                    : 'bg-[#1f1f22] text-[#e4e1e6] hover:border-[#4edea3] hover:text-[#4edea3] border-[#464554]'
                                }`}
                              >
                                {isHighRisk ? 'Urgent' : 'Review'}
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={6} className="text-center py-10 text-xs text-[#908fa0]">
                        No client records matching the selected compliance, industry, or search query.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination footer block */}
            <div className="p-4 bg-[#1f1f22]/30 border-t border-[#464554]/50 flex justify-between items-center flex-col sm:flex-row gap-3">
              <div className="text-[10px] text-[#908fa0] font-mono uppercase tracking-widest">
                SHOWING {(currentPage - 1) * itemsPerPage + 1}-{Math.min(currentPage * itemsPerPage, filteredClients.length)} OF {filteredClients.length} ENTITIES
              </div>
              
              <div className="flex gap-1.5 items-center">
                <button 
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(c => Math.max(c - 1, 1))}
                  className="p-1 text-[#908fa0] hover:text-[#4edea3] hover:bg-[#4edea3]/10 rounded-lg transition-colors border-none bg-transparent cursor-pointer disabled:opacity-30"
                >
                  <span className="material-symbols-outlined text-sm">chevron_left</span>
                </button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                  <button
                    key={p}
                    onClick={() => setCurrentPage(p)}
                    className={`w-8 h-8 flex items-center justify-center font-mono text-[11px] font-bold rounded-lg border-none cursor-pointer ${
                      currentPage === p
                        ? 'bg-[#4edea3] text-black shadow-md shadow-[#4edea3]/20 font-bold'
                        : 'text-[#908fa0] bg-[#1f1f22] hover:bg-[#2a2a2d]'
                    }`}
                  >
                    {p}
                  </button>
                ))}

                <button 
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(c => Math.min(c + 1, totalPages))}
                  className="p-1 text-[#908fa0] hover:text-[#4edea3] hover:bg-[#4edea3]/10 rounded-lg transition-colors border-none bg-transparent cursor-pointer disabled:opacity-30"
                >
                  <span className="material-symbols-outlined text-sm">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: AI Sidebar / Insights Drawer (1/4 width) */}
        <div className="lg:col-span-1">
          <aside className="bg-[#1f1f22] border border-[#464554]/60 rounded-xl p-5 space-y-6 shadow-xl backdrop-blur-xl">
            
            <div className="flex items-center gap-2 pb-4 border-b border-[#464554]/30">
              <span className="material-symbols-outlined text-[#ddb8ff]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
              <h4 className="text-xs font-bold tracking-widest text-white uppercase">Client Insights</h4>
            </div>

            {/* Critical attention pulsing panel */}
            {!criticalVatMitigated ? (
              <div className="p-4 bg-[#93000a]/10 border border-[#ffb4ab]/20 rounded-xl relative overflow-hidden animate-pulse">
                <div className="flex items-center gap-2 text-[#ffb4ab] mb-2 font-bold text-xs">
                  <AlertTriangle size={15} />
                  <span>CRITICAL ATTENTION</span>
                </div>
                <p className="text-xs text-[#e4e1e6] leading-relaxed">
                  3 clients flagged for immediate attention due to expiring <span className="font-bold text-[#ffb4ab]">VAT certs</span> within 48 hours.
                </p>
                <button 
                  onClick={handleMitigateVat}
                  className="mt-4 w-full py-2 bg-[#ffb4ab] hover:bg-[#ffb4ab]/90 text-[#690005] text-[10px] font-bold rounded-lg transition-all"
                >
                  MITIGATE NOW
                </button>
              </div>
            ) : (
              <div className="p-4 bg-[#005236]/20 border border-[#4edea3]/40 rounded-xl text-center text-xs space-y-1">
                <CheckCircle2 className="mx-auto text-[#4edea3]" size={20} />
                <p className="font-bold text-[#4edea3]">Mitigation Deployed</p>
                <p className="text-[#c7c4d7] text-[11px]">Renewals queued and active.</p>
              </div>
            )}

            {/* Health indicators summary stats */}
            <div className="space-y-3">
              <h5 className="text-[10px] font-bold text-[#908fa0] tracking-wider uppercase">Portfolio Health Summary</h5>
              
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3.5 bg-[#131316] rounded-xl border border-[#464554]/30">
                  <span className="text-[9px] text-[#908fa0] uppercase tracking-wide">STABLE RATIO</span>
                  <div className="text-2xl font-bold text-[#4edea3] mt-1">88%</div>
                </div>
                <div className="p-3.5 bg-[#131316] rounded-xl border border-[#464554]/30">
                  <span className="text-[9px] text-[#908fa0] uppercase tracking-wide">RISK TREND</span>
                  <div className="text-2xl font-bold text-[#ffb4ab] mt-1">+4.2%</div>
                </div>
              </div>
            </div>

            {/* Smart suggestions */}
            <div className="space-y-3">
              <h5 className="text-[10px] font-bold text-[#908fa0] tracking-wider uppercase">AI Recommendations</h5>
              
              <div 
                onClick={() => onOpenClientProfile('c2')}
                className="p-3 bg-[#131316] hover:bg-black/40 border border-[#464554]/40 rounded-xl cursor-pointer group transition-all"
              >
                <div className="flex gap-2.5 items-start">
                  <Lightbulb size={16} className="text-[#4edea3] group-hover:scale-110 transition-transform shrink-0" />
                  <div>
                    <h6 className="text-xs font-bold text-white group-hover:text-[#4edea3] transition-colors leading-tight">Review BioGrowth KYC</h6>
                    <p className="text-[10px] text-[#908fa0] mt-1 pr-1">Document mismatch detected in latest filing vs. registered entity ID.</p>
                  </div>
                </div>
              </div>

              <div 
                onClick={() => onTriggerNotification('Initializing batch archiver. 12 dormant records indexed...')}
                className="p-3 bg-[#131316] hover:bg-black/40 border border-[#464554]/40 rounded-xl cursor-pointer group transition-all"
              >
                <div className="flex gap-2.5 items-start">
                  <Zap size={16} className="text-[#4edea3] group-hover:scale-110 transition-transform shrink-0" />
                  <div>
                    <h6 className="text-xs font-bold text-white group-hover:text-[#4edea3] transition-colors leading-tight">Batch Archive Inactive</h6>
                    <p className="text-[10px] text-[#908fa0] mt-1 pr-1">12 entities show no transactional activity for 180+ days.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer monitoring */}
            <div className="pt-4 border-t border-[#464554]/20 flex items-center justify-between text-[10px] font-mono text-[#908fa0]">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#4edea3] animate-pulse shadow-[0_0_8px_rgba(78,222,163,0.5)]"></span>
                AI MONITORING ACTIVE
              </span>
              <span>v2.4.0</span>
            </div>

          </aside>
        </div>

      </div>

    </div>
  );
}
