import { twMerge } from "tailwind-merge";
import { clsx, type ClassValue } from "clsx";
import { createParser } from "nuqs";

export const cn = (...classList: ClassValue[]) => {
  return twMerge(clsx(...classList));
};

export function setCookie(name: string, value: string, days = 3650) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  const expires = `expires=${date.toUTCString()}`;
  document.cookie = `${name}=${encodeURIComponent(
    value,
  )}; ${expires}; path=/; `;
}

export function getCookie(name: string) {
  const cookies = document.cookie.split("; ");
  for (const cookie of cookies) {
    const [cookieName, cookieValue] = cookie.split("=");
    if (cookieName === name) {
      return decodeURIComponent(cookieValue);
    }
  }
  return null;
}

export const formatCurrency = (amount: number, currency: string = "NGN") => {
  const format = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  });
  return format.format(amount);
};

export function capitalizeFirstWord(text: string): string {
  if (!text.trim()) return text;

  const words = text.split(" ");
  words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);

  return words.join(" ");
}

export function cleanText(text: string) {
  return text.replace(/_/g, " ");
}

export function maskEmail(email: string): string {
  const [localPart, domain] = email.split("@");
  if (!localPart || !domain) return email;

  if (localPart.length <= 3) return `${localPart}@${domain}`;

  const first = localPart[0];
  const last = localPart[localPart.length - 1];
  const masked = "*".repeat(localPart.length - 2);

  return `${first}${masked}${last}@${domain}`;
}

export const createEnumParser = <T extends string>(allowed: readonly T[]) =>
  createParser<T>({
    parse: (value) => (allowed.includes(value as T) ? (value as T) : null),
    serialize: (value) => value,
  });

export const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
