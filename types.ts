export enum Country {
  US_UK = 'US/UK',
  GERMANY = 'Germany',
  JAPAN = 'Japan',
}

export enum LeadStatus {
  NEW = 'New',
  QUALIFIED = 'Qualified',
  CONTACTED = 'Contacted',
  IN_PROGRESS = 'In Progress',
  CLOSED = 'Closed',
}

export interface Lead {
  id: string;
  businessName: string;
  niche: string;
  websiteUrl: string;
  country: Country;
  status: LeadStatus;
  missingHttps: boolean;
  missingPrivacyPolicy: boolean;
  notes: string;
  monthlyValue: number;
  
  // Essential Geo-Data
  address: string;
  phone: string;
  googleMapsVerified: boolean;

  // New Qualification Status from Model
  qualificationStatus?: 'Outdated' | 'Compliant' | 'Pending';

  // Client Portal Access
  portalUsername?: string;
  portalPassword?: string;
}

// 2. Client Project Status
export interface ClientProject {
  clientId: string;
  businessName: string;
  leadId: string;
  monthlyFee: number; // e.g., 97 | 200 | 500
  setupFee: number; // e.g., 1000 - 3000
  paymentStatus: 'Active' | 'Delinquent' | 'Cancelled';
  startDate: string;
}

// 3. Site Authorization & Compliance Status
export interface SiteCompliance {
  clientId: string;
  adSenseStatus: 'Pending' | 'Authorized' | 'Rejected';
  hasPrivacyPolicy: boolean;
  hasTermsOfService: boolean;
  isMobileOptimized: boolean;
  chatbotActive: boolean;
}

// 4. AI & Service Upsells
export interface ServiceUpsell {
  clientId: string;
  serviceName: 'SEO' | 'Facebook Ads' | 'Custom Legal' | 'Reputation Management';
  isResold: boolean; // Tracking for GHL/Agency Resale Model
  isActive: boolean;
  cost: number;
}

export interface AuditPoint {
  title: string;
  description: string;
  severity: 'High' | 'Medium' | 'Low';
}

export interface GeneratedAudit {
  businessName: string;
  points: AuditPoint[];
}

export interface EmailTemplate {
  subject: string;
  body: string;
  language: string;
}

export interface OptimizationPlan {
  technicalSteps: string[];
  adSenseStrategy: string[];
  estimatedCPC: string;
}