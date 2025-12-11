import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Lead, LeadStatus, Country } from '../types';
import { DollarSign, Globe, ShieldAlert, Users, Sparkles, ShieldCheck } from 'lucide-react';

interface DashboardProps {
  leads: Lead[];
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const Dashboard: React.FC<DashboardProps> = ({ leads }) => {
  const totalRevenue = leads
    .filter(l => l.status === LeadStatus.CLOSED || l.status === LeadStatus.IN_PROGRESS)
    .reduce((acc, curr) => acc + curr.monthlyValue, 0);

  const statusData = Object.values(LeadStatus).map(status => ({
    name: status.split(' ')[0], // Shorten name
    value: leads.filter(l => l.status === status).length
  }));

  const countryData = Object.values(Country).map(country => ({
    name: country,
    value: leads.filter(l => l.country === country).length
  }));

  const complianceIssues = leads.filter(l => l.missingPrivacyPolicy || l.missingHttps).length;

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Authorization Header */}
      <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg shadow-lg shadow-blue-900/30">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">AI GENIUS</h1>
            <p className="text-xs text-slate-400">Global Sales Engine</p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-slate-900/50 px-4 py-2 rounded-full border border-slate-700">
           <div className="flex flex-col items-end">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">System Status</span>
              <span className="text-sm font-bold text-emerald-400 flex items-center gap-1">
                 Authorized <ShieldCheck className="w-4 h-4" />
              </span>
           </div>
           <div className="h-8 w-px bg-slate-700"></div>
           <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]"></div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Monthly Revenue</p>
              <h3 className="text-2xl font-bold text-emerald-400">${totalRevenue.toLocaleString()}</h3>
            </div>
            <div className="p-3 bg-emerald-900/30 rounded-lg">
              <DollarSign className="w-6 h-6 text-emerald-400" />
            </div>
          </div>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Total Leads</p>
              <h3 className="text-2xl font-bold text-white">{leads.length}</h3>
            </div>
            <div className="p-3 bg-blue-900/30 rounded-lg">
              <Users className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Legal Vulnerabilities</p>
              <h3 className="text-2xl font-bold text-rose-400">{complianceIssues}</h3>
            </div>
            <div className="p-3 bg-rose-900/30 rounded-lg">
              <ShieldAlert className="w-6 h-6 text-rose-400" />
            </div>
          </div>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Global Reach</p>
              <h3 className="text-2xl font-bold text-indigo-400">3 Regions</h3>
            </div>
            <div className="p-3 bg-indigo-900/30 rounded-lg">
              <Globe className="w-6 h-6 text-indigo-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
          <h4 className="text-lg font-semibold text-white mb-6">Lead Pipeline Status</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f1f5f9' }}
                  itemStyle={{ color: '#f1f5f9' }}
                />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
          <h4 className="text-lg font-semibold text-white mb-6">Target Markets</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={countryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {countryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f1f5f9' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-4">
                {countryData.map((entry, index) => (
                    <div key={entry.name} className="flex items-center gap-2 text-sm text-slate-300">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length]}}></div>
                        {entry.name}
                    </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;