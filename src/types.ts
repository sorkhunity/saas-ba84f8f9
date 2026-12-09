export type SubscriptionPlan = 'برنزی' | 'نقلی' | 'طلایی';

export interface VideoItem {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  status: 'آماده' | 'در حال ادیت' | 'منتشر شده' | 'پیش‌نویس';
  platform: 'اینستاگرام' | 'تیک‌تاک' | 'هر دو';
  views?: number;
  likes?: number;
  date: string;
  url?: string;
}

export interface IdeaItem {
  id: string;
  title: string;
  category: 'بلاگری' | 'آموزشی' | 'ادمین' | 'ترند';
  hook: string;
  script: string;
  caption: string;
  hashtags: string[];
  saved: boolean;
}

export interface StoryItem {
  id: string;
  title: string;
  type: 'نظرسنجی' | 'پرسش و پاسخ' | 'پشت صحنه' | 'معرفی محصول';
  content: string;
  status: 'طراحی شده' | 'منتشر شده';
  bgTheme: string;
}

export interface SubscriptionInfo {
  planName: string;
  price: string;
  status: 'فعال' | 'آزمایشی' | 'منقضی شده';
  expiryDate: string;
  features: string[];
}

export interface AnalyticsStats {
  followerGrowth: string;
  engagementRate: string;
  reachCount: string;
  savedIdeasCount: number;
}
