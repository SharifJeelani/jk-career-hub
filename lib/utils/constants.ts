// file: lib/utils/constants.ts

export const APP_NAME = 'JK Career Hub';
export const APP_DESCRIPTION = "J&K's #1 platform for government jobs, university admissions, entrance exams, scholarships & career guidance.";

export const ITEMS_PER_PAGE = 12;
export const ADMIN_ITEMS_PER_PAGE = 20;

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
export const ALLOWED_PDF_TYPES = ['application/pdf'];

export const STORAGE_BUCKETS = {
  LOGOS: 'logos',
  POSTS: 'posts',
  BANNERS: 'banners',
  PAPERS: 'papers',
  SYLLABUS: 'syllabus',
  BLOG: 'blog',
  AVATARS: 'avatars',
  GENERAL: 'general',
} as const;
