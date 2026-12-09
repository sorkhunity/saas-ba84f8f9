export type SubscriptionPlanKey = 'bronze' | 'silver' | 'gold';

export type VideoStatusKey = 'ready' | 'editing' | 'published' | 'draft';
export type VideoPlatformKey = 'instagram' | 'tiktok' | 'both';

export type IdeaCategoryKey = 'vlog' | 'educational' | 'admin' | 'trend';

export type StoryTypeKey = 'poll' | 'qa' | 'behind_scenes' | 'product';
export type StoryStatusKey = 'designed' | 'published';

export type SubscriptionStatusKey = 'active' | 'trial' | 'expired';

export const VIDEO_STATUS_LABELS: Record<VideoStatusKey, string> = {
  ready: 'آماده',
  editing: 'در حال ادیت',
  published: 'منتشر شده',
  draft: 'پیش‌نویس',
};

export const VIDEO_PLATFORM_LABELS: Record<VideoPlatformKey, string> = {
  instagram: 'اینستاگرام',
  tiktok: 'تیک‌تاک',
  both: 'هر دو',
};

export const IDEA_CATEGORY_LABELS: Record<IdeaCategoryKey, string> = {
  vlog: 'بلاگری',
  educational: 'آموزشی',
  admin: 'ادمین',
  trend: 'ترند',
};

export const STORY_TYPE_LABELS: Record<StoryTypeKey, string> = {
  poll: 'نظرسنجی',
  qa: 'پرسش و پاسخ',
  behind_scenes: 'پشت صحنه',
  product: 'معرفی محصول',
};

export const STORY_STATUS_LABELS: Record<StoryStatusKey, string> = {
  designed: 'طراحی شده',
  published: 'منتشر شده',
};

export const SUBSCRIPTION_STATUS_LABELS: Record<SubscriptionStatusKey, string> = {
  active: 'فعال',
  trial: 'آزمایشی',
  expired: 'منقضی شده',
};

export interface VideoItem {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  status: VideoStatusKey;
  platform: VideoPlatformKey;
  views?: number;
  likes?: number;
  date: string;
  url?: string;
}

export interface IdeaItem {
  id: string;
  title: string;
  category: IdeaCategoryKey;
  hook: string;
  script: string;
  caption: string;
  hashtags: string[];
  saved: boolean;
}

export interface StoryItem {
  id: string;
  title: string;
  type: StoryTypeKey;
  content: string;
  status: StoryStatusKey;
  bgTheme: string;
}

export interface SubscriptionInfo {
  planName: string;
  price: string;
  status: SubscriptionStatusKey;
  expiryDate: string;
  features: string[];
}

export interface AnalyticsStats {
  followerGrowth: string;
  engagementRate: string;
  reachCount: string;
  savedIdeasCount: number;
}
