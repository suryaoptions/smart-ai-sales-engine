import React, { useState, useEffect } from 'react';
import { Lead, Country } from '../types';
import { personalizeEmail } from '../services/geminiService';
import { Mail, RefreshCw, Copy, Check, MessageSquare, History } from 'lucide-react';

interface OutreachToolsProps {
  leads: Lead[];
}

type EmailStage = 'initial' | 'followup';

const INITIAL_TEMPLATES = {
  [Country.US_UK]: {
    hook: "I noticed your site is missing a key privacy policy; we can fix that and automate lead capture for free.",
    subject: "Urgent Privacy Policy Audit for [Business Name]",
    body: `Hi [Owner Name],

My name is [Your Name] from [Your Company]. While reviewing [Business Name]'s website, I noticed a critical missing element: **a key privacy policy.** This non-compliance can expose you to significant legal risk.

I specialize in helping local businesses in [Niche] fix these issues and **transform their website into a compliant, lead-generating machine.**

I've put together a 5-point audit showing exactly where you are losing leads and violating policies. I can **implement a free AI chat agent** to capture $24/7$ leads, starting today.

Are you open to a quick 5-minute call tomorrow at [Time] to review this free audit?

Best regards,
[Your Name]
[Your Phone Number]`
  },
  [Country.GERMANY]: {
    hook: "Ich sehe, Ihrer Website fehlt eine DSGVO-konforme Datenschutzerklärung; wir können dies beheben und die Lead-Erfassung kostenlos automatisieren.",
    subject: "[Ihr Name] - Dringende DSGVO-Audit für [Business Name]",
    body: `Sehr geehrte/r Herr/Frau [Owner Name],

Mein Name ist [Your Name] von [Your Company]. Bei der Überprüfung Ihrer Website fiel mir auf, dass ein kritischer Punkt fehlt: **eine DSGVO-konforme Datenschutzerklärung.** Diese Nichteinhaltung kann Sie erheblichen rechtlichen Risiken aussetzen.

Ich helfe lokalen Unternehmen im [Niche], diese Probleme zu beheben und ihre Website in eine **konforme Lead-Generierungsmaschine** zu verwandeln.

Ich habe eine 5-Punkte-Audit erstellt, die genau aufzeigt, wo Sie Leads verlieren und gegen Richtlinien verstoßen. Ich kann noch heute **einen kostenlosen KI-Chat-Agenten implementieren**, um $24/7$ Leads zu erfassen.

Hätten Sie morgen um [Time] 5 Minuten Zeit, um dieses kostenlose Audit zu besprechen?

Mit freundlichen Grüßen,
[Your Name]
[Your Phone Number]`
  },
  [Country.JAPAN]: {
    hook: "お客様のサイトに重要なプライバシーポリシーが見当たりません。これを修正し、リード獲得を無料で自動化できます。",
    subject: "[Your Name] - [Business Name]の緊急プライバシーポリシー監査",
    body: `[Owner Name]様,

[Your Company]の[Your Name]と申します。[Business Name]様のウェブサイトを確認したところ、重要な要素である**プライバシーポリシー**が不足していることに気づきました。この法令不遵守は、貴社を重大な法的リスクにさらす可能性があります。

私は、[Niche]の地元企業がこれらの問題を解決し、ウェブサイトを**法令遵守したリード獲得マシン**に変えるお手伝いを専門としています。

貴社がどこでリードを失い、ポリシーに違反しているかを正確に示す5点監査を作成しました。本日より、リードを$24/7$で獲得するための**無料のAIチャットエージェントを導入**できます。

明日[Time]に、この無料監査について5分ほどお話しさせていただけますでしょうか？

敬具,
[Your Name]
[Your Phone Number]`
  }
};

// The prompt provided a US English template. We use this as base. 
// For Germany/Japan, we rely on the AI Personalization step to translate this base template.
const FOLLOWUP_TEMPLATE_BASE = {
  subject: "I've created an AI appointment booking assistant for [Business Name]",
  body: `Hi [Owner Name],

I tried reaching you earlier regarding your website at **[Client Address]**.

I noticed your site (which is a great brochure!) is missing a crucial link between customer interest and confirmed appointments. Every time a customer searches "[Niche] nearest my house," they hit a roadblock if no one is there to answer instantly.

I used your business's details (phone: **[Client Phone Number]**) to quickly set up a sample **AI Appointment Booking Assistant**. This system is designed to:

1.  Answer questions $24/7$.
2.  Instantly qualify leads (replacing wasted time chasing unqualified customers).
3.  Book appointments directly into your calendar.

I can show you a live, working example of this system—customized for your business—in just 10 minutes.

Are you available for a quick demo call tomorrow at [Time]?

Best regards,

[Your Name]
[Your Phone Number]`
};

const OutreachTools: React.FC<OutreachToolsProps> = ({ leads }) => {
  const [activeTab, setActiveTab] = useState<Country>(Country.US_UK);
  const [emailStage, setEmailStage] = useState<EmailStage>('initial');
  const [selectedLeadId, setSelectedLeadId] = useState<string>('');
  const [emailContent, setEmailContent] = useState('');
  const [subjectLine, setSubjectLine] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  // Filter leads by active country tab
  const filteredLeads = leads.filter(l => l.country === activeTab);

  const getCurrentTemplate = () => {
    if (emailStage === 'initial') {
      return INITIAL_TEMPLATES[activeTab];
    }
    // For follow-up, we use the base English template for all, relying on AI to translate if needed
    return FOLLOWUP_TEMPLATE_BASE;
  };

  // Reset content when tab or stage changes
  useEffect(() => {
    const tmpl = getCurrentTemplate();
    setEmailContent(tmpl.body);
    setSubjectLine(tmpl.subject);
    setSelectedLeadId('');
  }, [activeTab, emailStage]);

  const handlePersonalize = async () => {
    if (!selectedLeadId) return;
    const lead = leads.find(l => l.id === selectedLeadId);
    if (!lead) return;

    setIsGenerating(true);
    // Determine language based on country
    const lang = activeTab === Country.GERMANY ? 'German' : activeTab === Country.JAPAN ? 'Japanese' : 'English';
    
    // Inject basic fields first
    const tmpl = getCurrentTemplate();
    let currentBody = tmpl.body
      .replace(/\[Business Name\]/g, lead.businessName)
      .replace(/\[Niche\]/g, lead.niche)
      .replace(/\[Owner Name\]/g, 'Owner')
      // Inject Geo-Data
      .replace(/\[Client Address\]/g, lead.address || 'your address')
      .replace(/\[Client Phone Number\]/g, lead.phone || 'your phone number');

    const currentSubject = tmpl.subject.replace(/\[Business Name\]/g, lead.businessName);

    setSubjectLine(currentSubject);

    // If we are doing follow-up for non-English, we explicitly ask AI to translate/adapt the English base
    const personalized = await personalizeEmail(currentBody, lead, lang);
    setEmailContent(personalized);
    setIsGenerating(false);
  };

  const copyToClipboard = () => {
    const fullText = `Subject: ${subjectLine}\n\n${emailContent}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-white">Global Outreach Engine</h2>
      </div>

      {/* Country Tabs */}
      <div className="flex border-b border-slate-700">
        {Object.values(Country).map(country => (
          <button
            key={country}
            onClick={() => setActiveTab(country)}
            className={`px-6 py-3 font-medium text-sm transition-colors relative ${
              activeTab === country 
                ? 'text-blue-400 bg-slate-800/50' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
            }`}
          >
            {country}
            {activeTab === country && (
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500"></div>
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Context / Selection */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 space-y-6 h-fit">
          
          {/* Stage Selector */}
          <div className="bg-slate-900/50 p-1 rounded-lg flex border border-slate-700">
            <button
              onClick={() => setEmailStage('initial')}
              className={`flex-1 py-2 text-sm font-medium rounded-md flex items-center justify-center gap-2 transition ${
                emailStage === 'initial' 
                ? 'bg-blue-600 text-white shadow' 
                : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <MessageSquare className="w-4 h-4" /> Cold Pitch
            </button>
            <button
              onClick={() => setEmailStage('followup')}
              className={`flex-1 py-2 text-sm font-medium rounded-md flex items-center justify-center gap-2 transition ${
                emailStage === 'followup' 
                ? 'bg-blue-600 text-white shadow' 
                : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <History className="w-4 h-4" /> Follow-Up
            </button>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-2">1. Select Target Lead</h3>
            <p className="text-xs text-slate-400 mb-4">
              {emailStage === 'initial' 
                ? `Choose a new lead in ${activeTab} to pitch compliance.`
                : `Choose a contacted lead in ${activeTab} to pitch the AI Agent.`}
            </p>
            <select
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
              value={selectedLeadId}
              onChange={e => setSelectedLeadId(e.target.value)}
            >
              <option value="">-- Select Lead --</option>
              {filteredLeads.map(lead => (
                <option key={lead.id} value={lead.id}>
                  {lead.businessName} {lead.address ? `(${lead.address.split(',')[0]})` : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
              {emailStage === 'initial' ? 'Compliance Hook' : 'Geo-Data Strategy'}
            </h4>
            <p className="text-sm text-emerald-400 font-medium italic">
              {emailStage === 'initial' 
                ? `"${INITIAL_TEMPLATES[activeTab].hook}"`
                : `"Uses [Client Address] & [Phone] to prove local presence and sells the AI Booking Assistant."`
              }
            </p>
          </div>

          <button
            onClick={handlePersonalize}
            disabled={!selectedLeadId || isGenerating}
            className={`w-full py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition ${
               !selectedLeadId || isGenerating
               ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
               : 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-900/20'
            }`}
          >
            {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            AI Personalize Email
          </button>
        </div>

        {/* Email Editor */}
        <div className="lg:col-span-2 bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col h-full min-h-[500px]">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Mail className="w-5 h-5 text-blue-400"/> Generated Email
                </h3>
                <button 
                    onClick={copyToClipboard}
                    className="flex items-center gap-1 text-sm bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded transition text-white"
                >
                    {copied ? <Check className="w-4 h-4 text-emerald-400"/> : <Copy className="w-4 h-4"/>}
                    {copied ? 'Copied' : 'Copy Text'}
                </button>
            </div>
            
            <div className="mb-4">
                <label className="text-xs text-slate-500 uppercase font-bold">Subject Line</label>
                <input
                  type="text"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-slate-200 mt-1 focus:ring-1 focus:ring-blue-500 outline-none"
                  value={subjectLine}
                  onChange={(e) => setSubjectLine(e.target.value)}
                />
            </div>

            <div className="flex-1 flex flex-col">
                 <label className="text-xs text-slate-500 uppercase font-bold">Body Content</label>
                 <textarea
                    className="flex-1 w-full mt-1 bg-slate-900 border border-slate-700 rounded-lg p-4 text-slate-300 focus:ring-1 focus:ring-blue-500 outline-none font-mono text-sm leading-relaxed"
                    value={emailContent}
                    onChange={(e) => setEmailContent(e.target.value)}
                 />
            </div>
            
            {emailStage === 'followup' && (
              <div className="mt-4 flex gap-2 text-xs text-slate-500">
                <span className="bg-slate-900 px-2 py-1 rounded border border-slate-700 text-indigo-400">
                  Data Used: Address
                </span>
                <span className="bg-slate-900 px-2 py-1 rounded border border-slate-700 text-indigo-400">
                  Data Used: Phone
                </span>
                <span className="bg-slate-900 px-2 py-1 rounded border border-slate-700 text-indigo-400">
                  Hook: Nearest Dealer
                </span>
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default OutreachTools;