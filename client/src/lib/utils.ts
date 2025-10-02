import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency: string = 'USD'): string {
  if (currency === 'USD') {
    return `$${Math.round(amount).toLocaleString()}`
  } else {
    return `${Math.round(amount).toLocaleString()} افغانی`
  }
}

export function formatNumber(num: number): string {
  return Math.round(num).toLocaleString()
}