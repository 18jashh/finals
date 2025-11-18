import React from 'react';

export type Language = 'en' | 'mr';

export type Page = 
  | 'signin'
  | 'welcome'
  | 'home' 
  | 'complaint' 
  | 'development' 
  | 'booth' 
  | 'facilities' 
  | 'news'
  | 'events'
  | 'contact'
  | 'feedback'
  | 'schemes'
  | 'voter_guide'
  | 'testimonials'
  | 'ask_pravin_tidme'
  | 'intro_showcase'
  | 'about_pravin_tidme'
  | 'profile'
  | 'admin_login'
  | 'admin_dashboard';

export interface User {
  name: string;
  mobile: string;
  ward: { en: string; mr: string };
}

export interface Feature {
  id: Page;
  title: { en: string; mr: string };
  description: { en: string; mr: string };
  // Fix: Replaced JSX.Element with React.ReactElement to avoid issues with the JSX namespace in .ts files.
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactElement;
}

export interface Scheme {
  category: string;
  name: { en: string; mr: string };
  summary: { en: string; mr: string };
  eligibility: { en: string; mr: string };
  documents: { en: string; mr: string };
  link: string;
}

export type ComplaintStatus = 'Pending' | 'In Progress' | 'Resolved';

export interface StatusUpdate {
  status: ComplaintStatus;
  date: string;
  details: { en: string; mr: string };
}

export interface Complaint {
  id: string;
  username: string;
  category: { en: string; mr: string };
  description: string;
  statusHistory: StatusUpdate[];
}

export interface DevelopmentWork {
  id: number;
  type: 'Ongoing' | 'Completed';
  title: { en: string; mr: string };
  description: { en: string; mr: string };
  budget: string;
  timeline: { en: string; mr: string };
  progress: number;
  image: string;
}

export interface Facility {
  name: { en: string; mr: string };
  type: 'hospital' | 'school' | 'police' | 'office';
}

export interface ChatMessage {
  sender: 'user' | 'bot';
  // FIX: Changed text from string to an object to support multilingual content.
  text: { en: string; mr: string };
  options?: { key: string; text: { en: string; mr: string }; }[];
}

export interface QnaPair {
  question: { en: string, mr: string };
  answer: { en: string, mr: string };
  keywords: string[];
}

export interface VoterQnaPair {
  question: { en: string; mr: string };
  answer: { en: string; mr: string };
  keywords: string[];
  isFollowUp?: boolean;
  followUpQuestion?: { en: string; mr: string };
}

export interface ShowcaseSlide {
  background: string;
  headline: { en: string; mr: string };
  tagline: { en: string; mr: string };
}

export interface FeedbackEntry {
  id: number;
  name: string;
  rating: number;
  comment: { en: string; mr: string };
  date: string;
  published?: boolean;
}

export interface Testimonial {
  id: number;
  name: string;
  photo: string;
  quote: { en: string; mr: string };
  ward: { en: string; mr: string };
}

// Types for Scheme Eligibility Checker
export type UserCategory = 'General' | 'OBC' | 'SC' | 'ST' | 'NT' | 'SBC' | 'EWS';
export type HousingStatus = 'own' | 'rented' | 'kutcha';
export type LocationType = 'urban' | 'rural';
export type Gender = 'male' | 'female' | 'other';
export type EducationLevel = 'below_10th' | '10th' | '12th' | 'graduate' | 'post_graduate';
export type EmploymentStatus = 'employed' | 'unemployed' | 'self_employed' | 'student';
export type MaritalStatus = 'single' | 'married' | 'widow' | 'divorced';
export type RationCardType = 'apl' | 'bpl' | 'aay' | 'none';


export interface EligibilityFormData {
  name: string;
  age: number | '';
  gender: Gender;
  income: number | '';
  category: UserCategory;
  is_disabled: boolean;
  is_student: boolean;
  is_farmer: boolean;
  has_bpl_card: boolean;
  family_members: number | '';
  housing_status: HousingStatus;
  education: EducationLevel;
  location: LocationType;
  employment_status: EmploymentStatus;
  marital_status: MaritalStatus;
  ration_card_type: RationCardType;
}

export interface EligibilityRule {
  age_min?: number;
  age_max?: number;
  gender?: ('male' | 'female' | 'any')[];
  income_max?: number;
  category?: UserCategory[];
  is_disabled?: boolean;
  is_student?: boolean;
  is_farmer?: boolean;
  marital_status?: MaritalStatus[];
  bpl_required?: boolean;
  family_members_max?: number;
  housing_status?: HousingStatus[];
  location?: LocationType[];
  is_not_own_house?: boolean;
}

export interface SchemeData {
  id: string;
  name_en: string;
  name_mr: string;
  category_en: string;
  category_mr: string;
  benefits_en: string;
  benefits_mr: string;
  documents_en: string;
  documents_mr: string;
  rules: EligibilityRule;
  reasoning: Record<keyof EligibilityRule, {
    eligible_en: string;
    eligible_mr: string;
    ineligible_en: string;
    ineligible_mr: string;
  }>
}

export interface EligibilityCheckSubmission {
  id: number; // timestamp
  formData: EligibilityFormData;
  eligibleSchemes: SchemeData[];
  checkedAt: string;
}