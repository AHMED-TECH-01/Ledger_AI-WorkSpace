import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Edit, Sparkles, Check, CheckCircle2, ChevronLeft, ChevronRight, Filter, AlertTriangle, Calendar as CalendarIcon, User, Plus } from 'lucide-react';
import { CalendarEvent } from '../types';

interface CalendarTabProps {
  events: CalendarEvent[];
  onTriggerNotification: (msg: string) => void;
  onAddEvent: (newEvent: CalendarEvent) => void;
}

export default function CalendarTab({ events, onTriggerNotification, onAddEvent }: CalendarTabProps) {
  const [selectedDayNum, setSelectedDayNum] = useState<number>(18); // Default to Corporate Tax Filing (Oct 18)
  const [repairState, setRepairState] = useState<'idle' | 'repairing' | 'completed'>('idle');
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false);

  // New event schedule state
  const [formName, setFormName] = useState('');
  const [formType, setFormType] = useState<'VAT' | 'Payroll' | 'Annual Disclosure' | 'Hard Deadline'>('VAT');
  const [formDay, setFormDay] = useState<'3' | '10' | '15' | '22' | '29'>('22');

  // Currently selected event
  const activeEvent = useMemo(() => {
    return events.find(e => e.day === selectedDayNum) || null;
  }, [events, selectedDayNum]);

  // Calendar cells generation logic for October 2024
  // October 2024 starts on Tuesday (1st)
  // Let's formulate cells:
  // Sept gray days: 29, 30 (2 days)
  // Oct active days: 1 to 31 (31 days)
  // Nov gray days: 1, 2 (2 days)
  const calendarCells = useMemo(() => {
    const list = [];
    
    // September bleed
    list.push({ day: 29, month: 'prev', label: '29', isBleed: true });
    list.push({ day: 30, month: 'prev', label: '30', isBleed: true });

    // October days
    for (let d = 1; d <= 31; d++) {
      const dayEvent = events.find(e => e.day === d);
      list.push({
        day: d,
        month: 'current',
        label: d.toString(),
        isBleed: false,
        event: dayEvent
      });
    }

    // November bleed
    list.push({ day: 1, month: 'next', label: '1', isBleed: true });
    list.push({ day: 2, month: 'next', label: '2', isBleed: true });

    return list;
  }, [events]);

  const handleCellClick = (cell: typeof calendarCells[0]) => {
    if (cell.isBleed) return;
    setSelectedDayNum(cell.day);
    if (cell.event) {
      setRepairState('idle'); // Reset smart action on changing event
    }
  };

  const handleAutoRepair = () => {
    setRepairState('repairing');
    setTimeout(() => {
      setRepairState('completed');
      onTriggerNotification('15 affected entities corrected. Missing headers synchronized and verified.');
    }, 1800);
  };

  const handleCreateDeadline = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName) return;

    const dayNum = parseInt(formDay);
    const newEv: CalendarEvent = {
      id: `ev-custom-${Date.now()}`,
      title: formName,
      type: formType,
      day: dayNum,
      dateString: `October ${dayNum}, 2024`,
      details: 'Custom scheduled compliance milestone.',
      nonCompliantCount: 0,
      verifiedCount: 12,
      aiInsights: 'Milestone recorded in central FiscalStream queue.'
    };

    onAddEvent(newEv);
    setIsSchedulerOpen(false);
    setSelectedDayNum(dayNum);
    setFormName('');
    onTriggerNotification(`Milestone scheduled: "${formName}" for Oct ${dayNum}.`);
  };

  return (
    <div className="relative min-h-[calc(100vh-10rem)]">
      
      {/* Calendar Layout split pane */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Side: Calendar Month View Grid (3/4 width) */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Header controls */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#1f1f22]/30 p-4 border border-[#464554]/30 rounded-xl">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-bold text-white">October 2024</h2>
              
              <div className="flex gap-1 bg-[#131316] border border-[#464554]/40 rounded-lg p-0.5">
                <button 
                  onClick={() => onTriggerNotification('Moving to September 2024 archive...')}
                  className="p-1 hover:bg-[#1f1f22] rounded transition-colors text-[#908fa0] border-none bg-transparent cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <button 
                  onClick={() => onTriggerNotification('Moving to November 2024 pipeline...')}
                  className="p-1 hover:bg-[#1f1f22] rounded transition-colors text-[#908fa0] border-none bg-transparent cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex bg-[#131316] p-0.5 border border-[#464554]/50 rounded-lg">
                <button className="px-3.5 py-1 text-[11px] font-bold uppercase text-[#4edea3] bg-[#2a2a2d] rounded-md border-none cursor-pointer">Month</button>
                <button onClick={() => onTriggerNotification('Week view loaded')} className="px-3 py-1 text-[11px] font-bold uppercase text-[#908fa0] hover:text-white transition-colors border-none bg-transparent cursor-pointer">Week</button>
                <button onClick={() => onTriggerNotification('Detailed list of active deadlines loaded')} className="px-3 py-1 text-[11px] font-bold uppercase text-[#908fa0] hover:text-white transition-colors border-none bg-transparent cursor-pointer">List</button>
              </div>

              <button 
                onClick={() => onTriggerNotification('Filters applied for client types.')}
                className="flex items-center gap-2 px-3.5 py-1.5 bg-[#1b1b1e] border border-[#464554]/60 rounded-lg text-[11px] font-bold uppercase tracking-wider text-white hover:bg-[#2a2a2d] cursor-pointer"
              >
                <Filter size={14} /> Filter
              </button>
            </div>
          </div>

          {/* Grid Container */}
          <div className="bg-[#1b1b1e] border border-[#464554]/60 rounded-xl p-5 shadow-xl">
            
            {/* Days header column labels */}
            <div className="grid grid-cols-7 border-b border-[#464554]/40 pb-2 mb-2 text-center text-[10px] font-bold tracking-widest uppercase text-[#908fa0]">
              <div>Sun</div>
              <div>Mon</div>
              <div>Tue</div>
              <div>Wed</div>
              <div>Thu</div>
              <div>Fri</div>
              <div>Sat</div>
            </div>

            {/* Calendar Cells 7 columns */}
            <div className="grid grid-cols-7 auto-rows-fr gap-px bg-[#464554]/20 border border-[#464554]/20 rounded-lg overflow-hidden">
              {calendarCells.map((cell, idx) => {
                const isSelected = selectedDayNum === cell.day && !cell.isBleed;
                const hasEvent = cell.event;

                // Style indicators for events
                let badgeClass = '';
                if (hasEvent) {
                  if (hasEvent.type === 'Hard Deadline') {
                    badgeClass = 'bg-[#93000a]/20 border-l-[3px] border-[#ffb4ab] text-[#ffb4ab]';
                  } else {
                    badgeClass = 'bg-[#00a572]/15 border-l-[3px] border-[#4edea3] text-[#4edea3]';
                  }
                }

                return (
                  <div
                    key={`${cell.month}-${cell.day}-${idx}`}
                    onClick={() => handleCellClick(cell)}
                    className={`min-h-[85px] p-2.5 transition-all duration-200 cursor-pointer text-left flex flex-col justify-between ${
                      cell.isBleed 
                        ? 'bg-[#131316]/50 text-[#908fa0]/30 select-none' 
                        : 'bg-[#1b1b1e] text-[#e4e1e6] hover:bg-[#2a2a2d]'
                    } ${
                      isSelected ? 'ring-1 ring-[#4edea3] ring-inset bg-[#4edea3]/5' : ''
                    }`}
                  >
                    {/* Day number */}
                    <div className="flex justify-between items-start font-mono text-xs font-semibold">
                      <span>{cell.label}</span>
                      {hasEvent && hasEvent.type === 'Hard Deadline' && (
                        <span className="material-symbols-outlined text-[#ffb4ab] text-xs font-bold font-mono">priority_high</span>
                      )}
                    </div>

                    {/* Mini event box badge as requested */}
                    {hasEvent && (
                      <div className={`mt-2 py-1 px-1.5 rounded text-[9px] font-semibold truncate ${badgeClass}`}>
                        {hasEvent.title}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Calendar Legend indicators */}
            <div className="mt-5 pt-4 border-t border-[#464554]/40 flex gap-5 items-center flex-wrap">
              <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-[#908fa0] uppercase">
                <div className="w-2.5 h-2.5 rounded-full bg-[#4edea3]"></div>
                <span>VAT Returns</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-[#908fa0] uppercase">
                <div className="w-2.5 h-2.5 rounded-full bg-[#4edea3]/50"></div>
                <span>Payroll</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-[#908fa0] uppercase">
                <div className="w-2.5 h-2.5 rounded-full bg-[#4edea3]/20"></div>
                <span>Annual Disclosure</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-[#908fa0] uppercase">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ffb4ab]"></div>
                <span>Hard Deadline</span>
              </div>
            </div>

          </div>
        </div>

        {/* Right Column: Detailed panel side layout (1/4 width) */}
        <div className="lg:col-span-1">
          <aside className="bg-[#1f1f22] border border-[#464554]/60 rounded-xl p-5 h-full flex flex-col justify-between shadow-xl min-h-[500px]">
            
            {activeEvent ? (
              <div className="space-y-5">
                
                {/* Event Category Badge */}
                <div className="flex items-center justify-between pb-3 border-b border-[#464554]/30">
                  <span className={`px-2 py-0.5 rounded text-[10px] tracking-wider uppercase font-bold ${
                    activeEvent.type === 'Hard Deadline'
                      ? 'bg-[#ffb4ab]/20 text-[#ffb4ab] border border-[#ffb4ab]/30'
                      : 'bg-[#4edea3]/10 text-[#4edea3] border border-[#4edea3]/20'
                  }`}>
                    {activeEvent.type}
                  </span>
                  <span className="text-[10px] text-[#908fa0] font-mono leading-none">Oct {activeEvent.day}</span>
                </div>

                {/* Event details summary */}
                <div>
                  <h3 className="text-base font-bold text-white mb-1 leading-snug">{activeEvent.title}</h3>
                  <div className="flex items-center gap-1 text-[11px] text-[#c7c4d7] font-sans">
                    <CalendarIcon size={12} className="text-[#908fa0]" />
                    <span>{activeEvent.dateString}</span>
                  </div>
                  <p className="text-xs text-[#c7c4d7] mt-3 leading-relaxed">
                    {activeEvent.details}
                  </p>
                </div>

                {/* Status visualization bars */}
                {activeEvent.nonCompliantCount !== undefined && activeEvent.verifiedCount !== undefined && (
                  <div className="p-4 bg-[#131316] rounded-xl border border-[#464554]/40 space-y-3">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#908fa0]">Client Status</p>
                    
                    <div className="flex justify-between items-center text-xs">
                      <div>
                        <p className="text-lg font-bold text-[#ffb4ab]">
                          {repairState === 'completed' && activeEvent.id === 'ev4' ? '0' : activeEvent.nonCompliantCount}
                        </p>
                        <p className="text-[10px] text-[#908fa0]">Non-Compliant</p>
                      </div>
                      <div className="w-px h-6 bg-[#464554]/40"></div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-[#4edea3]">
                          {repairState === 'completed' && activeEvent.id === 'ev4' ? '22' : activeEvent.verifiedCount}
                        </p>
                        <p className="text-[10px] text-[#908fa0]">Verified</p>
                      </div>
                    </div>

                    {/* Progress visual ratio bar */}
                    <div className="w-full h-1 bg-[#2a2a2d] rounded-full overflow-hidden flex">
                      {repairState !== 'completed' && activeEvent.id === 'ev4' && (
                        <div className="h-full bg-[#ffb4ab]" style={{ width: '36%' }}></div>
                      )}
                      <div className="h-full bg-[#4edea3]" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                )}

                {/* AI insights subcard */}
                {activeEvent.aiInsights && (
                  <div className="p-4 bg-[#4edea3]/5 border border-[#4edea3]/20 rounded-xl space-y-1.5 relative overflow-hidden">
                    <div className="flex items-center gap-1 text-[#4edea3] font-bold text-[10px]">
                      <span className="material-symbols-outlined text-[15px] font-bold">auto_awesome</span>
                      <span>AI INSIGHTS</span>
                    </div>
                    <p className="text-xs text-[#e4e1e6] italic leading-relaxed">
                      "{activeEvent.aiInsights}"
                    </p>
                  </div>
                )}

                {/* AI Smart Batch Action (Oct 18 special interactive panel) */}
                {activeEvent.day === 18 && (
                  <div className="p-4 bg-[#2a2a2d]/40 border border-[#4edea3]/30 rounded-xl relative overflow-hidden shadow-md">
                    <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#4edea3] to-[#0d9488]/50"></div>
                    
                    <div className="flex items-center gap-1 text-[#4edea3] font-bold text-[10px] mb-2 tracking-wide font-sans">
                      <span className="material-symbols-outlined text-sm">auto_awesome</span>
                      <span>AI SMART BATCH ACTION</span>
                    </div>

                    <p className="text-[11px] text-[#c7c4d7] leading-relaxed mb-3">
                      FiscalStream AI detected 15 identical missing headers across your portfolio. This often occurs during Q4 onboarding transitions.
                    </p>

                    {/* Affected list visual stack */}
                    <div className="space-y-1.5 mb-4 text-[10px] font-mono">
                      <p className="text-[#908fa0] uppercase tracking-wider mb-1 font-bold">Top Intercepted Entities</p>
                      
                      <div className="flex items-center gap-2 p-1.5 bg-[#131316] rounded border border-[#464554]/30">
                        <div className="w-4 h-4 rounded-full bg-[#ffb4ab]/10 flex items-center justify-center font-bold text-[8px] text-[#ffb4ab]">A</div>
                        <span className="text-[#e4e1e6] truncate">Apex Systems</span>
                        {repairState === 'completed' && <span className="material-symbols-outlined text-xs text-[#4edea3] ml-auto">check_circle</span>}
                      </div>

                      <div className="flex items-center gap-2 p-1.5 bg-[#131316] rounded border border-[#464554]/30">
                        <div className="w-4 h-4 rounded-full bg-[#ffb4ab]/10 flex items-center justify-center font-bold text-[8px] text-[#ffb4ab]">G</div>
                        <span className="text-[#e4e1e6] truncate">Global Logistics</span>
                        {repairState === 'completed' && <span className="material-symbols-outlined text-xs text-[#4edea3] ml-auto">check_circle</span>}
                      </div>

                      <div className="flex items-center gap-2 p-1.5 bg-[#131316] rounded border border-[#464554]/30">
                        <div className="w-4 h-4 rounded-full bg-[#ffb4ab]/10 flex items-center justify-center font-bold text-[8px] text-[#ffb4ab]">S</div>
                        <span className="text-[#e4e1e6] truncate">Starlight Media</span>
                        {repairState === 'completed' && <span className="material-symbols-outlined text-xs text-[#4edea3] ml-auto">check_circle</span>}
                      </div>
                    </div>

                    {/* Action buttons */}
                    {repairState === 'idle' && (
                      <button 
                        onClick={handleAutoRepair}
                        className="w-full py-2.5 bg-[#4edea3] hover:brightness-110 text-black font-semibold text-[10px] tracking-wider uppercase rounded-lg shadow-md shadow-[#4edea3]/20 flex items-center justify-center gap-2 border-none cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-sm font-bold">bolt</span>
                        Auto-Repair Selected (15)
                      </button>
                    )}

                    {repairState === 'repairing' && (
                      <div className="flex flex-col items-center justify-center py-2 text-xs font-mono text-[#4edea3] gap-2">
                        <div className="w-5 h-5 border-2 border-[#4edea3] border-t-transparent rounded-full animate-spin"></div>
                        <span>Syncing missing headers...</span>
                      </div>
                    )}

                    {repairState === 'completed' && (
                      <div className="p-3 bg-[#4edea3]/10 border border-[#4edea3]/30 rounded-lg text-center text-xs font-bold text-[#4edea3] flex items-center justify-center gap-1.5">
                        <Check size={16} /> All Anomalies Auto-Fixed
                      </div>
                    )}

                  </div>
                )}

              </div>
            ) : (
              <div className="text-center py-12 text-xs text-[#908fa0] my-auto">
                Select any active day with circular milestone shapes to analyze compliance status reports and smart interventions.
              </div>
            )}

            {/* Manual Review bottom buttons */}
            <button 
              onClick={() => onTriggerNotification('Opening local auditing grid for custom queries...')}
              className="w-full py-2 text-[#908fa0] hover:text-white font-semibold text-[11px] uppercase tracking-wider bg-transparent border-none cursor-pointer flex items-center justify-center gap-1 mt-6"
            >
              <span className="material-symbols-outlined text-sm">visibility</span>
              Manual Review Mode
            </button>

          </aside>
        </div>

      </div>

      {/* Floating Action Button (FAB) relative layout positioned beautifully */}
      <button 
        onClick={() => setIsSchedulerOpen(true)}
        className="fixed bottom-6 right-6 lg:right-10 flex items-center gap-2 px-5 py-3.5 bg-[#0d9488] hover:bg-[#0f766e] text-white rounded-full shadow-2xl active:scale-95 transition-all z-40 border-none cursor-pointer hover:scale-105"
      >
        <Plus size={18} />
        <span className="text-xs font-bold tracking-wider uppercase">Schedule Deadline</span>
      </button>

      {/* Embedded Simple scheduler modal */}
      <AnimatePresence>
        {isSchedulerOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#1f1f22] border border-[#464554]/60 p-6 rounded-xl w-full max-w-sm text-left shadow-2xl"
            >
              <h3 className="text-sm font-bold tracking-widest text-[#4edea3] uppercase mb-4">
                Schedule New Milestone
              </h3>

              <form onSubmit={handleCreateDeadline} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-[#c7c4d7] tracking-wider block">EVENT TITLE</label>
                  <input 
                    type="text" 
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    required
                    placeholder="e.g., Corp Tax Filing"
                    className="w-full bg-[#131316] border border-[#464554]/60 rounded-lg py-2 px-3 text-xs text-white outline-none focus:border-[#4edea3]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-[#c7c4d7] tracking-wider block">TYPE FLAG</label>
                  <select
                    value={formType}
                    onChange={(e: any) => setFormType(e.target.value)}
                    className="w-full bg-[#131316] border border-[#464554]/60 rounded-lg py-2 px-3 text-xs text-white outline-none focus:border-[#4edea3] cursor-pointer"
                  >
                    <option value="VAT">VAT Returns</option>
                    <option value="Payroll">Payroll</option>
                    <option value="Annual Disclosure">Annual Disclosure</option>
                    <option value="Hard Deadline">Hard Deadline</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-[#c7c4d7] tracking-wider block">CHOOSE DATE (OCTOBER 2024)</label>
                  <select
                    value={formDay}
                    onChange={(e: any) => setFormDay(e.target.value)}
                    className="w-full bg-[#131316] border border-[#464554]/60 rounded-lg py-2 px-3 text-xs text-white outline-none focus:border-[#4edea3] cursor-pointer"
                  >
                    <option value="3">Oct 3</option>
                    <option value="10">Oct 10</option>
                    <option value="15">Oct 15</option>
                    <option value="22">Oct 22</option>
                    <option value="29">Oct 29</option>
                  </select>
                </div>

                <div className="flex justify-end gap-3 pt-3">
                  <button 
                    type="button" 
                    onClick={() => setIsSchedulerOpen(false)}
                    className="px-3 py-1.5 text-xs text-[#908fa0] hover:text-white transition-colors border-none bg-transparent cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="px-4 py-1.5 bg-[#4edea3] text-black hover:brightness-105 font-bold text-xs rounded-md border-none cursor-pointer"
                  >
                    Save Deadline
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
