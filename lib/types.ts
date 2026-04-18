export type LeadStatus = "new" | "contacted" | "proposal_sent" | "closed";
export type LeadSource = "project_request" | "contact";

export type LeadRecord = {
  id: string;
  created_at: string;
  source: LeadSource;
  name: string;
  business_name: string | null;
  phone: string;
  email: string;
  service_type: string | null;
  package_name: string | null;
  timeline: string | null;
  budget: string | null;
  features: string[] | null;
  project_details: string;
  need_admin_dashboard: boolean | null;
  need_booking_system: boolean | null;
  status: LeadStatus;
};

export type FormState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[] | undefined>;
};
