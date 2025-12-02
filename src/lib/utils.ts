import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { formatInTimeZone } from 'date-fns-tz';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'BDT',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString: string) {
    if (!dateString) return "N/A";
    try {
        const date = new Date(dateString);
        // Always format in UTC to prevent timezone shifts between server and client
        return formatInTimeZone(date, 'UTC', 'dd MMM yyyy');
    } catch (e) {
        return "Invalid Date";
    }
}

export function formatDateTime(dateString: string) {
    if (!dateString) return "N/A";
    try {
        const date = new Date(dateString);
        // Always format in UTC to prevent timezone shifts
        return formatInTimeZone(date, 'UTC', 'dd MMM yyyy, hh:mm a');
    } catch(e) {
        return "Invalid Date";
    }
}
