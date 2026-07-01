export interface UserProfile {
  name: string;
  email?: string;
  picture: string;
  isSandbox?: boolean;
}

export interface AgeStats {
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  totalWeeks: number;
  totalDays: number;
  totalHours: number;
  birthWeekday: string;
  zodiacSign: string;
  zodiacIcon: string;
  daysToBirthday: number;
  birthDateString: string;
  nextBirthdayDate: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
