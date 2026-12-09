import { VideoItem, IdeaItem, StoryItem, SubscriptionInfo, AnalyticsStats } from '../types';

export const initialVideos: VideoItem[] = [
  {
    id: 'vid-1',
    title: 'ولاگ کافه شمال و بررسی دکوراسیون دنج',
    thumbnail: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg',
    duration: '0:45',
    status: 'منتشر شده',
    platform: 'اینستاگرام',
    views: 14200,
    likes: 1850,
    date: 'دیروز، ساعت ۱۸:۳۰',
  },
  {
    id: 'vid-2',
    title: 'ادیت سریع با هوش مصنوعی برای استوری',
    thumbnail: '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg',
    duration: '0:30',
    status: 'آماده',
    platform: 'تیک‌تاک',
    date: 'امروز، ساعت ۲۰:۰۰',
  },
  {
    id: 'vid-3',
    title: 'روتین صبحگاهی دانشجویی در دانشگاه',
    thumbnail: '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg',
    duration: '0:58',
    status: 'در حال ادیت',
    platform: 'هر دو',
    date: 'فردا',
  }
];

export const initialIdeas: IdeaItem[] = [
  {
    id: 'idea-1',
    title: 'چطور بدون دوربین حرفه‌ای ویدیو میلیونی بسازیم؟',
    category: 'آموزشی',
    hook: 'فکر کردی حتماً باید دوربین ۵۰ میلیونی داشته باشی تا ویدیوت وایرال بشه؟ اشتباه کردی!',
    script: '۱. از نور پنجره غافل نشو.\n۲. میکروفون یقه‌ای ارزان معجزه میکنه.\n۳. ادیت با محتواچی رو امتحان کن.',
    caption: 'ترفندهایی که هیچکس بهت نمی‌گه! 👇 ذخیره کن یادت نره.',
    hashtags: ['#ادیت_ویدیو', '#ولاگ_دانشجویی', '#رشد_اینستاگرام', '#محتواچی'],
    saved: true,
  },
  {
    id: 'idea-2',
    title: 'پشت صحنه یک روز شلوغ دانشگاه و کافه',
    category: 'بلاگری',
    hook: 'وقتی هم پروژه دانشگاه داری هم باید پیجت رو آپدیت کنی!',
    script: 'نشون دادن لپ‌تاپ باز در کتابخانه، بعد رفتن به کافه برای استراحت و کار روی ریلز جدید.',
    caption: 'روزهای دانشجویی چطور می‌گذره؟ شما هم شاغلید یا فقط درس؟',
    hashtags: ['#دانشجو', '#زندگی_دانشجویی', '#بلاگر_ایرانی'],
    saved: true,
  },
  {
    id: 'idea-3',
    title: '۳ اپلیکیشن واجب برای هر ادمین اینستاگرام',
    category: 'ادمین',
    hook: 'این ۳ تا اپ رو روی گوشیت نداشته باشی کلی وقت هدر میدی!',
    script: 'معرفی ابزارهای ادیت سریع متن، حذف پس‌زمینه و تقویم محتوایی هوشمند.',
    caption: 'کدوم یکی رو همین الان نصب می‌کنی؟',
    hashtags: ['#ادمین_اینستاگرام', '#ترفند_گوشی', '#مارکتینگ'],
    saved: false,
  }
];

export const initialStories: StoryItem[] = [
  {
    id: 'story-1',
    title: 'کدام ویدیو برای ریلز جذاب‌تره؟',
    type: 'نظرسنجی',
    content: 'کافه گردی شمال ☕️ vs ولاگ درس خوندن 📚',
    status: 'منتشر شده',
    bgTheme: 'from-sky-500 to-indigo-600',
  },
  {
    id: 'story-2',
    title: 'پرسش و پاسخ درباره چالش‌های ادیت',
    type: 'پرسش و پاسخ',
    content: 'بپرس کدوم ترفند محتواچی کار رو برات راحت‌تر میکنه؟',
    status: 'طراحی شده',
    bgTheme: 'from-slate-700 to-sky-600',
  },
  {
    id: 'story-3',
    title: 'پشت صحنه آماده‌سازی کافه',
    type: 'پشت صحنه',
    content: 'لحظه ریختن لاته آرت و آماده کردن میز کار',
    status: 'طراحی شده',
    bgTheme: 'from-sky-600 to-slate-800',
  }
];

export const initialSubscription: SubscriptionInfo = {
  planName: 'اشتراک طلایی (۱ ماه تست رایگان)',
  price: '۷۹۰,۰۰۰ تومان / ماهانه',
  status: 'فعال',
  expiryDate: '۱۴۰۴/۰۲/۱۵',
  features: [
    'دسترسی نامحدود به هوش مصنوعی اسکریپت‌ساز',
    'ادیتور خودکار ویدیو بدون واترمارک با زیرنویس هوشمند',
    'استوری‌ساز دسته‌ای با قالب‌های آماده',
    'تقویم و زمان‌بندی هوشمند ساعت طلایی',
    'پشتیبانی اختصاصی VIP'
  ]
};

export const initialStats: AnalyticsStats = {
  followerGrowth: '+۳۴٪ این ماه',
  engagementRate: '۸.۴٪ (عالی)',
  reachCount: '۶۸,۴۰۰ بازدید',
  savedIdeasCount: 12,
};
