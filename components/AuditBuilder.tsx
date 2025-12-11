import React, { useState } from 'react';
import { Lead, AuditPoint } from '../types';
import { generateAuditPoints } from '../services/geminiService';
import { FileText, Loader2, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface AuditBuilderProps {
  leads: Lead[];
}

const AuditBuilder: React.FC<AuditBuilderProps> = ({ leads }) => {
  const [selectedLeadId, setSelectedLeadId] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [auditPoints, setAuditPoints] = useState<AuditPoint[]>([]);
  const [generatedFor, setGeneratedFor] = useState<string>('');

  const handleGenerate = async () => {
    const lead = leads.find(l => l.id === selectedLeadId);
    if (!lead) return;

    setLoading(true);
    setGeneratedFor(lead.businessName);
    const points = await generateAuditPoints(lead);
    setAuditPoints(points);
    setLoading(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Controls */}
      <div className="col-span-1 bg-slate-800 p-6 rounded-xl border border-slate-700 h-fit">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-blue-400" /> Audit Generator
        </h2>
        <p className="text-slate-400 text-sm mb-6">
          Select a lead to generate a high-impact, 5-point legal compliance audit using Gemini.
          This will identify GDPR, HTTPS, and lead-loss risks.
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-300 mb-2">Select Target Lead</label>
            <select
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
              value={selectedLeadId}
              onChange={e => setSelectedLeadId(e.target.value)}
            >
              <option value="">-- Choose a Business --</option>
              {leads.map(lead => (
                <option key={lead.id} value={lead.id}>
                  {lead.businessName} ({lead.country})
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleGenerate}
            disabled={!selectedLeadId || loading}
            className={`w-full py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition ${
              !selectedLeadId || loading
                ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20'
            }`}
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> Analyzing Risks...
              </>
            ) : (
              'Generate 5-Point Audit'
            )}
          </button>
        </div>
      </div>

      {/* Results */}
      <div className="col-span-1 lg:col-span-2 space-y-4">
        {auditPoints.length > 0 ? (
          <div className="animate-fade-in space-y-6">
             <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700 flex justify-between items-center">
                 <h3 className="text-lg font-bold text-white">Audit Report: <span className="text-blue-400">{generatedFor}</span></h3>
                 <span className="text-xs bg-emerald-900/30 text-emerald-400 px-3 py-1 rounded-full border border-emerald-900">AI Generated</span>
             </div>
             
             <div className="grid gap-4">
                 {auditPoints.map((point, idx) => (
                     <div key={idx} className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-sm hover:border-slate-600 transition">
                         <div className="flex justify-between items-start mb-2">
                             <h4 className="font-semibold text-slate-200 text-lg flex items-center gap-2">
                                 <span className="bg-slate-700 w-6 h-6 rounded-full flex items-center justify-center text-xs text-white">{idx + 1}</span>
                                 {point.title}
                             </h4>
                             <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider ${
                                 point.severity === 'High' ? 'bg-rose-900/30 text-rose-500' :
                                 point.severity === 'Medium' ? 'bg-orange-900/30 text-orange-500' :
                                 'bg-blue-900/30 text-blue-500'
                             }`}>
                                 {point.severity} Risk
                             </span>
                         </div>
                         <p className="text-slate-400 leading-relaxed ml-8">
                             {point.description}
                         </p>
                     </div>
                 ))}
             </div>
             
             <div className="bg-blue-900/20 border border-blue-900/50 p-4 rounded-lg flex items-start gap-3">
                 <CheckCircle2 className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
                 <div>
                     <h4 className="font-semibold text-blue-400">Next Step: Pitch the Solution</h4>
                     <p className="text-sm text-blue-200/70 mt-1">Use these 5 points in your call. Offer the "Free AI Chat Agent" as the immediate value add to solve the 'Lead Loss' risk identified above.</p>
                 </div>
             </div>
          </div>
        ) : (
          <div className="bg-slate-800 border border-slate-700 rounded-xl h-full min-h-[400px] flex flex-col items-center justify-center text-slate-500 p-8 text-center">
            <AlertTriangle className="w-16 h-16 mb-4 opacity-20" />
            <h3 className="text-lg font-medium text-slate-400 mb-2">No Audit Generated Yet</h3>
            <p className="max-w-md">Select a lead from the left and click "Generate" to have Gemini analyze the business and create a custom legal compliance report.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuditBuilder;
