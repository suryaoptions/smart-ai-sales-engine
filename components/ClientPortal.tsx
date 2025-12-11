import React, { useState } from 'react';
import { Lead, LeadStatus } from '../types';
import { Lock, User, Key, Copy, ExternalLink, Shield, Sparkles, CheckCircle, AlertTriangle } from 'lucide-react';

interface ClientPortalProps {
  leads: Lead[];
}

const ClientPortal: React.FC<ClientPortalProps> = ({ leads }) => {
  const [selectedLeadId, setSelectedLeadId] = useState<string>('');
  const [generated, setGenerated] = useState(false);

  const selectedLead = leads.find(l => l.id === selectedLeadId);

  // Filter for leads that are at least "Contacted" or "In Progress" to make sense for deployment
  const deployableLeads = leads.filter(l => 
    l.status !== LeadStatus.NEW && l.status !== LeadStatus.QUALIFIED
  );

  const generateCredentials = () => {
    if (!selectedLead) return;
    // Simulate generation
    setGenerated(true);
  };

  const username = selectedLead?.portalUsername || selectedLead?.businessName.replace(/\s+/g, '').toLowerCase() + '_admin';
  const password = selectedLead?.portalPassword || 'Secur3_' + Math.random().toString(36).slice(-6);

  // Determine mockup status for preview
  const authStatus = selectedLead?.missingPrivacyPolicy ? 'Pending' : 'Authorized';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in h-[calc(100vh-140px)]">
      
      {/* Configuration Panel */}
      <div className="col-span-1 bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-2">
            <Key className="w-5 h-5 text-emerald-400" /> Client Access
          </h2>
          <p className="text-slate-400 text-sm">
            Generate secure login credentials for your clients to access their Lead Sheet & AdSense Dashboard.
          </p>
        </div>

        <div className="space-y-6 flex-1">
          <div>
            <label className="block text-sm text-slate-300 mb-2">Select Client</label>
            <select
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
              value={selectedLeadId}
              onChange={e => { setSelectedLeadId(e.target.value); setGenerated(false); }}
            >
              <option value="">-- Choose Client --</option>
              {leads.map(lead => (
                <option key={lead.id} value={lead.id}>
                  {lead.businessName} - {lead.status}
                </option>
              ))}
            </select>
          </div>

          {selectedLead && (
             <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700 space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-slate-700">
                    <span className="text-xs font-bold text-slate-500 uppercase">Deployment Status</span>
                    <span className={`text-xs px-2 py-1 rounded font-medium ${generated || selectedLead.portalUsername ? 'bg-emerald-900/30 text-emerald-400' : 'bg-slate-700 text-slate-400'}`}>
                        {generated || selectedLead.portalUsername ? 'Active' : 'Pending Setup'}
                    </span>
                </div>
                
                {generated || selectedLead.portalUsername ? (
                    <div className="space-y-3 animate-fade-in">
                        <div>
                            <label className="text-xs text-slate-400">Portal URL</label>
                            <div className="flex items-center gap-2 mt-1">
                                <code className="flex-1 bg-slate-950 p-2 rounded text-blue-400 text-xs font-mono truncate">
                                    portal.ai-genius.com/{selectedLead.id}
                                </code>
                                <Copy className="w-4 h-4 text-slate-500 cursor-pointer hover:text-white" />
                            </div>
                        </div>
                        <div>
                            <label className="text-xs text-slate-400">Username</label>
                            <div className="bg-slate-950 p-2 rounded text-slate-200 text-sm font-mono mt-1">
                                {username}
                            </div>
                        </div>
                        <div>
                            <label className="text-xs text-slate-400">Password</label>
                            <div className="bg-slate-950 p-2 rounded text-slate-200 text-sm font-mono mt-1">
                                {password}
                            </div>
                        </div>
                        <div className="pt-2">
                             <button className="w-full bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-lg text-sm flex items-center justify-center gap-2 transition">
                                <ExternalLink className="w-4 h-4" /> Send Access Email
                             </button>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-6">
                        <Shield className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                        <p className="text-sm text-slate-400 mb-4">No credentials provisioned for this client.</p>
                        <button 
                            onClick={generateCredentials}
                            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-2 rounded-lg font-medium shadow-lg shadow-emerald-900/20"
                        >
                            Generate Credentials
                        </button>
                    </div>
                )}
             </div>
          )}
        </div>
      </div>

      {/* Preview Panel - The Visual Prompt Implementation */}
      <div className="col-span-1 lg:col-span-2 bg-slate-900 rounded-xl border border-slate-700 relative overflow-hidden flex flex-col">
          <div className="absolute inset-0 bg-slate-950/50 z-0"></div>
          
          <div className="relative z-10 p-4 border-b border-slate-700 bg-slate-800 flex justify-between items-center">
              <span className="text-sm text-slate-400 font-medium">Client View Preview</span>
              <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500/50"></div>
              </div>
          </div>

          <div className="flex-1 relative flex items-center justify-center p-8">
              {/* Background Style: Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-900"></div>
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#6366f1 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

              {/* The Login Card */}
              <div className="relative w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl overflow-hidden">
                  
                  {/* Top Authorization Badge (Prompt Requirement) */}
                  <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start">
                     <div className="flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-purple-300" />
                        <span className="text-sm font-bold text-white tracking-wider">AI GENIUS</span>
                     </div>
                     <div className={`px-2 py-1 rounded-full border backdrop-blur-md flex items-center gap-1 ${authStatus === 'Authorized' ? 'bg-emerald-500/20 border-emerald-500/50' : 'bg-yellow-500/20 border-yellow-500/50'}`}>
                         {authStatus === 'Authorized' ? (
                             <CheckCircle className="w-3 h-3 text-emerald-300" />
                         ) : (
                             <AlertTriangle className="w-3 h-3 text-yellow-300" />
                         )}
                         <span className={`text-[10px] font-bold uppercase ${authStatus === 'Authorized' ? 'text-emerald-300' : 'text-yellow-300'}`}>
                             {authStatus === 'Authorized' ? 'AdSense Authorized' : 'Auth Pending'}
                         </span>
                     </div>
                  </div>

                  {/* Header */}
                  <div className="text-center mb-8 mt-8">
                      <h3 className="text-2xl font-bold text-white tracking-tight">Client Portal</h3>
                      <p className="text-blue-200 text-sm mt-1">Secure Access Gateway</p>
                  </div>

                  {/* Form Fields */}
                  <div className="space-y-4">
                      <div className="space-y-1">
                          <label className="text-xs font-semibold text-blue-100 uppercase ml-1">Username</label>
                          <div className="relative">
                              <User className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                              <input 
                                  type="text" 
                                  readOnly
                                  value={username} // Auto-filled for preview
                                  className="w-full bg-white text-slate-900 pl-10 pr-4 py-3 rounded-lg focus:outline-none font-medium shadow-inner"
                                  placeholder="Enter Username"
                              />
                          </div>
                      </div>

                      <div className="space-y-1">
                          <label className="text-xs font-semibold text-blue-100 uppercase ml-1">Password</label>
                          <div className="relative">
                              <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                              <input 
                                  type="password" 
                                  readOnly
                                  value={password} // Auto-filled for preview
                                  className="w-full bg-white text-slate-900 pl-10 pr-4 py-3 rounded-lg focus:outline-none font-medium shadow-inner"
                                  placeholder="••••••••"
                              />
                          </div>
                      </div>
                  </div>

                  {/* Action Button */}
                  <button className="w-full mt-8 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-bold py-3.5 rounded-lg shadow-lg shadow-blue-500/30 transform transition active:scale-[0.98] uppercase tracking-wide">
                      Login Securely
                  </button>

                  {/* Footer Branding - Small Logo */}
                  <div className="mt-8 flex justify-between items-center pt-6 border-t border-white/10">
                      <span className="text-[10px] text-blue-200/60">Protected by SSL 256-bit</span>
                      <span className="text-[10px] text-blue-200/60">v2.1.0</span>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};

export default ClientPortal;