import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, User, Upload, FileText, CheckCircle, AlertTriangle, Play, Sparkles, Server } from 'lucide-react';
import { Client, Staff } from '../types';

interface ClientProfileModalProps {
  clientId: string | null;
  clients: Client[];
  staff: Staff[];
  onClose: () => void;
  onUpdateClient: (updatedClient: Client) => void;
  onTriggerNotification: (msg: string) => void;
}

export default function ClientProfileModal({
  clientId,
  clients,
  staff,
  onClose,
  onUpdateClient,
  onTriggerNotification
}: ClientProfileModalProps) {
  
  const client = clients.find(c => c.id === clientId);

  if (!client) return null;

  // Form states initialized with client info
  const [name, setName] = useState(client.name);
  const [industry, setIndustry] = useState(client.industry);
  const [complianceRate, setComplianceRate] = useState(client.complianceRate);
  const [complianceStatus, setComplianceStatus] = useState(client.complianceStatus);
  const [riskLevel, setRiskLevel] = useState(client.riskLevel);
  const [riskScore, setRiskScore] = useState(client.riskScore);
  const [entityType, setEntityType] = useState(client.entityType);
  const [assignedStaffName, setAssignedStaffName] = useState(client.assignedStaff.name);

  // Upload micro simulator
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [customFiles, setCustomFiles] = useState<Array<{ name: string; size: string; status: string }>>([
    { name: 'Bank_Statement_April.pdf', size: '4.2 MB', status: client.missingDocsCount > 0 ? 'Mismatch Alert' : 'Verified' },
    { name: 'VAT_Certificate_2024.pdf', size: '1.8 MB', status: 'Verified' },
    { name: 'Form_1120_Draft.docx', size: '840 KB', status: 'Draft' }
  ]);

  // AI Re-audit state
  const [isAuditing, setIsAuditing] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      simulateUpload(files[0].name);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      simulateUpload(files[0].name);
    }
  };

  const simulateUpload = (fileName: string) => {
    setUploadProgress(10);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev === null) return 10;
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setUploadProgress(null);
            setCustomFiles(prevFiles => [
              { name: fileName, size: '2.5 MB', status: 'Uploaded' },
              ...prevFiles
            ]);
            // Increment compliance as more documents are submitted!
            const nextRate = Math.min(complianceRate + 10, 100);
            setComplianceRate(nextRate);
            if (nextRate >= 90) {
              setComplianceStatus('Compliant');
            }
            onTriggerNotification(`Document "${fileName}" processed & integrated. Compliance adjusted to ${nextRate}%.`);
          }, 300);
          return 100;
        }
        return prev + 30;
      });
    }, 200);
  };

  const handleAiAudit = () => {
    setIsAuditing(true);
    setTimeout(() => {
      setIsAuditing(false);
      // Resolve document errors dynamically using AI!
      setCustomFiles(prev => prev.map(f => {
        if (f.status === 'Mismatch Alert') {
          return { ...f, status: 'Verified' };
        }
        return f;
      }));
      setComplianceRate(100);
      setComplianceStatus('Compliant');
      setRiskScore(Math.max(riskScore - 30, 2));
      setRiskLevel('LOW');
      onTriggerNotification(`Gemini-API parsed structural schema values. Anomaly resolved.`);
    }, 1500);
  };

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();

    // Determine standard custom tags
    const rateLabel = `${complianceRate}% ${complianceStatus === 'Compliant' ? 'COMPLIANT' : complianceStatus === 'Missing Docs' ? 'ACTION REQ' : 'HEAVY RISK'}`;

    // Get initials
    const initials = assignedStaffName.split(' ').map(n => n[0]).join('').toUpperCase();

    const updated: Client = {
      ...client,
      name,
      industry: industry.toUpperCase(),
      complianceRate,
      complianceStatus,
      complianceLabel: rateLabel,
      riskLevel,
      riskScore,
      entityType,
      assignedStaff: {
        name: assignedStaffName,
        initials
      },
      missingDocsCount: customFiles.filter(f => f.status === 'Mismatch Alert').length
    };

    onUpdateClient(updated);
    onClose();
    onTriggerNotification(`Profile data saved for ${name}.`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 150 }}
        className="w-full max-w-2xl bg-[#1c1c1e] border-l border-[#464554]/60 h-[calc(100vh-2rem)] rounded-l-2xl shadow-2xl flex flex-col justify-between overflow-hidden relative"
      >
        {/* Glow border detail */}
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#4edea3] via-[#0d9488]/30 to-transparent"></div>

        {/* Modal Drawer Header */}
        <div className="p-6 border-b border-[#464554]/40 flex justify-between items-center bg-[#131316]/40 pl-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs uppercase font-mono font-bold tracking-widest text-[#4edea3]">
                {entityType} Node Inspection
              </span>
              <span className="text-[#908fa0] text-xs">· ID: {client.id}</span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">{name}</h2>
          </div>
          
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-[#353438]/50 text-[#908fa0] hover:text-white rounded-lg transition-colors border-none bg-transparent cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrolling Workspace */}
        <div className="flex-grow overflow-y-auto p-6 pl-8 space-y-6">
          
          {/* Section 1: Core Parameters forms */}
          <form id="client-edit-form" onSubmit={handleSaveChanges} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Field: Client Name */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-[#c7c4d7] tracking-wider uppercase">CLIENT LEGAL NAME</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-[#131316] border border-[#464554]/60 rounded-lg py-2 px-3 text-xs text-white outline-none focus:border-[#4edea3]"
              />
            </div>

            {/* Field: Industry */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-[#c7c4d7] tracking-wider uppercase">INDUSTRY CLASSIFICATION</label>
              <input 
                type="text" 
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                required
                className="w-full bg-[#131316] border border-[#464554]/60 rounded-lg py-2 px-3 text-xs text-white outline-none focus:border-[#4edea3] uppercase"
              />
            </div>

            {/* Field: Assigned Staff Dropdown */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-[#c7c4d7] tracking-wider uppercase">ASSIGNED CONTROLLER</label>
              <select 
                value={assignedStaffName}
                onChange={(e) => setAssignedStaffName(e.target.value)}
                className="w-full bg-[#131316] border border-[#464554]/60 rounded-lg py-2 px-3 text-xs text-white outline-none focus:border-[#4edea3] cursor-pointer"
              >
                {staff.map(member => (
                  <option key={member.id} value={member.name}>{member.name}</option>
                ))}
              </select>
            </div>

            {/* Field: Entity Type */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-[#c7c4d7] tracking-wider uppercase">LEGAL BASIS ENTITY</label>
              <select 
                value={entityType}
                onChange={(e: any) => setEntityType(e.target.value)}
                className="w-full bg-[#131316] border border-[#464554]/60 rounded-lg py-2 px-3 text-xs text-white outline-none focus:border-[#4edea3] cursor-pointer"
              >
                <option value="LLC">LLC</option>
                <option value="Corp">Corp / Inc.</option>
                <option value="Partnership">Partnership</option>
              </select>
            </div>

            {/* Range: Compliance sliders */}
            <div className="space-y-1.5 md:col-span-2 p-4 bg-[#131316]/50 rounded-xl border border-[#464554]/20 mt-2">
              <div className="flex justify-between text-[11px] font-bold text-[#c7c4d7]">
                <span className="uppercase tracking-wider">COMPLIANCE METRIC</span>
                <span className="text-[#4edea3] font-mono">{complianceRate}% Rate</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={complianceRate}
                onChange={(e) => setComplianceRate(parseInt(e.target.value))}
                className="w-full accent-[#4edea3] h-1.5 bg-[#2a2a2d] rounded-lg cursor-pointer"
              />
              
              <div className="flex gap-4 items-center pt-2">
                <div className="flex-1 space-y-1">
                  <label className="text-[9px] font-mono font-bold text-[#908fa0] uppercase tracking-wider block">COMPLIANCE CLASS</label>
                  <select 
                    value={complianceStatus}
                    onChange={(e: any) => setComplianceStatus(e.target.value)}
                    className="w-full bg-[#131316] border border-[#464554]/60 rounded-lg py-1 px-2.5 text-[11px] text-white outline-none cursor-pointer"
                  >
                    <option value="Compliant">Compliant</option>
                    <option value="Missing Docs">Missing Docs</option>
                    <option value="Overdue">Overdue</option>
                  </select>
                </div>

                <div className="flex-1 space-y-1">
                  <label className="text-[9px] font-mono font-bold text-[#908fa0] uppercase tracking-wider block">RISK CLASS</label>
                  <select 
                    value={riskLevel}
                    onChange={(e: any) => setRiskLevel(e.target.value)}
                    className="w-full bg-[#131316] border border-[#464554]/60 rounded-lg py-1 px-2.5 text-[11px] text-white outline-none cursor-pointer"
                  >
                    <option value="LOW">Low</option>
                    <option value="MED">Medium</option>
                    <option value="HIGH">High</option>
                  </select>
                </div>
              </div>
            </div>

          </form>

          {/* Section 2: Files inspection & Upload zone */}
          <div className="space-y-4 pt-4 border-t border-[#464554]/30">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white flex items-center gap-2">
              <FileText size={15} className="text-[#4edea3]" />
              Document Vault Directory
            </h3>

            {/* Document listings table */}
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {customFiles.map((f, i) => {
                const isMismatch = f.status === 'Mismatch Alert';
                let tagClass = 'bg-[#353438] text-white';
                if (isMismatch) tagClass = 'bg-[#93000a] text-[#ffdad6]';
                if (f.status === 'Verified') tagClass = 'bg-[#005236]/30 text-[#4edea3]';
                if (f.status === 'Uploaded') tagClass = 'bg-[#8083ff]/20 text-[#c0c1ff]';

                return (
                  <div key={i} className="flex justify-between items-center p-3 bg-[#131316]/40 rounded-xl border border-[#464554]/30 hover:border-[#908fa0]/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-[#908fa0] text-xl">file_present</span>
                      <div>
                        <p className="text-xs font-semibold text-[#e4e1e6] font-mono">{f.name}</p>
                        <p className="text-[10px] text-[#908fa0] mt-0.5">{f.size}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wide font-sans ${tagClass}`}>
                        {f.status}
                      </span>
                      
                      {/* Special AI mitigate button for mismatch alerts */}
                      {isMismatch && (
                        <button 
                          onClick={handleAiAudit}
                          disabled={isAuditing}
                          className="flex items-center gap-1.5 px-3 py-1 bg-[#4edea3] text-black font-semibold text-[10px] uppercase rounded hover:brightness-105 border-none cursor-pointer"
                        >
                          {isAuditing ? (
                            <div className="w-3 h-3 border border-black border-t-transparent rounded-full animate-spin"></div>
                          ) : (
                            <>
                              <Sparkles size={11} /> Re-Audit
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Drag and Drop Box */}
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-xl p-6 text-center transition-all ${
                isDragging 
                  ? 'border-[#4edea3] bg-[#4edea3]/5' 
                  : 'border-[#464554]/60 hover:border-[#908fa0]/60 bg-[#131316]/20'
              }`}
            >
              <input 
                type="file" 
                id="file-input-el" 
                className="hidden" 
                onChange={handleFileSelect}
                accept=".pdf,.docx,.doc,.xlsx,.xls,.png,.jpg"
              />
              
              <label htmlFor="file-input-el" className="cursor-pointer space-y-2 block">
                <Upload className="mx-auto text-[#4edea3] animate-bounce" size={24} />
                <div>
                  <p className="text-xs font-semibold text-[#e4e1e6]">Click to upload or drag files here</p>
                  <p className="text-[10px] text-[#908fa0] mt-1 font-sans">Supports PDF, XLSX, DOCX up to 10MB</p>
                </div>
              </label>

              {uploadProgress !== null && (
                <div className="mt-4 space-y-1.5 max-w-xs mx-auto">
                  <div className="flex justify-between text-[10px] font-mono text-[#4edea3]">
                    <span>Uploading sheet parameters...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="w-full h-1 bg-[#131316] rounded-full overflow-hidden">
                    <div className="h-full bg-[#4edea3] transition-all" style={{ width: `${uploadProgress}%` }}></div>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Modal Drawer Footer */}
        <div className="p-5 pl-8 border-t border-[#464554]/40 bg-[#131316]/50 flex justify-between gap-3">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#908fa0] uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#4edea3] animate-pulse"></span>
            Autosaved to Ledger
          </div>

          <div className="flex gap-2">
            <button 
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-[#353438] hover:bg-[#464554] text-[#e4e1e6] font-bold text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer border-none"
            >
              Cancel
            </button>
            <button 
              type="submit"
              form="client-edit-form"
              className="px-5 py-2 bg-[#4edea3] hover:brightness-105 text-black font-bold text-xs uppercase tracking-wider rounded-lg transition-all shadow-md shadow-[#4edea3]/20 cursor-pointer border-none"
            >
              Save Profile Settings
            </button>
          </div>
        </div>

      </motion.div>
    </div>
  );
}
