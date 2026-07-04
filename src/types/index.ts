import type { ComponentType } from "react";

/** A bilingual string: provide both languages, the app picks the active one. */
export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ServiceItem {
  id: string;
  icon: ComponentType<{ className?: string }>;
  title: LocalizedText;
  description: LocalizedText;
  features: LocalizedText[];
}

export interface ProcessStep {
  id: string;
  step: number;
  title: LocalizedText;
  description: LocalizedText;
}

export interface StatItem {
  id: string;
  value: number;
  suffix?: string;
  label: LocalizedText;
}

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  location: LocalizedText;
  image: string;
  tempBefore: number;
  tempAfter: number;
}

export interface TestimonialItem {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  quote: LocalizedText;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface NavLink {
  labelKey: string;
  path: string;
}
