import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const PAGE_SIZE = 12;

export const WRITING_PAGE_SIZE = 2;

export function totalPages(itemCount: number, size = PAGE_SIZE): number {
  return Math.max(1, Math.ceil(itemCount / size));
}
