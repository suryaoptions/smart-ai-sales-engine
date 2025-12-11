import React, { useState } from 'react';
import { Lead, LeadStatus, Country } from '../types';
import { Plus, Search, ExternalLink, Trash2, CheckCircle, XCircle, MapPin, Phone } from 'lucide-react';

interface LeadManagerProps {
  leads: Lead[];
  setLeads: React.Dispatch<React.SetStateAction<Lead[]>>;
}

const LeadManager: React.FC<LeadManagerProps> = ({ leads, setLeads }) => {
  const [showForm, setShowForm] = useState(false);
  const [newLead, setNewLead] = useState<Partial<Lead>>({
    country: Country.US_UK,
    missingHttps: false,
    missingPrivacyPolicy: true,
    status: LeadStatus.NEW,
    googleMapsVerified: true, // Defaults to true as per qualification filter requirement
    address: '',
    phone: ''
  });

  const handleAddLead = () => {
    if (!newLead.businessName || !newLead.websiteUrl) return;

    const lead: Lead = {
      id: Date.now().toString(),
      businessName: newLead.businessName!,
      niche: newLead.niche || 'General',
      websiteUrl: newLead.websiteUrl!,
      country: newLead.country as Country,
      status: LeadStatus.NEW,
      missingHttps: newLead.missingHttps || false,
      missingPrivacyPolicy: newLead.missingPrivacyPolicy || false,
      notes: '',
      monthlyValue: 97, // Default starter price
      address: newLead.address || 'Unknown Address',
      phone: newLead.phone || 'Unknown Phone',
      googleMapsVerified: newLead.googleMapsVerified || false,
    };

    setLeads([...leads, lead]);
    setNewLead({ 
      country: Country.US_UK, 
      missingHttps: false, 
      missingPrivacyPolicy: true, 
      status: LeadStatus.NEW,
      googleMapsVerified: true,
      address: '',
      phone: ''
    });
    setShowForm(false);
  };

  const deleteLead = (id: string) => {
    setLeads(leads.filter(l => l.id !== id));
  };

  const toggleStatus = (id: string) => {
      setLeads(leads.map(l => {
          if(l.id === id) {
             const nextStatus = l.status === LeadStatus.NEW ? LeadStatus.QUALIFIED : 
                                l.status === LeadStatus.QUALIFIED ? LeadStatus.CONTACTED :
                                l.status === LeadStatus.CONTACTED ? LeadStatus.IN_PROGRESS :
                                l.status === LeadStatus.IN_PROGRESS ? LeadStatus.CLOSED : LeadStatus.NEW;
             return { ...l, status: nextStatus };
          }
          return l;
      }));
  }

  return (
    <div className="space-y-6">
      
      {/* Essential Geo-Data Targeting Strategy Guide */}
      <div className="bg-indigo-900/20 border border-indigo-500/30 p-4 rounded-xl flex flex-col md:flex-row gap-4 items-start">
        <div className="p-3 bg-indigo-500/20 rounded-lg shrink-0">
           <Search className="w-6 h-6 text-indigo-400" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white mb-2">Targeting Strategy: Local Intent</h3>
          <p className="text-sm text-indigo-200 mb-3">
             Use these high-intent keywords in Google Search to find businesses in residential areas:
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="bg-indigo-600 text-white px-3 py-1 rounded-md text-sm font-mono font-medium border border-indigo-400">
               "[Niche] nearest dealer"
            </span>
             <span className="bg-indigo-600 text-white px-3 py-1 rounded-md text-sm font-mono font-medium border border-indigo-400">
               "[Niche] near my house [City]"
            </span>
          </div>
          <p className="text-xs text-indigo-300 mt-3 italic">
            *Qualification Filter: Only add businesses if they have a <strong>Business Name, Full Address, Phone Number,</strong> and a <strong>Verified Google Map Profile</strong>.
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Lead Database</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition"
        >
          <Plus className="w-4 h-4" /> Add Verified Lead
        </button>
      </div>

      {showForm && (
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 animate-fade-in mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">Capture Essential Geo-Data</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">Business Name *</label>
              <input
                type="text"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                value={newLead.businessName || ''}
                onChange={e => setNewLead({ ...newLead, businessName: e.target.value })}
                placeholder="e.g. Roofing King NY"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Niche / Industry</label>
              <input
                type="text"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                value={newLead.niche || ''}
                onChange={e => setNewLead({ ...newLead, niche: e.target.value })}
                placeholder="e.g. Roofing"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Full Address *</label>
               <div className="relative">
                <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                <input
                    type="text"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 p-2 text-white"
                    value={newLead.address || ''}
                    onChange={e => setNewLead({ ...newLead, address: e.target.value })}
                    placeholder="123 Main St, City, Zip"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Telephone Number *</label>
              <div className="relative">
                <Phone className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                <input
                    type="text"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 p-2 text-white"
                    value={newLead.phone || ''}
                    onChange={e => setNewLead({ ...newLead, phone: e.target.value })}
                    placeholder="+1 555-0123"
                />
              </div>
            </div>
             <div>
              <label className="block text-sm text-slate-400 mb-1">Website URL *</label>
              <input
                type="text"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                value={newLead.websiteUrl || ''}
                onChange={e => setNewLead({ ...newLead, websiteUrl: e.target.value })}
                placeholder="https://..."
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Region</label>
              <select
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                value={newLead.country}
                onChange={e => setNewLead({ ...newLead, country: e.target.value as Country })}
              >
                {Object.values(Country).map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="mt-4 bg-slate-900/50 p-4 rounded-lg border border-slate-700">
             <span className="text-xs font-bold text-slate-400 uppercase block mb-3">Qualification Checklist</span>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex items-center gap-2 cursor-pointer p-2 bg-slate-800 rounded border border-slate-700 hover:border-blue-500 transition">
                <input
                    type="checkbox"
                    className="form-checkbox h-5 w-5 text-emerald-600 rounded bg-slate-900 border-slate-700"
                    checked={newLead.googleMapsVerified}
                    onChange={e => setNewLead({ ...newLead, googleMapsVerified: e.target.checked })}
                />
                <span className="text-emerald-400 font-medium text-sm">Google Map Verified (Mandatory)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer p-2 bg-slate-800 rounded border border-slate-700 hover:border-blue-500 transition">
                <input
                    type="checkbox"
                    className="form-checkbox h-5 w-5 text-blue-600 rounded bg-slate-900 border-slate-700"
                    checked={newLead.missingPrivacyPolicy}
                    onChange={e => setNewLead({ ...newLead, missingPrivacyPolicy: e.target.checked })}
                />
                <span className="text-slate-300 text-sm">Missing Privacy Policy (Hook)</span>
                </label>
                
                <label className="flex items-center gap-2 cursor-pointer p-2 bg-slate-800 rounded border border-slate-700 hover:border-blue-500 transition">
                <input
                    type="checkbox"
                    className="form-checkbox h-5 w-5 text-blue-600 rounded bg-slate-900 border-slate-700"
                    checked={newLead.missingHttps}
                    onChange={e => setNewLead({ ...newLead, missingHttps: e.target.checked })}
                />
                <span className="text-slate-300 text-sm">Missing HTTPS</span>
                </label>
             </div>
          </div>

          <div className="mt-6 flex justify-end gap-3">
             <button
              onClick={() => setShowForm(false)}
              className="text-slate-400 hover:text-white px-4 py-2"
            >
              Cancel
            </button>
            <button
              onClick={handleAddLead}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-lg font-medium shadow-lg shadow-emerald-900/20"
            >
              Save Verified Lead
            </button>
          </div>
        </div>
      )}

      {/* Leads Table */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-slate-300">
            <thead className="bg-slate-900 text-slate-400 uppercase text-xs">
              <tr>
                <th className="px-6 py-4">Business & Geo-Data</th>
                <th className="px-6 py-4">Region</th>
                <th className="px-6 py-4">Legal Flags</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {leads.map(lead => (
                <tr key={lead.id} className="hover:bg-slate-750 transition">
                  <td className="px-6 py-4">
                    <div className="font-bold text-white text-base">{lead.businessName}</div>
                    
                    <div className="flex items-start gap-1 text-xs text-slate-400 mt-1">
                        <MapPin className="w-3 h-3 mt-0.5 shrink-0" />
                        <span>{lead.address}</span>
                    </div>
                    
                    <div className="flex items-center gap-1 text-xs text-slate-400 mt-1">
                        <Phone className="w-3 h-3 shrink-0" />
                        <span>{lead.phone}</span>
                    </div>

                    <div className="flex items-center gap-3 mt-2">
                         <a href={lead.websiteUrl} target="_blank" rel="noreferrer" className="text-xs text-blue-400 flex items-center gap-1 hover:underline">
                            Website <ExternalLink className="w-3 h-3"/>
                        </a>
                        {lead.googleMapsVerified && (
                            <span className="text-[10px] bg-emerald-900/30 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-900/50 flex items-center gap-1">
                                <CheckCircle className="w-3 h-3" /> Map Verified
                            </span>
                        )}
                    </div>
                  </td>
                  <td className="px-6 py-4 align-top">
                    <span className={`px-2 py-1 rounded text-xs font-medium border ${
                      lead.country === Country.GERMANY ? 'bg-yellow-900/20 text-yellow-400 border-yellow-800' :
                      lead.country === Country.JAPAN ? 'bg-red-900/20 text-red-400 border-red-800' :
                      'bg-blue-900/20 text-blue-400 border-blue-800'
                    }`}>
                      {lead.country}
                    </span>
                  </td>
                  <td className="px-6 py-4 align-top">
                    <div className="flex flex-col gap-1">
                        {lead.missingPrivacyPolicy && (
                            <div className="flex items-center gap-1 text-xs text-rose-400 font-medium">
                                <ShieldAlert className="w-3 h-3" /> No GDPR/Privacy
                            </div>
                        )}
                         {lead.missingHttps && (
                            <div className="flex items-center gap-1 text-xs text-orange-400 font-medium">
                                <XCircle className="w-3 h-3" /> No HTTPS
                            </div>
                        )}
                        {!lead.missingPrivacyPolicy && !lead.missingHttps && (
                            <div className="flex items-center gap-1 text-xs text-emerald-400">
                                <CheckCircle className="w-3 h-3" /> Compliant
                            </div>
                        )}
                    </div>
                  </td>
                  <td className="px-6 py-4 align-top">
                     <button onClick={() => toggleStatus(lead.id)} className="text-xs bg-slate-900 border border-slate-600 px-3 py-1 rounded-full hover:bg-slate-700 transition">
                         {lead.status}
                     </button>
                  </td>
                  <td className="px-6 py-4 align-top">
                    <button
                      onClick={() => deleteLead(lead.id)}
                      className="text-slate-500 hover:text-rose-400 transition"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {leads.length === 0 && (
              <div className="p-8 text-center text-slate-500">
                  No verified leads found. Start by adding one above.
              </div>
          )}
        </div>
      </div>
    </div>
  );
};

function ShieldAlert({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
    )
}

export default LeadManager;