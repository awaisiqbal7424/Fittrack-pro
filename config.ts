
import React from 'react';
import { Activity, Zap, Users, Smartphone } from 'lucide-react';

// --- Types ---
export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface PricingTier {
  name: string;
  price: {
    monthly: string;
    yearly: string;
  };
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

// --- Constants ---
export const FEATURES: Feature[] = [
  {
    id: 'tracking',
    title: 'Biometric Intelligence',
    description: 'Proprietary V3 sensor algorithms track VO2 Max, recovery heart rate, and muscular load with 99.4% precision.',
    icon: React.createElement(Activity, { className: "w-6 h-6" })
  },
  {
    id: 'adaptive-coach',
    title: 'Adaptive Performance Coaching',
    description: 'Advanced physiological modeling that adjusts your reps and intensity in real-time based on live fatigue indicators.',
    icon: React.createElement(Zap, { className: "w-6 h-6" })
  },
  {
    id: 'community',
    title: 'Hyper-Social Tribes',
    description: 'Connect with local runners and gym-goers. Compete in AR challenges and climb global reputation leaderboards.',
    icon: React.createElement(Users, { className: "w-6 h-6" })
  },
  {
    id: 'sync',
    title: 'Universal Ecosystem',
    description: 'Zero-latency sync with Apple Watch, Oura, Garmin, and Peloton. One dashboard for your entire health stack.',
    icon: React.createElement(Smartphone, { className: "w-6 h-6" })
  }
];

export const PRICING: PricingTier[] = [
  {
    name: 'Starter',
    price: { monthly: '$0', yearly: '$0' },
    description: 'The foundation for your journey.',
    features: ['Activity tracking', 'Basic nutrition log', 'Community access', 'Single device sync']
  },
  {
    name: 'Pro Performance',
    price: { monthly: '$14.99', yearly: '$11.99' },
    description: 'Maximum data for peak athletes.',
    isPopular: true,
    features: ['Everything in Starter', 'Pro Performance Analysis', 'Unlimited Device Sync', 'Personalized Meal Plans', 'Priority 24/7 Support', 'Advanced Sleep Metrics']
  },
  {
    name: 'Elite Team',
    price: { monthly: '$39.99', yearly: '$32.99' },
    description: 'Professional suite for coaches.',
    features: ['Everything in Pro', 'Team Management Hub', 'Custom Branded Reports', 'Dedicated Account Manager', 'Early Access to Beta Features']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Sarah Jenkins',
    role: 'Olympic Sprinter',
    content: "FitTrack Pro's biometric intelligence is years ahead. It caught my overtraining signs before I even felt the fatigue.",
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    name: 'Marcus Thorne',
    role: 'Hybrid Athlete',
    content: "I finally stopped guessing. The coaching algorithms push me exactly where I need it, especially on those heavy leg days.",
    avatar: 'https://i.pravatar.cc/150?u=marcus'
  },
  {
    name: 'Elena Rodriguez',
    role: 'Biohacker',
    content: "The most comprehensive health dashboard I've ever used. The data visualization is clean, fast, and incredibly actionable.",
    avatar: 'https://i.pravatar.cc/150?u=elena'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Does it work offline?",
    answer: "Yes, FitTrack Pro caches your workout data locally and syncs automatically the moment you reconnect to the cloud."
  },
  {
    question: "How secure is my health data?",
    answer: "We use decentralized encryption protocols. Your health data is your own; we never have access to your personal identifiers."
  },
  {
    question: "Can I use it with my Apple Watch?",
    answer: "Absolutely. We have a native watchOS app that provides real-time haptic feedback and live heart-rate monitoring."
  }
];
