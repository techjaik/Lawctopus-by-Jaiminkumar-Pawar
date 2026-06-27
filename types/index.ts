import { ComponentType } from "react";

export interface StatItem {
  number?: number;
  suffix?: string;
  value?: string;
  label: string;
  mono: boolean;
}

export interface CourseMonth {
  month: string;
  title: string;
  focus: string;
  output: string;
}

export interface ContractCard {
  icon: ComponentType<{ className?: string }>;
  title: string;
  category: string;
  description: string;
}

export interface FacultyMember {
  name: string;
  photo: string;
  role: string;
  experience: string;
  credential: string;
  bio: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  designation: string;
  cohort: string;
}

export interface AssignmentItem {
  id: string;
  title: string;
  description: string;
  skillsAcquired: string[];
  deliverable: string;
}

export interface CareerMilestone {
  step: string;
  title: string;
  description: string;
  outcome: string;
}
