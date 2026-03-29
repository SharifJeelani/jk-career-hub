// file: lib/types/common.ts

export type PostType =
  | 'job'
  | 'admission'
  | 'entrance_exam'
  | 'scholarship'
  | 'result'
  | 'form'
  | 'datesheet'
  | 'answer_key'
  | 'admit_card'
  | 'counselling'
  | 'walkin'
  | 'other';

export type PostStatus =
  | 'draft'
  | 'active'
  | 'closing_soon'
  | 'closed'
  | 'result_out'
  | 'cancelled'
  | 'upcoming';

export type PostPriority = 'urgent' | 'high' | 'normal' | 'low';

export type OrgType =
  | 'govt_board'
  | 'university'
  | 'central_govt'
  | 'bank'
  | 'military'
  | 'entrance_body'
  | 'private'
  | 'board';

export type UserRole = 'user' | 'admin' | 'editor' | 'moderator';

export type NotificationType =
  | 'new_job'
  | 'new_admission'
  | 'result'
  | 'deadline'
  | 'admit_card'
  | 'answer_key'
  | 'general'
  | 'promotion';

export type ResultType =
  | 'merit_list'
  | 'shortlist'
  | 'final'
  | 'waiting'
  | 'cut_off'
  | 'score_card'
  | 'provisional'
  | 'revised';

export type PaperType =
  | 'question_paper'
  | 'answer_key'
  | 'solved_paper'
  | 'model_paper';

export interface HelplineNumber {
  label: string;
  number: string;
}

export interface SocialLinks {
  whatsapp?: string;
  telegram?: string;
  youtube?: string;
  instagram?: string;
  twitter?: string;
  facebook?: string;
}

export interface ApplicationFee {
  general?: number;
  obc?: number;
  sc?: number;
  st?: number;
  ews?: number;
  ph?: number;
  exServicemen?: number;
  female?: number;
}

export interface VacancyBreakdown {
  category: string;
  posts: number;
  department?: string;
}

export interface QualificationDetail {
  post_name?: string;
  qualification: string;
  experience?: string;
}

export interface AgeLimitDetail {
  category: string;
  min_age?: number;
  max_age?: number;
  relaxation?: string;
}

export interface AdditionalLink {
  label: string;
  url: string;
  type?: string;
}

export interface ProgramOffered {
  name: string;
  seats?: number;
  duration?: string;
  eligibility?: string;
}

export interface ExamPatternDetail {
  subject: string;
  questions?: number;
  marks?: number;
  duration?: string;
}

export interface SyllabusSubject {
  name: string;
  topics: string[];
  marks?: number;
  questions?: number;
  weightage?: string;
}

export interface NegativeMarking {
  applicable: boolean;
  ratio?: string;
  marks_deducted?: number;
}

export interface CutOffMarks {
  category: string;
  marks: number;
  percentile?: number;
}

export interface CategoryWiseResult {
  category: string;
  selected: number;
  cutoff?: number;
}

export interface ScholarshipDetail {
  category: string;
  amount: string;
  duration?: string;
}

export interface CounsellingDate {
  round: string;
  date: string;
  description?: string;
}

export interface HomeSection {
  type: string;
  enabled: boolean;
  order: number;
  title?: string;
  limit?: number;
  filter?: Record<string, string>;
}

export interface ThemeSettings {
  primary: string;
  secondary: string;
  accent: string;
  dark_mode: boolean;
  font: string;
  radius: string;
}

export interface SEODefaults {
  title_suffix: string;
  default_description: string;
  default_og_image: string;
}

export interface FeatureFlags {
  show_blog: boolean;
  show_scholarships: boolean;
  show_testimonials: boolean;
  show_services: boolean;
  enable_premium: boolean;
  enable_ads: boolean;
  show_popup: boolean;
  maintenance_mode: boolean;
}

export interface PremiumPricing {
  monthly: number;
  quarterly: number;
  yearly: number;
  features: string[];
}

export interface NotificationPreferences {
  push: boolean;
  email: boolean;
  whatsapp: boolean;
}

export interface PopupAnnouncement {
  enabled: boolean;
  title: string;
  body: string;
  link: string;
  image: string;
}

export interface NotificationSettings {
  auto_notify_new_post: boolean;
  deadline_reminder_days: number[];
  auto_close_expired: boolean;
  daily_digest_enabled: boolean;
}

export interface ServiceFeature {
  text: string;
  included: boolean;
}

export interface MenuItem {
  id: string;
  location: string;
  label: string;
  icon?: string;
  link_type?: string;
  link_value?: string;
  parent_id?: string | null;
  display_order: number;
  is_active: boolean;
  badge_text?: string;
  badge_color?: string;
  children?: MenuItem[];
}

export interface PaginatedResponse<T> {
  data: T[];
  count: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export const JK_DISTRICTS = [
  'Srinagar', 'Anantnag', 'Baramulla', 'Budgam', 'Pulwama',
  'Kupwara', 'Bandipora', 'Ganderbal', 'Shopian', 'Kulgam',
  'Jammu', 'Udhampur', 'Rajouri', 'Poonch', 'Doda',
  'Kishtwar', 'Kathua', 'Samba', 'Ramban', 'Reasi',
] as const;

export const RESERVATION_CATEGORIES = [
  'OM', 'SC', 'ST', 'RBA', 'ALC/IB', 'EWS', 'PSP', 'OSC', 'SLC', 'Pahari',
] as const;

export const POST_TYPE_LABELS: Record<PostType, string> = {
  job: 'Government Job',
  admission: 'Admission',
  entrance_exam: 'Entrance Exam',
  scholarship: 'Scholarship',
  result: 'Result',
  form: 'Application Form',
  datesheet: 'Date Sheet',
  answer_key: 'Answer Key',
  admit_card: 'Admit Card',
  counselling: 'Counselling',
  walkin: 'Walk-in Interview',
  other: 'Other',
};

export const POST_STATUS_LABELS: Record<PostStatus, string> = {
  draft: 'Draft',
  active: 'Active',
  closing_soon: 'Closing Soon',
  closed: 'Closed',
  result_out: 'Result Out',
  cancelled: 'Cancelled',
  upcoming: 'Upcoming',
};

export const ORG_TYPE_LABELS: Record<OrgType, string> = {
  govt_board: 'Government Board',
  university: 'University',
  central_govt: 'Central Government',
  bank: 'Bank',
  military: 'Military/Defence',
  entrance_body: 'Entrance Body',
  private: 'Private',
  board: 'Education Board',
};
