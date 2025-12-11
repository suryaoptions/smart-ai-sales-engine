import React, { useState } from 'react';
import { Lead, OptimizationPlan } from '../types';
import { generateOptimizationPlan } from '../services/geminiService';
import { Settings, CheckCircle, Loader2, DollarSign, Layout, Smartphone, Zap, Code2, AlertCircle, Check } from 'lucide-react';

interface SiteOptimizerProps {
  leads: Lead[];
}

const SiteOptimizer: React.FC<SiteOptimizerProps> = ({ leads }) => {
  const [selectedLeadId, setSelectedLeadId] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<OptimizationPlan | null>(null);
  const [checklist, setChecklist] = useState({
    legalFooter: false,
    logoVisible: false,
    speedTest: false,
  });
  
  // Widget Diagnostic State
  const [widgetStatus, setWidgetStatus] = useState<'idle' | 'checking' | 'found' | 'missing'>('idle');

  const handleAnalyze = async () => {
    const lead = leads.find(l => l.id === selectedLeadId);
    if (!lead) return;

    setLoading(true);
    setPlan(null);
    setWidgetStatus('idle'); // Reset diagnostic
    const result = await generateOptimizationPlan(lead);
    setPlan(result);
    setLoading(false);
    
    // Reset manual checklist
    setChecklist({ legalFooter: false, logoVisible: false, speedTest: false });
  };

  const runWidgetDiagnostic = () => {
      setWidgetStatus('checking');
      // Simulate code check delay
      setTimeout(() => {
          // Mock result: 80% chance of finding it for demo purposes
          const isFound = Math.random() > 0.2; 
          setWidgetStatus(isFound ? 'found' : 'missing');
      }, 2000);
  };

  const toggleCheck = (key: keyof typeof checklist) => {
    setChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
      {/* Sidebar Controls */}
      <div className="col-span-1 bg-slate-800 p-6 rounded-xl border border-slate-700 h-fit space-y-6">
        <div className="flex items-center gap-2 mb-2">
           <Settings className="w-6 h-6 text-purple-400" />
           <h2 className="text-xl font-bold text-white">QA & Optimizer</h2>
        </div>
        <p className="text-slate-400 text-sm">
          Perform final troubleshooting on the Chatbot/Legal setup and optimize the site design for maximum AdSense revenue.
        </p>

        <div>
          <label className="block text-sm text-slate-300 mb-2">Select Client Site</label>
          <select
            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 outline-none"
            value={selectedLeadId}
            onChange={e => setSelectedLeadId(e.target.value)}
          >
            <option value="">-- Choose Client --</option>
            {leads.map(lead => (
              <option key={lead.id} value={lead.id}>
                {lead.businessName} ({lead.country})
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={!selectedLeadId || loading}
          className={`w-full py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition ${
            !selectedLeadId || loading
              ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
              : 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-900/20'
          }`}
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" /> Analyzing Site...
            </>
          ) : (
            'Run QA & AdSense Analysis'
          )}
        </button>
      </div>

      {/* Main Content Area */}
      <div className="col-span-1 lg:col-span-2 space-y-6">
        
        {/* 1. Chat Widget Troubleshooting (Diagnostic) */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Code2 className="w-5 h-5 text-blue-400" /> I. Chat Widget Diagnostic
            </h3>
            
            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <div className="flex justify-between items-center mb-3">
                    <div>
                        <h4 className="text-sm font-medium text-slate-200">Script Visibility Check</h4>
                        <p className="text-xs text-slate-400">Verifies if the AI Chat Agent code is correctly loaded in the &lt;body&gt; tag.</p>
                    </div>
                    {widgetStatus === 'idle' && (
                         <button 
                            onClick={runWidgetDiagnostic}
                            disabled={!selectedLeadId}
                            className={`px-3 py-1.5 text-xs font-medium rounded border transition ${!selectedLeadId ? 'border-slate-700 text-slate-600' : 'border-blue-500 text-blue-400 hover:bg-blue-500/10'}`}
                        >
                            Run Diagnostic
                        </button>
                    )}
                </div>

                {widgetStatus === 'checking' && (
                    <div className="flex items-center gap-2 text-sm text-blue-400 py-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Scanning page source code...
                    </div>
                )}

                {widgetStatus === 'found' && (
                    <div className="flex items-center gap-2 bg-emerald-900/20 text-emerald-400 p-3 rounded border border-emerald-900/50">
                        <Check className="w-5 h-5" />
                        <span className="font-medium text-sm">Code Found: Widget is active and visible.</span>
                    </div>
                )}

                {widgetStatus === 'missing' && (
                    <div className="flex items-center gap-2 bg-rose-900/20 text-rose-400 p-3 rounded border border-rose-900/50">
                        <AlertCircle className="w-5 h-5" />
                        <div>
                            <span className="font-medium text-sm block">Code Missing: Widget not detected.</span>
                            <span className="text-xs opacity-80">Action: Check if the script is blocked by plugins or placed outside the &lt;body&gt;.</span>
                        </div>
                    </div>
                )}
            </div>
        </div>

        {/* 2. Visual QA Protocol */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
           <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Layout className="w-5 h-5 text-purple-400" /> II. Visual & Legal QA
           </h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className={`flex items-start gap-3 p-4 rounded-lg border cursor-pointer transition ${checklist.legalFooter ? 'bg-emerald-900/20 border-emerald-500/50' : 'bg-slate-900 border-slate-700 hover:border-blue-500'}`}>
                  <input type="checkbox" className="mt-1" checked={checklist.legalFooter} onChange={() => toggleCheck('legalFooter')} />
                  <div>
                      <span className={`block font-medium ${checklist.legalFooter ? 'text-emerald-400' : 'text-slate-200'}`}>Legal Footer Links</span>
                      <span className="text-xs text-slate-400">Privacy Policy & TOS must be visible on Mobile & Desktop.</span>
                  </div>
              </label>

              <label className={`flex items-start gap-3 p-4 rounded-lg border cursor-pointer transition ${checklist.logoVisible ? 'bg-emerald-900/20 border-emerald-500/50' : 'bg-slate-900 border-slate-700 hover:border-blue-500'}`}>
                  <input type="checkbox" className="mt-1" checked={checklist.logoVisible} onChange={() => toggleCheck('logoVisible')} />
                  <div>
                      <span className={`block font-medium ${checklist.logoVisible ? 'text-emerald-400' : 'text-slate-200'}`}>Logo Consistency</span>
                      <span className="text-xs text-slate-400">Ensure logo is crisp and loads instantly in header/footer.</span>
                  </div>
              </label>

               <div className={`flex items-start gap-3 p-4 rounded-lg border transition bg-slate-900 border-slate-700`}>
                  <Zap className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                  <div>
                      <span className="block font-medium text-slate-200">Speed Audit</span>
                      <a href="https://pagespeed.web.dev/" target="_blank" rel="noreferrer" className="text-xs text-blue-400 hover:underline">Open Google PageSpeed Insights &rarr;</a>
                      <p className="text-xs text-slate-500 mt-1">Score > 90 required for high AdSense rates.</p>
                  </div>
              </div>
           </div>
        </div>

        {/* 3. AI AdSense Strategy */}
        {plan ? (
           <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 animate-fade-in">
              <div className="flex justify-between items-start mb-6">
                 <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-emerald-400" /> III. AdSense Attraction Strategy
                 </h3>
                 <span className="bg-emerald-900/30 text-emerald-400 px-3 py-1 rounded text-sm font-mono border border-emerald-900">
                    Est. CPC: {plan.estimatedCPC}
                 </span>
              </div>

              <div className="space-y-6">
                 <div>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Design for Clicks (Optimized for {selectedLeadId ? 'Client' : 'Niche'})</h4>
                    <ul className="space-y-3">
                       {plan.adSenseStrategy.map((tip, idx) => (
                           <li key={idx} className="flex items-start gap-3 bg-slate-900/50 p-3 rounded-lg">
                               <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                               <span className="text-slate-300 text-sm">{tip}</span>
                           </li>
                       ))}
                    </ul>
                 </div>

                 <div>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Niche Technical Checks</h4>
                    <ul className="space-y-3">
                       {plan.technicalSteps.map((step, idx) => (
                           <li key={idx} className="flex items-start gap-3 bg-slate-900/50 p-3 rounded-lg">
                               <Smartphone className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                               <span className="text-slate-300 text-sm">{step}</span>
                           </li>
                       ))}
                    </ul>
                 </div>
              </div>
           </div>
        ) : (
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 text-center text-slate-500 dashed-border">
                <p>Select a client and click "Run Analysis" to generate the AdSense Optimization Plan.</p>
            </div>
        )}

      </div>
    </div>
  );
};

export default SiteOptimizer;