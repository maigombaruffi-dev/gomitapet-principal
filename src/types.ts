/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Symptom {
  id: string;
  text: string;
}

export interface Benefit {
  id: string;
  title: string;
  icon: string; // Lucide icon name
  description: string;
}

export interface ValueItem {
  id: string;
  title: string;
  originalPrice: string;
  currentPrice: string;
  description: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  potsCount: number;
  badge?: string;
  priceOriginal: string;
  priceCurrent: string;
  priceInstallments: string; // "12x de R$ X"
  valuePerPot: string;
  isPopular?: boolean;
  savePercent?: string;
  shipping: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  name: string;
  dogName: string;
  dogBreed: string;
  text: string;
  stars: number;
  avatarUrl: string;
  date: string;
  hasPhoto?: boolean;
  photoUrl?: string;
}
