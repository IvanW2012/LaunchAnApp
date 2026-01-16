/**
 * Application-wide constants
 */

export const APP_NAME = "LaunchAnApp";
export const APP_DESCRIPTION = "A modern Next.js application with TailwindCSS";

export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  CONTACT: "/contact",
} as const;

export const API_ENDPOINTS = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api",
} as const;
