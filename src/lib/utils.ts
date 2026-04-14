import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function handleGeminiError(error: any): string {
  if (error?.status === 401 || error?.status === 403) {
    return "API key is missing or invalid";
  }
  if (error?.status === 429) {
    return "Rate limit reached, please wait a moment";
  }
  if (error?.status >= 500) {
    return "Server error on our end, try again shortly";
  }
  if (
    error instanceof TypeError || 
    error?.message?.toLowerCase().includes('fetch') || 
    error?.message?.toLowerCase().includes('network') ||
    error?.message?.toLowerCase().includes('failed to connect') ||
    error?.message?.toLowerCase().includes('timeout')
  ) {
    return "Connection timed out, please check your internet";
  }
  return "An unexpected error occurred.";
}
