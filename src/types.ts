export type SubscriptionPlan = 'bronze' | 'silver' | 'gold';

export interface VideoItem {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  status: 'ready' | 'editing' | 'published' | 'draft';
  platform: 'instagram' | 'tiktok' | 'both';
  views?: number;
  likes?: number;
  date: string;
  url?: string;
}

export interface IdeaItem {
  id: string;
  title: string;
  category: 'blogger' | 'educational' | 'admin' | 'trend';
  hook: string;
  script: string;
  caption: string;
  hashtags: string[];
  saved: boolean;
}

export interface StoryItem {
  id: string;
  title: string;
  type: 'poll' | 'qa' | 'behind_scenes' | 'product_intro';
  content: string;
  status: 'designed' | 'published';
  bgTheme: string;
}

export interface SubscriptionInfo {
  planName: string;
  price: string;
  status: 'active' | 'trial' | 'expired';
  expiryDate: string;
  features: string[];
}

export interface AnalyticsStats {
  followerGrowth: string;
  engagementRate: string;
  reachCount: string;
  savedIdeasCount: number;
}
