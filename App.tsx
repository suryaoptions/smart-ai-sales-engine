import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import LeadManager from './components/LeadManager';
import AuditBuilder from './components/AuditBuilder';
import OutreachTools from './components/OutreachTools';
import SiteOptimizer from './components/SiteOptimizer';
import ClientPortal from './components/ClientPortal';
import { Lead, LeadStatus, Country } from './types';
import { LayoutDashboard, Users, FileText, Send, Settings, Menu, ShieldCheck, Key } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Mock initial data
  const [leads, setLeads] = useState<Lead[]>([
    {
      id: '1',
      businessName: 'Roofing King NY',
      niche: 'Roofing',
      websiteUrl: 'http://roofingking-demo.com',
      country: Country.US_UK,
      status: LeadStatus.QUALIFIED,
      missingHttps: true,
      missingPrivacyPolicy: true,
      notes: 'No lock icon, contact form has no disclaimer.',
      monthlyValue: 250,
      address: '123 Maple Ave, Queens, NY 11354',
      phone: '+1 718-555-0199',
      googleMapsVerified: true,
      qualificationStatus: 'Outdated'
    },
    {
      id: '2',
      businessName: 'Hans Müller Bäckerei',
      niche: 'Bakery',
      websiteUrl: 'http://mueller-back.de',
      country: Country.GERMANY,
      status: LeadStatus.IN_PROGRESS,
      missingHttps: false,
      missingPrivacyPolicy: true,
      notes: 'Impressum exists but Datenschutzerklärung is missing.',
      monthlyValue: 150,
      address: 'Berliner Str. 45, 10115 Berlin',
      phone: '+49 30 5550123',
      googleMapsVerified: true,
      qualificationStatus: 'Pending',
      portalUsername: 'hans_admin',
      portalPassword: 'Password123!'
    },
    {
      id: '3',
      businessName: 'Tokyo Sushi Express',
      niche: 'Restaurant',
      websiteUrl: 'http://tokyo-sushi-ex.jp',
      country: Country.JAPAN,
      status: LeadStatus.CONTACTED,
      missingHttps: true,
      missingPrivacyPolicy: false,
      notes: 'Sent cold email yesterday.',
      monthlyValue: 300,
      address: '3-12-1 Shibuya, Tokyo 150-0002',
      phone: '+81 3-5550-7890',
      googleMapsVerified: true,
      qualificationStatus: 'Outdated'
    }
  ]);

  const navItems = [
    { id: 'dashboard', label: 'Engine Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'leads', label: 'Lead Scraper', icon: <Users className="w-5 h-5" /> },
    { id: 'audit', label: 'Audit Generator', icon: <FileText className="w-5 h-5" /> },
    { id: 'outreach', label: 'Global Outreach', icon: <Send className="w-5 h-5" /> },
    { id: 'optimizer', label: 'QA & Optimization', icon: <ShieldCheck className="w-5 h-5" /> },
    { id: 'portal', label: 'Client Delivery', icon: <Key className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col md:flex-row font-sans">
      {/* Mobile Header */}
      <div className="md:hidden bg-slate-800 p-4 flex justify-between items-center border-b border-slate-700">
         <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 text-transparent bg-clip-text">SalesEngine AI</h1>
         <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white">
           <Menu />
         </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-slate-800 border-r border-slate-700 transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6">
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-blue-400 to-emerald-400 text-transparent bg-clip-text mb-2">
            SalesEngine AI
          </h1>
          <p className="text-xs text-slate-500 uppercase tracking-widest">Global Compliance</p>
        </div>

        <nav className="mt-6 px-4 space-y-2">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                currentView === item.id
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
                  : 'text-slate-400 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-6 left-0 w-full px-6">
          <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-2">
               <Settings className="w-4 h-4 text-slate-400" />
               <span className="text-xs font-bold text-slate-400 uppercase">System Status</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-emerald-400">
               <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
               Gemini API Connected
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        <header className="mb-8 flex justify-between items-end">
           <div>
              <h2 className="text-3xl font-bold text-white mb-2">
                {navItems.find(n => n.id === currentView)?.label}
              </h2>
              <p className="text-slate-400">
                {currentView === 'dashboard' && 'Live overview of your global compliance sales pipeline.'}
                {currentView === 'leads' && 'Targeting: Nearest dealers, home services near residential areas.'}
                {currentView === 'audit' && 'Generate high-value "5-Point Audits" using Gemini.'}
                {currentView === 'outreach' && 'Deploy translated, legally-focused cold emails.'}
                {currentView === 'optimizer' && 'Final QA Checklist & AdSense Monetization Optimization.'}
                {currentView === 'portal' && 'Generate & Preview secure client access portals.'}
              </p>
           </div>
        </header>

        <div className="max-w-7xl mx-auto">
          {currentView === 'dashboard' && <Dashboard leads={leads} />}
          {currentView === 'leads' && <LeadManager leads={leads} setLeads={setLeads} />}
          {currentView === 'audit' && <AuditBuilder leads={leads} />}
          {currentView === 'outreach' && <OutreachTools leads={leads} />}
          {currentView === 'optimizer' && <SiteOptimizer leads={leads} />}
          {currentView === 'portal' && <ClientPortal leads={leads} />}
        </div>
      </main>
      
      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default App;