// file: lib/types/database.ts

import type {
  PostType, PostStatus, PostPriority, OrgType, UserRole,
  NotificationType, ResultType, PaperType,
  HelplineNumber, SocialLinks, ApplicationFee, VacancyBreakdown,
  QualificationDetail, AgeLimitDetail, AdditionalLink, ProgramOffered,
  ExamPatternDetail, SyllabusSubject, NegativeMarking, CutOffMarks,
  CategoryWiseResult, ScholarshipDetail, CounsellingDate, ServiceFeature,
  NotificationPreferences,
} from './common';

export interface Organization {
  id: string;
  name: string;
  full_name: string | null;
  slug: string;
  type: OrgType;
  category: string | null;
  description: string | null;
  logo_url: string | null;
  cover_image_url: string | null;
  website: string | null;
  helpline_numbers: HelplineNumber[];
  email_contacts: { label: string; email: string }[];
  address: string | null;
  social_links: SocialLinks;
  meta_tags: string[] | null;
  is_featured: boolean;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Post {
  id: string;
  organization_id: string | null;
  organization?: Organization;
  title: string;
  slug: string;
  description: string | null;
  short_description: string | null;
  post_type: PostType;
  status: PostStatus;
  priority: PostPriority;
  total_vacancies: number | null;
  vacancy_breakdown: VacancyBreakdown[] | null;
  qualification: string | null;
  qualification_details: QualificationDetail[] | null;
  age_limit: string | null;
  age_limit_details: AgeLimitDetail[] | null;
  salary_range: string | null;
  pay_level: string | null;
  application_fee: ApplicationFee | null;
  programs_offered: ProgramOffered[];
  entrance_exam: string | null;
  seats_available: Record<string, number> | null;
  exam_pattern: string | null;
  exam_pattern_details: ExamPatternDetail[] | null;
  exam_date: string | null;
  exam_shift_details: Record<string, string>[] | null;
  exam_centers: string[] | null;
  admit_card_url: string | null;
  notification_date: string | null;
  start_date: string | null;
  last_date: string | null;
  last_date_fee: string | null;
  correction_window_start: string | null;
  correction_window_end: string | null;
  result_date: string | null;
  interview_date: string | null;
  counselling_dates: CounsellingDate[] | null;
  apply_link: string | null;
  notification_pdf: string | null;
  syllabus_pdf: string | null;
  admit_card_link: string | null;
  result_link: string | null;
  answer_key_link: string | null;
  cut_off_link: string | null;
  counselling_link: string | null;
  additional_links: AdditionalLink[];
  scholarship_amount: string | null;
  scholarship_details: ScholarshipDetail[] | null;
  income_limit: string | null;
  featured_image: string | null;
  gallery: { url: string; caption?: string }[];
  tags: string[] | null;
  search_keywords: string | null;
  meta_title: string | null;
  meta_description: string | null;
  view_count: number;
  save_count: number;
  share_count: number;
  apply_click_count: number;
  is_featured: boolean;
  is_pinned: boolean;
  is_verified: boolean;
  published_at: string | null;
  expires_at: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface Syllabus {
  id: string;
  post_id: string | null;
  organization_id: string | null;
  organization?: Organization;
  post?: Post;
  title: string;
  slug: string | null;
  subjects: SyllabusSubject[];
  total_marks: number | null;
  total_questions: number | null;
  duration_minutes: number | null;
  negative_marking: NegativeMarking | null;
  passing_marks: Record<string, number> | null;
  preparation_tips: string | null;
  important_notes: string | null;
  pdf_url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface PreviousPaper {
  id: string;
  post_id: string | null;
  organization_id: string | null;
  organization?: Organization;
  post?: Post;
  title: string;
  year: number | null;
  set_name: string | null;
  paper_type: PaperType;
  pdf_url: string;
  solution_pdf_url: string | null;
  subject: string | null;
  tags: string[] | null;
  download_count: number;
  is_free: boolean;
  is_active: boolean;
  created_at: string;
}

export interface Result {
  id: string;
  post_id: string | null;
  organization_id: string | null;
  organization?: Organization;
  post?: Post;
  title: string;
  slug: string | null;
  result_type: ResultType;
  result_date: string | null;
  result_pdf_url: string | null;
  result_link: string | null;
  cut_off_marks: CutOffMarks[] | null;
  total_selected: number | null;
  category_wise: CategoryWiseResult[] | null;
  next_stage: string | null;
  next_stage_date: string | null;
  remarks: string | null;
  is_active: boolean;
  created_at: string;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  type: NotificationType;
  target: string;
  target_segment: Record<string, string[]> | null;
  link_type: string | null;
  link_id: string | null;
  link_url: string | null;
  image_url: string | null;
  priority: string;
  send_push: boolean;
  send_email: boolean;
  send_whatsapp: boolean;
  send_telegram: boolean;
  scheduled_at: string | null;
  sent_at: string | null;
  delivered_count: number;
  opened_count: number;
  clicked_count: number;
  is_sent: boolean;
  created_by: string | null;
  created_at: string;
}

export interface User {
  id: string;
  auth_id: string | null;
  name: string | null;
  email: string | null;
  phone: string | null;
  avatar_url: string | null;
  district: string | null;
  qualification: string | null;
  date_of_birth: string | null;
  gender: string | null;
  category: string | null;
  interested_orgs: string[] | null;
  interested_categories: string[] | null;
  interested_tags: string[] | null;
  notification_preferences: NotificationPreferences;
  plan: string;
  plan_expires_at: string | null;
  saved_posts: string[];
  applied_posts: string[];
  fcm_tokens: string[];
  role: UserRole;
  is_active: boolean;
  last_active_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Page {
  id: string;
  title: string;
  slug: string;
  content: string | null;
  meta_title: string | null;
  meta_description: string | null;
  is_published: boolean;
  display_order: number;
  show_in_menu: string;
  created_at: string;
  updated_at: string;
}

export interface Banner {
  id: string;
  title: string | null;
  image_url: string;
  mobile_image_url: string | null;
  link_url: string | null;
  link_type: string | null;
  position: string;
  display_order: number;
  starts_at: string | null;
  ends_at: string | null;
  is_active: boolean;
  click_count: number;
  impression_count: number;
  is_sponsored: boolean;
  sponsor_name: string | null;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  parent_id: string | null;
  type: string | null;
  icon: string | null;
  color: string | null;
  description: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  children?: Category[];
}

export interface ImportantDate {
  id: string;
  post_id: string | null;
  title: string;
  date: string;
  date_type: string | null;
  description: string | null;
  reminder_days: number[];
  is_tentative: boolean;
  created_at: string;
}

export interface FAQ {
  id: string;
  post_id: string | null;
  organization_id: string | null;
  question: string;
  answer: string;
  category: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
}

export interface Contact {
  id: string;
  user_id: string | null;
  name: string;
  phone: string | null;
  email: string | null;
  subject: string | null;
  message: string;
  type: string;
  related_post_id: string | null;
  status: string;
  admin_notes: string | null;
  assigned_to: string | null;
  resolved_at: string | null;
  created_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string | null;
  featured_image: string | null;
  author_id: string | null;
  author?: User;
  category: string | null;
  tags: string[] | null;
  related_posts: string[] | null;
  view_count: number;
  is_published: boolean;
  published_at: string | null;
  meta_title: string | null;
  meta_description: string | null;
  created_at: string;
  updated_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string | null;
  content: string;
  avatar_url: string | null;
  rating: number | null;
  is_featured: boolean;
  is_active: boolean;
  display_order: number;
  created_at: string;
}

export interface AppSetting {
  id: string;
  key: string;
  value: unknown;
  category: string | null;
  description: string | null;
  updated_at: string;
}

export interface AnalyticsEvent {
  id: string;
  event_type: string;
  user_id: string | null;
  post_id: string | null;
  page_url: string | null;
  referrer: string | null;
  search_query: string | null;
  device: string | null;
  district: string | null;
  metadata: Record<string, unknown> | null;
  created_at: string;
}

export interface Subscription {
  id: string;
  user_id: string | null;
  plan: string;
  amount: number;
  currency: string;
  payment_id: string | null;
  payment_method: string | null;
  starts_at: string;
  expires_at: string;
  is_active: boolean;
  auto_renew: boolean;
  cancelled_at: string | null;
  created_at: string;
}

export interface CoachingService {
  id: string;
  title: string;
  slug: string | null;
  description: string | null;
  price: number;
  discounted_price: number | null;
  category: string | null;
  features: ServiceFeature[];
  duration: string | null;
  is_active: boolean;
  display_order: number;
  booking_count: number;
  created_at: string;
}

export interface Menu {
  id: string;
  location: string;
  label: string;
  icon: string | null;
  link_type: string | null;
  link_value: string | null;
  parent_id: string | null;
  display_order: number;
  is_active: boolean;
  badge_text: string | null;
  badge_color: string | null;
  created_at: string;
  children?: Menu[];
}
