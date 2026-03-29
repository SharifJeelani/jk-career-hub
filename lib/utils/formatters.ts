// file: lib/utils/formatters.ts
import { format, formatDistanceToNow, isAfter, isBefore, differenceInDays, parseISO } from 'date-fns';

export function formatDate(date: string | Date | null): string {
  if (!date) return 'N/A';
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'dd MMM yyyy');
}

export function formatDateTime(date: string | Date | null): string {
  if (!date) return 'N/A';
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'dd MMM yyyy, hh:mm a');
}

export function formatRelativeDate(date: string | Date | null): string {
  if (!date) return 'N/A';
  const d = typeof date === 'string' ? parseISO(date) : date;
  return formatDistanceToNow(d, { addSuffix: true });
}

export function formatDateRange(start: string | null, end: string | null): string {
  if (!start && !end) return 'N/A';
  if (start && !end) return `From ${formatDate(start)}`;
  if (!start && end) return `Until ${formatDate(end)}`;
  return `${formatDate(start)} — ${formatDate(end)}`;
}

export function getDaysRemaining(date: string | null): number | null {
  if (!date) return null;
  const d = parseISO(date);
  if (isBefore(d, new Date())) return 0;
  return differenceInDays(d, new Date());
}

export function getDeadlineStatus(lastDate: string | null): {
  label: string;
  color: string;
  urgent: boolean;
} {
  if (!lastDate) return { label: 'No deadline', color: 'text-dark-400', urgent: false };
  const days = getDaysRemaining(lastDate);
  if (days === null || days === 0) {
    return { label: 'Deadline passed', color: 'text-red-400', urgent: false };
  }
  if (days <= 2) {
    return { label: `${days} day${days > 1 ? 's' : ''} left`, color: 'text-red-400', urgent: true };
  }
  if (days <= 7) {
    return { label: `${days} days left`, color: 'text-orange-400', urgent: true };
  }
  if (days <= 15) {
    return { label: `${days} days left`, color: 'text-yellow-400', urgent: false };
  }
  return { label: `${days} days left`, color: 'text-green-400', urgent: false };
}

export function isExpired(date: string | null): boolean {
  if (!date) return false;
  return isBefore(parseISO(date), new Date());
}

export function isFuture(date: string | null): boolean {
  if (!date) return false;
  return isAfter(parseISO(date), new Date());
}

export function formatCurrency(amount: number | null | undefined): string {
  if (amount === null || amount === undefined) return 'N/A';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number | null | undefined): string {
  if (num === null || num === undefined) return '0';
  if (num >= 10000000) return `${(num / 10000000).toFixed(1)}Cr`;
  if (num >= 100000) return `${(num / 100000).toFixed(1)}L`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1048576).toFixed(1)} MB`;
}

export function formatPhoneNumber(phone: string): string {
  if (!phone) return '';
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  }
  if (cleaned.length === 12 && cleaned.startsWith('91')) {
    return `+91 ${cleaned.slice(2, 7)} ${cleaned.slice(7)}`;
  }
  return phone;
}
