import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Video, FileText, Layout, TrendingUp, Crown, Settings, 
  Search, Plus, CheckCircle2, Clock, Play, Instagram, Share2, 
  Bookmark, BookmarkCheck, Heart, Eye, ArrowUpRight, ChevronLeft,
  Menu, X, AlertCircle, RefreshCw, Layers, Check, HelpCircle
} from 'lucide-react';
import { 
  VIDEO_STATUS_LABELS, VIDEO_PLATFORM_LABELS, IDEA_CATEGORY_LABELS, 
  STORY_TYPE_LABELS, STORY_STATUS_LABELS, SUBSCRIPTION_STATUS_LABELS,
  VideoItem, IdeaItem, StoryItem, SubscriptionInfo, AnalyticsStats
} from './types';
import { initialVideos, initialIdeas, initialStories, initialSubscription, initialStats } from './data/initialData';
import { ai } from './lib/ai';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'dashboard' | 'videos' | 'ideas' | 'stories' | 'pricing'>('dashboard');
  const [videos, setVideos] = useState<VideoItem[]>(initialVideos);
  const [ideas, setIdeas] = useState<IdeaItem[]>(initialIdeas);
  const [stories, setStories] = useState<StoryItem[]>(initialStories);
  const [subscription] = useState<SubscriptionInfo>(initialSubscription);
  const [stats] = useState<AnalyticsStats>(initialStats);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // URL Hash Navigation sync
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      if (['dashboard', 'videos', 'ideas', 'stories', 'pricing'].includes(hash)) {
        setCurrentTab(hash as any);
      }
    };

    if (!window.location.hash) {
      window.location.hash = '#/dashboard';
    } else {
      handleHashChange();
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (tab: string) => {
    window.location.hash = `#/${tab}`;
    setCurrentTab(tab as any);
    setMobileMenuOpen(false);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="min-h-dvh bg-[#0F172A] text-slate-100 flex flex-col font-sans select-none" dir="rtl">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 start-1/2 -translate-x-1/2 z-50 bg-[#334155] border border-sky-400/30 text-slate-100 px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-fade-in" role="status" aria-live="polite">
          <CheckCircle2 className="w-5 h-5 text-[#38BDF8]" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Top Header / App Shell */}
      <header className="sticky top-0 z-40 bg-[#0F172A]/90 backdrop-blur-md border-b border-slate-800 px-4 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="باز کردن منو"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigateTo?.('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#38BDF8] to-indigo-600 flex items-center justify-center shadow-lg shadow-sky-500/20">
              <Sparkles className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <h1 className="text-base font-black tracking-tight text-white flex items-center gap-1.5">
                محتواچی
                <span className="text-xs px-2 py-0.5 rounded-full bg-sky-500/10 text-[#38BDF8] border border-sky-500/20 font-normal">هوش مصنوعی</span>
              </h1>
              <p className="text-xs text-slate-400">جعبه ابزار خلق محتوای شبکه‌های اجتماعی</p>
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#334155]/50 p-1.5 rounded-2xl border border-slate-700/50">
          {[
            { id: 'dashboard', label: 'داشبورد', icon: TrendingUp },
            { id: 'videos', label: 'ادیت ویدیو', icon: Video },
            { id: 'ideas', label: 'ایده و اسکریپت', icon: FileText },
            { id: 'stories', label: 'استوری‌ساز', icon: Layout },
            { id: 'pricing', label: 'اشتراک VIP', icon: Crown },
          ].map(item => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigateTo?.(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  isActive 
                    ? 'bg-[#38BDF8] text-slate-950 font-bold shadow-md shadow-sky-500/20' 
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigateTo?.('pricing')}
            className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-500/30 text-amber-300 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-amber-500/30 transition-all"
          >
            <Crown className="w-4 h-4 text-amber-400" />
            <span>اشتراک طلایی</span>
          </button>

          <div className="w-9 h-9 rounded-full bg-[#334155] border border-slate-700 flex items-center justify-center text-sm font-bold text-white shadow-inner">
            م‌چ
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-80 bg-[#0F172A] border-e border-slate-800 h-full p-6 flex flex-col justify-between shadow-2xl ms-auto z-10 animate-slide-start">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#38BDF8] flex items-center justify-center text-slate-950 font-black">
                    م
                  </div>
                  <span className="font-bold text-lg text-white">محتواچی</span>
                </div>
                <button 
                  onClick={() => setMobileMenuOpen(false)} 
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                  aria-label="بستن منو"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                {[
                  { id: 'dashboard', label: 'داشبورد اصلی', icon: TrendingUp },
                  { id: 'videos', label: 'ادیتور هوشمند ویدیو', icon: Video },
                  { id: 'ideas', label: 'ایده‌پرداز و اسکریپت‌ساز', icon: FileText },
                  { id: 'stories', label: 'استوری‌ساز دسته‌ای', icon: Layout },
                  { id: 'pricing', label: 'خرید اشتراک VIP', icon: Crown },
                ].map(item => {
                  const Icon = item.icon;
                  const isActive = currentTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => navigateTo?.(item.id)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        isActive 
                          ? 'bg-[#38BDF8] text-slate-950 font-bold' 
                          : 'text-slate-300 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#334155]/40 border border-slate-700/60 p-4 rounded-2xl text-center">
              <p className="text-xs text-slate-300 mb-2">نسخه حرفه‌ای محتواچی فعال است</p>
              <button 
                onClick={() => navigateTo?.('pricing')}
                className="w-full py-2 bg-[#38BDF8] text-slate-950 rounded-xl text-xs font-bold shadow-md hover:bg-sky-400 transition-colors"
              >
                ارتقای حساب
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-8">
        {currentTab === 'dashboard' && <DashboardTab navigateTo={navigateTo} stats={stats} videos={videos} ideas={ideas} />}
        {currentTab === 'videos' && <VideosTab videos={videos} setVideos={setVideos} showToast={showToast} />}
        {currentTab === 'ideas' && <IdeasTab ideas={ideas} setIdeas={setIdeas} showToast={showToast} />}
        {currentTab === 'stories' && <StoriesTab stories={stories} setStories={setStories} showToast={showToast} />}
        {currentTab === 'pricing' && <PricingTab subscription={subscription} showToast={showToast} />}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-[#0F172A] py-6 px-4 text-center text-xs text-slate-400">
        <p>© ۱۴۰۴ محتواچی. تمامی حقوق محفوظ است. سامانه هوش مصنوعی تولید محتوای شبکه‌های اجتماعی.</p>
      </footer>
    </div>
  );
}

function DashboardTab({ navigateTo, stats = {}, videos = [], ideas = [] }: { navigateTo: (tab: string) => any, stats: AnalyticsStats, videos: VideoItem[], ideas: IdeaItem[] }) {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden border border-slate-700 bg-gradient-to-r from-[#334155] to-slate-900 p-6 lg:p-10 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="absolute inset-0 opacity-15 bg-cover bg-center pointer-events-none" style={{ backgroundImage: `url('/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg')` }} />
        
        <div className="relative z-10 max-w-xl space-y-4 text-start">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-[#38BDF8] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>قدرت گرفته از هوش مصنوعی پیشرفته</span>
          </div>
          <h2 className="text-2xl lg:text-4xl font-black text-white leading-tight">
            محتوای وایرال خود را در چند ثانیه بسازید
          </h2>
          <p className="text-slate-300 text-sm lg:text-base leading-relaxed">
            با محتواچی، ایده‌های جذاب پیدا کنید، اسکریپت هوشمند بنویسید و ویدیوهای خود را بدون واترمارک برای اینستاگرام و تیک‌تاک ادیت کنید.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button 
              onClick={() => navigateTo?.('ideas')}
              className="bg-[#38BDF8] hover:bg-sky-400 text-slate-950 font-bold px-6 py-3 rounded-xl shadow-lg shadow-sky-500/20 transition-all flex items-center gap-2 text-sm"
            >
              <Plus className="w-4 h-4" />
              <span>ساخت ایده و اسکریپت جدید</span>
            </button>
            <button 
              onClick={() => navigateTo?.('videos')}
              className="bg-slate-800/80 hover:bg-slate-700 text-white font-medium px-6 py-3 rounded-xl border border-slate-700 transition-all flex items-center gap-2 text-sm"
            >
              <Video className="w-4 h-4 text-[#38BDF8]" />
              <span>ادیتور ویدیو</span>
            </button>
          </div>
        </div>

        <div className="relative z-10 w-full lg:w-80 bg-[#0F172A]/90 backdrop-blur-md p-5 rounded-2xl border border-slate-700/80 shadow-2xl space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-300">وضعیت رشد کانال</span>
            <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">{stats.followerGrowth}</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-300">
              <span>نرخ تعامل کل</span>
              <span className="font-bold text-white">{stats.engagementRate}</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-[#38BDF8] h-full rounded-full" style={{ width: '84%' }} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-800">
            <div className="bg-slate-900/60 p-3 rounded-xl text-center">
              <p className="text-xs text-slate-400">بازدید ماهانه</p>
              <p className="text-sm font-black text-white mt-1">{stats.reachCount}</p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl text-center">
              <p className="text-xs text-slate-400">ایده‌های ذخیره</p>
              <p className="text-sm font-black text-white mt-1">{stats.savedIdeasCount} مورد</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'ویدیوهای منتشر شده', val: videos.filter(v => v.status === 'published').length + ' ویدیوی موفق', icon: Video, color: 'text-sky-400', bg: 'bg-sky-500/10' },
          { title: 'ایده‌های ذخیره‌شده', val: ideas.filter(i => i.saved).length + ' ایده آماده', icon: BookmarkCheck, color: 'text-amber-400', bg: 'bg-amber-500/10' },
          { title: 'نرخ تعامل مخاطبان', val: stats.engagementRate, icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { title: 'اشتراک فعال کاربر', val: 'طلایی (VIP)', icon: Crown, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="bg-[#334155]/30 border border-slate-700/60 p-5 rounded-2xl flex items-center gap-4 hover:border-sky-500/40 transition-all">
              <div className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center ${item.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-400">{item.title}</p>
                <p className="text-base font-black text-white mt-0.5">{item.val}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Videos & Ideas Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Videos */}
        <div className="bg-[#334155]/20 border border-slate-700/50 rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Video className="w-5 h-5 text-[#38BDF8]" />
              <span>آخرین ویدیوها</span>
            </h3>
            <button onClick={() => navigateTo?.('videos')} className="text-xs font-bold text-[#38BDF8] hover:underline flex items-center gap-1">
              <span>همه ویدیوها</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {videos.slice(0, 3).map(video => (
              <div key={video.id} className="flex items-center justify-between p-3 rounded-2xl bg-[#0F172A]/60 border border-slate-800 hover:border-slate-700 transition-all">
                <div className="flex items-center gap-3">
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-slate-800 flex-shrink-0">
                    <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                    <div className="absolute bottom-1 end-1 bg-slate-950/80 px-1.5 py-0.5 rounded text-[10px] text-white">
                      {video.duration}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white line-clamp-1">{video.title}</h4>
                    <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        {VIDEO_PLATFORM_LABELS[video.platform]}
                      </span>
                      <span>•</span>
                      <span>{video.date}</span>
                    </div>
                  </div>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                  video.status === 'published' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                  video.status === 'ready' ? 'bg-sky-500/10 text-[#38BDF8] border border-sky-500/20' :
                  'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                }`}>
                  {VIDEO_STATUS_LABELS[video.status]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Saved Ideas */}
        <div className="bg-[#334155]/20 border border-slate-700/50 rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-400" />
              <span>ایده‌های برتر اسکریپت</span>
            </h3>
            <button onClick={() => navigateTo?.('ideas')} className="text-xs font-bold text-[#38BDF8] hover:underline flex items-center gap-1">
              <span>مدیریت ایده‌ها</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {ideas.slice(0, 3).map(idea => (
              <div key={idea.id} className="p-4 rounded-2xl bg-[#0F172A]/60 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-300 font-bold border border-amber-500/20">
                    {IDEA_CATEGORY_LABELS[idea.category]}
                  </span>
                  <span className="text-xs text-slate-400">{idea.hashtags[0]}</span>
                </div>
                <h4 className="text-sm font-bold text-white">{idea.title}</h4>
                <p className="text-xs text-slate-300 line-clamp-1">{idea.hook}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function VideosTab({ videos = [], setVideos, showToast }: { videos: VideoItem[], setVideos: React.Dispatch<React.SetStateAction<VideoItem[]>>, showToast: (msg: string) => void }) {
  const [newTitle, setNewTitle] = useState('');
  const [newPlatform, setNewPlatform] = useState<'instagram' | 'tiktok' | 'both'>('instagram');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const created: VideoItem = {
      id: `vid-${Date.now()}`,
      title: newTitle.trim(),
      thumbnail: '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg',
      duration: '0:40',
      status: 'ready',
      platform: newPlatform,
      date: 'همین الان',
    };

    setVideos?.([created, ...videos]);
    setNewTitle('');
    showToast?.('ویدیوی جدید با موفقیت به صف ادیت اضافه شد.');
  };

  const toggleStatus = (id: string) => {
    setVideos?.(videos.map(v => {
      if (v.id === id) {
        const nextStatus = v.status === 'ready' ? 'published' : v.status === 'published' ? 'draft' : 'ready';
        return { ...v, status: nextStatus };
      }
      return v;
    }));
    showToast?.('وضعیت ویدیو بروزرسانی شد.');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-white">ادیتور هوشمند ویدیو</h2>
          <p className="text-xs text-slate-300 mt-1">مدیریت، زیرنویس‌گذاری خودکار و انتشار ویدیوهای کوتاه</p>
        </div>
      </div>

      {/* Add new video form */}
      <form onSubmit={handleAddVideo} className="bg-[#334155]/30 border border-slate-700/60 p-6 rounded-3xl space-y-4">
        <h3 className="text-sm font-bold text-white">افزودن ویدیوی جدید جهت پردازش هوشمند</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2 space-y-1.5">
            <label htmlFor="video-title-input" className="text-xs font-medium text-slate-300">عنوان ویدیو / موضوع</label>
            <input
              id="video-title-input"
              type="text"
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              placeholder="مثلا: ولاگ کافه گردی و بررسی دکوراسیون..."
              maxLength={100}
              className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="video-platform-select" className="text-xs font-medium text-slate-300">پلتفرم هدف</label>
            <select
              id="video-platform-select"
              value={newPlatform}
              onChange={e => setNewPlatform(e.target.value as any)}
              className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
            >
              <option value="instagram">{VIDEO_PLATFORM_LABELS.instagram}</option>
              <option value="tiktok">{VIDEO_PLATFORM_LABELS.tiktok}</option>
              <option value="both">{VIDEO_PLATFORM_LABELS.both}</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="bg-[#38BDF8] hover:bg-sky-400 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>افزودن به صف ادیت</span>
          </button>
        </div>
      </form>

      {/* Videos List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map(video => (
          <div key={video.id} className="bg-[#334155]/20 border border-slate-700/60 rounded-3xl overflow-hidden flex flex-col justify-between hover:border-sky-500/40 transition-all shadow-lg">
            <div>
              <div className="relative h-48 bg-slate-800">
                <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 start-3 end-3 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-xs text-white font-mono">
                    {video.duration}
                  </span>
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                    video.status === 'published' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                    video.status === 'ready' ? 'bg-sky-500/20 text-[#38BDF8] border border-sky-500/30' :
                    'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                  }`}>
                    {VIDEO_STATUS_LABELS[video.status]}
                  </span>
                </div>
              </div>
              <div className="p-5 space-y-2">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">
                    {VIDEO_PLATFORM_LABELS[video.platform]}
                  </span>
                  <span>•</span>
                  <span>{video.date}</span>
                </div>
                <h4 className="text-base font-bold text-white">{video.title}</h4>
              </div>
            </div>

            <div className="p-5 pt-0 flex items-center justify-between gap-3 border-t border-slate-800/80 mt-4">
              <button
                onClick={() => toggleStatus(video.id)}
                className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition-colors"
              >
                تغییر وضعیت
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function IdeasTab({ ideas = [], setIdeas, showToast }: { ideas: IdeaItem[], setIdeas: React.Dispatch<React.SetStateAction<IdeaItem[]>>, showToast: (msg: string) => void }) {
  const [topic, setTopic] = useState('');
  const [loadingAi, setLoadingAi] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const handleAiGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoadingAi(true);
    setAiError(null);

    try {
      const resText = await ai.generate(`موضوع ایده: ${topic}`);
      const parsed = JSON.parse(resText);

      const newIdea: IdeaItem = {
        id: `idea-${Date.now()}`,
        title: parsed.title || topic,
        category: 'vlog',
        hook: parsed.hook || 'هوک جذابی که مخاطب را میخکوب کند...',
        script: parsed.script || 'متن اسکریپت ویدیو...',
        caption: parsed.caption || 'کپشن جذاب همراه با کال تو اکشن',
        hashtags: parsed.hashtags || ['#محتواچی', '#ولاگ'],
        saved: true,
      };

      setIdeas?.([newIdea, ...ideas]);
      setTopic('');
      showToast?.('ایده و اسکریپت هوشمند با موفقیت تولید شد.');
    } catch (err) {
      setAiError('خطا در ارتباط با هوش مصنوعی. لطفا دوباره تلاش کنید.');
    } finally {
      setLoadingAi(false);
    }
  };

  const toggleSave = (id: string) => {
    setIdeas?.(ideas.map(i => i.id === id ? { ...i, saved: !i.saved } : i));
    showToast?.('وضعیت ذخیره‌سازی ایده تغییر کرد.');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-black text-white">ایده‌پرداز و اسکریپت‌ساز هوشمند</h2>
        <p className="text-xs text-slate-300 mt-1">تولید هووک، متن اسکریپت و کپشن وایرال در کسری از ثانیه</p>
      </div>

      {/* AI Generator Box */}
      <div className="bg-[#334155]/30 border border-slate-700/60 p-6 lg:p-8 rounded-3xl space-y-4 shadow-xl">
        <div className="flex items-center gap-2 text-[#38BDF8]">
          <Sparkles className="w-5 h-5" />
          <h3 className="text-base font-bold text-white">درخواست ایده و اسکریپت از هوش مصنوعی</h3>
        </div>

        <form onSubmit={handleAiGenerate} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="ai-topic-input" className="text-xs font-medium text-slate-300">موضوع یا حوزه فعالیت شما چیست؟</label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                id="ai-topic-input"
                type="text"
                value={topic}
                onChange={e => setTopic(e.target.value)}
                placeholder="مثلا: ولاگ روزمرگی در کافه، آموزش ادیت عکس، روتین درس خواندن..."
                maxLength={150}
                className="flex-1 bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
              />
              <button
                type="submit"
                disabled={loadingAi}
                className="bg-[#38BDF8] hover:bg-sky-400 disabled:opacity-50 text-slate-950 font-bold px-8 py-3 rounded-xl text-sm shadow-lg shadow-sky-500/20 transition-all flex items-center justify-center gap-2 flex-shrink-0"
              >
                {loadingAi ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>در حال تولید...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>تولید با هوش مصنوعی</span>
                  </>
                )}
              </button>
            </div>
            <div className="flex justify-between items-center text-xs text-slate-400 px-1">
              <span>حداکثر ۱۵۰ کاراکتر</span>
              <span>{topic.length}/150</span>
            </div>
          </div>
        </form>

        {aiError && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2" role="alert" aria-live="polite">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{aiError}</span>
          </div>
        )}
      </div>

      {/* Ideas List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ideas.map(idea => (
          <div key={idea.id} className="bg-[#334155]/20 border border-slate-700/60 rounded-3xl p-6 flex flex-col justify-between space-y-4 hover:border-sky-500/40 transition-all shadow-lg">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-300 font-bold border border-amber-500/20">
                  {IDEA_CATEGORY_LABELS[idea.category]}
                </span>
                <button 
                  onClick={() => toggleSave(idea.id)} 
                  className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                  aria-label={idea.saved ? 'حذف از ذخیره‌ها' : 'ذخیره ایده'}
                >
                  {idea.saved ? <BookmarkCheck className="w-5 h-5 text-[#38BDF8]" /> : <Bookmark className="w-5 h-5" />}
                </button>
              </div>

              <h4 className="text-base font-bold text-white">{idea.title}</h4>
              
              <div className="bg-[#0F172A]/70 p-3.5 rounded-2xl border border-slate-800/80 space-y-1">
                <span className="text-[11px] font-bold text-sky-400">هوک (شروع جذاب):</span>
                <p className="text-xs text-slate-200">{idea.hook}</p>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-400">متن اسکریپت:</span>
                <p className="text-xs text-slate-300 whitespace-pre-line bg-slate-900/40 p-3 rounded-xl">{idea.script}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex flex-wrap gap-1.5">
              {idea.hashtags.map((tag, idx) => (
                <span key={idx} className="text-[11px] text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded-md font-mono">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StoriesTab({ stories = [], setStories, showToast }: { stories: StoryItem[], setStories: React.Dispatch<React.SetStateAction<StoryItem[]>>, showToast: (msg: string) => void }) {
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  const handleAddStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const created: StoryItem = {
      id: `story-${Date.now()}`,
      title: newTitle.trim(),
      type: 'poll',
      content: newContent.trim(),
      status: 'designed',
      bgTheme: 'from-sky-500 to-indigo-600',
    };

    setStories?.([created, ...stories]);
    setNewTitle('');
    setNewContent('');
    showToast?.('استوری جدید با موفقیت طراحی شد.');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-black text-white">استوری‌ساز دسته‌ای</h2>
        <p className="text-xs text-slate-300 mt-1">طراحی سریع قالب‌های تعاملی، نظرسنجی و پرسش و پاسخ</p>
      </div>

      <form onSubmit={handleAddStory} className="bg-[#334155]/30 border border-slate-700/60 p-6 rounded-3xl space-y-4">
        <h3 className="text-sm font-bold text-white">افزودن استوری جدید</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="story-title-input" className="text-xs font-medium text-slate-300">عنوان استوری</label>
            <input
              id="story-title-input"
              type="text"
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              placeholder="مثلا: نظرسنجی درباره ویدیوی جدید..."
              maxLength={80}
              className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="story-content-input" className="text-xs font-medium text-slate-300">محتوای متنی / پرسش</label>
            <input
              id="story-content-input"
              type="text"
              value={newContent}
              onChange={e => setNewContent(e.target.value)}
              placeholder="مثلا: کافه گردی ☕️ یا طبیعت 🌲"
              maxLength={120}
              className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
            />
          </div>
        </div>
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="bg-[#38BDF8] hover:bg-sky-400 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>ثبت و تولید استوری</span>
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stories.map(story => (
          <div key={story.id} className={`rounded-3xl p-6 bg-gradient-to-br ${story.bgTheme} text-white shadow-xl flex flex-col justify-between h-72 relative overflow-hidden`}>
            <div className="absolute top-0 end-0 p-6 opacity-10 pointer-events-none">
              <Layout className="w-32 h-32" />
            </div>
            
            <div className="space-y-3 relative z-10">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-slate-950/40 backdrop-blur-md text-xs font-bold text-white border border-white/20">
                  {STORY_TYPE_LABELS[story.type]}
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md text-xs font-bold text-emerald-300 border border-emerald-500/30">
                  {STORY_STATUS_LABELS[story.status]}
                </span>
              </div>
              <h4 className="text-lg font-black">{story.title}</h4>
            </div>

            <div className="relative z-10 bg-slate-950/40 backdrop-blur-md p-4 rounded-2xl border border-white/10">
              <p className="text-sm font-medium">{story.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PricingTab({ subscription = {}, showToast }: { subscription: SubscriptionInfo, showToast: (msg: string) => void }) {
  const [selectedPlan, setSelectedPlan] = useState<'bronze' | 'silver' | 'gold'>('gold');

  const plans = [
    { id: 'bronze', name: 'برنزی', price: '۲۹۰,۰۰۰ تومان', desc: 'مناسب بلاگرهای تازه‌کار' },
    { id: 'silver', name: 'نقره‌ای', price: '۴۹۰,۰۰۰ تومان', desc: 'محبوب‌ترین برای رشد سریع' },
    { id: 'gold', name: 'طلایی (VIP)', price: '۷۹۰,۰۰۰ تومان', desc: 'دسترسی نامحدود + هوش مصنوعی کامل' },
  ];

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold">
          <Crown className="w-3.5 h-3.5" />
          <span>اشتراک‌های ویژه محتواچی</span>
        </div>
        <h2 className="text-3xl font-black text-white">طرفیت کانال خود را چند برابر کنید</h2>
        <p className="text-sm text-slate-300">با ارتقای حساب کاربری، به تمام قابلیت‌های هوش مصنوعی بدون محدودیت دسترسی داشته باشید.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        {plans.map(plan => {
          const isSelected = selectedPlan === plan.id;
          return (
            <div 
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id as any)}
              className={`rounded-3xl p-6 border transition-all cursor-pointer flex flex-col justify-between relative ${
                isSelected 
                  ? 'bg-[#334155]/60 border-[#38BDF8] shadow-2xl shadow-sky-500/10 scale-105' 
                  : 'bg-[#334155]/20 border-slate-700/60 hover:border-slate-600'
              }`}
            >
              {plan.id === 'gold' && (
                <div className="absolute -top-3 start-1/2 -translate-x-1/2 bg-[#38BDF8] text-slate-950 font-bold text-xs px-3 py-1 rounded-full shadow">
                  پیشنهاد ویژه
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                  <p className="text-xs text-slate-300 mt-1">{plan.desc}</p>
                </div>
                <div className="text-2xl font-black text-[#38BDF8]">{plan.price}</div>

                <ul className="space-y-2.5 pt-4 border-t border-slate-700/60 text-xs text-slate-300">
                  {subscription.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  showToast?.(`اشتراک ${plan.name} با موفقیت فعال شد!`);
                }}
                className={`w-full mt-6 py-3 rounded-xl font-bold text-xs transition-all ${
                  isSelected 
                    ? 'bg-[#38BDF8] text-slate-950 shadow-md hover:bg-sky-400' 
                    : 'bg-slate-800 text-white hover:bg-slate-700'
                }`}
              >
                {isSelected ? 'پلن فعلی شما' : 'انتخاب و خرید اشتراک'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
