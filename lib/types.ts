export type RiskLevel = "low" | "medium" | "high";
export type ReportStatus = "draft" | "processing" | "completed" | "failed";
export type FollowUpStatus =
  | "none"
  | "pending"
  | "contacted"
  | "revisit_required"
  | "completed";

export interface Practitioner {
  id: string;
  name: string;
  title: string;
  storeId: string;
}

export interface Store {
  id: string;
  name: string;
  address: string;
  phone: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  age: number;
  gender: "男" | "女";
}

export interface CustomerAccount {
  id: string;
  name: string;
  mobile: string;
  familyMembers: FamilyMember[];
  reportIds: string[];
  latestTestDate: string;
  latestHealthScore: number;
  followUpStatus: FollowUpStatus;
}

export interface ReportFinding {
  id: string;
  name: string;
  originalTerm: string;
  riskLevel: RiskLevel;
  isSevere?: boolean;
  explanation: string;
}

export interface BodySystemResult {
  id: string;
  name: string;
  riskLevel: RiskLevel;
  explanation: string;
  findings: ReportFinding[];
  lifestyleSuggestions: string[];
  practitionerRecommendation: string;
}

export interface Recommendation {
  id: string;
  type: "consultation" | "revisit" | "treatment" | "product";
  title: string;
  description: string;
}

export interface HealthReport {
  id: string;
  publicToken: string;
  customerAccountId: string;
  familyMemberId: string;
  practitionerId: string;
  storeId: string;
  testDate: string;
  healthScore: number;
  overallRisk: RiskLevel;
  reportStatus: ReportStatus;
  followUpStatus: FollowUpStatus;
  summary: string;
  bodySystems: BodySystemResult[];
  recommendations: Recommendation[];
}
