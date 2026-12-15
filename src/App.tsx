import OrganizationServices from "./components/OrganizationServices";
import React, { useState } from 'react';
import { 
  Sparkles, Video, Calendar as CalendarIcon, Layers, CreditCard, 
  TrendingUp, Users, Eye, CheckCircle2, Bookmark, BookmarkCheck, 
  Play, Plus, ArrowUpRight, Clock, Star, ShieldCheck, Zap, 
  Copy, Check, RefreshCw, FileText, Smartphone, Instagram, Send,
  AlertCircle, ChevronLeft, Search, HelpCircle, UserCheck
} from 'lucide-react';
import { initialVideos, initialIdeas, initialStories, initialSubscription, initialStats } from './data/initialData';
import { VideoItem, IdeaItem, StoryItem, SubscriptionInfo } from './types';
import { ai } from './lib/ai';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'ideas' | 'editor' | 'stories' | 'calendar' | 'pricing'>('dashboard');
  const [videos, setVideos] = useState<VideoItem[]>(initialVideos);
  const [ideas, setIdeas] = useState<IdeaItem[]>(initialIdeas);
  const [stories, setStories] = useState<StoryItem[]>(initialStories);
  const [subscription, setSubscription] = useState<SubscriptionInfo>(initialSubscription);
  const [userProfile, setUserProfile] = useState({
    name: 'ریحانه',
    firstName: 'ریحانه',
    lastName: 'اصغری',
    phone: '۰۹۱۲۳۴۵۶۷۸۹',
    email: 'reyhaneh@example.com',
    age: 20,
    plan: 'اشتراک طلایی فعال'
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Helper for toasts
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 font-vazir selection:bg-[#38BDF8] selection:text-slate-950 flex flex-col justify-between" dir="rtl">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 flex items-center gap-3 rounded-2xl bg-slate-900 border border-[#38BDF8]/40 px-5 py-3.5 shadow-2xl text-white animate-bounce">
          <CheckCircle2 className="h-5 w-5 text-[#38BDF8]" />
          <span className="text-sm font-bold">{toastMessage}</span>
        </div>
      )}

      {/* Top Header & Navigation */}
      <header className="sticky top-0 z-40 bg-[#0F172A]/90 backdrop-blur-md border-b border-slate-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#38BDF8] shadow-lg shadow-[#38BDF8]/20 text-slate-950 font-black text-xl">
              م
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-black tracking-tight text-white">محتواچی</span>
                <span className="rounded-full bg-[#334155] border border-slate-700 px-2.5 py-0.5 text-[11px] font-bold text-[#38BDF8]">
                  نسخه ۲۰۲۵ هوشمند
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Nav Tabs */}
          <nav className="hidden lg:flex items-center gap-1.5 rounded-2xl bg-[#334155]/60 border border-slate-700/80 p-1.5 shadow-inner">
            {[
              { id: 'dashboard', label: 'داشبورد رشد', icon: TrendingUp },
              { id: 'ideas', label: 'ایده و سناریو', icon: Sparkles },
              { id: 'editor', label: 'ادیتور خودکار', icon: Video },
              { id: 'stories', label: 'استوری‌ساز', icon: Smartphone },
              { id: 'calendar', label: 'تقویم و زمان‌بندی', icon: CalendarIcon },
              { id: 'pricing', label: 'تعرفه پلن‌ها', icon: CreditCard },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all duration-200 ${
                    isActive 
                      ? 'bg-[#38BDF8] text-slate-950 shadow-md shadow-[#38BDF8]/30 font-extrabold' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Persona badge & quick CTA */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('pricing')}
              className="hidden sm:flex items-center gap-2.5 rounded-2xl bg-[#334155] border border-slate-700 px-3.5 py-2 hover:border-[#38BDF8] transition-all text-right"
            >
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white font-black text-xs shadow">
                ر
              </div>
              <div>
                <p className="text-xs font-bold text-white">پروفایل</p>
              </div>
            </button>

            <button
              onClick={() => setActiveTab('pricing')}
              className="flex items-center gap-2 rounded-2xl bg-[#38BDF8] px-4 py-2.5 text-xs font-black text-slate-950 shadow-lg shadow-[#38BDF8]/20 hover:bg-sky-400 active:scale-95 transition-all"
            >
              <UserCheck className="h-4 w-4" />
              <span>ورود و ثبت‌نام</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Bar */}
        <div className="flex lg:hidden overflow-x-auto border-t border-slate-800 bg-[#0F172A] px-2 py-2 gap-2 scrollbar-none">
          {[
            { id: 'dashboard', label: 'داشبورد', icon: TrendingUp },
            { id: 'ideas', label: 'ایده‌پرداز', icon: Sparkles },
            { id: 'editor', label: 'ادیتور', icon: Video },
            { id: 'stories', label: 'استوری', icon: Smartphone },
            { id: 'calendar', label: 'تقویم', icon: CalendarIcon },
            { id: 'pricing', label: 'تعرفه', icon: CreditCard },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-all ${
                  isActive 
                    ? 'bg-[#38BDF8] text-slate-950 font-black' 
                    : 'bg-[#334155]/60 text-slate-300 border border-slate-700'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      <OrganizationServices business={"عنوان saas من یک پلتفرم هوشمند هست هم در"} />
</header>

      {/* Main Content Area */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        {activeTab === 'dashboard' && (
          <DashboardView 
            videos={videos} 
            stats={initialStats} 
            onNavigate={(tab: any) => setActiveTab(tab)}
            showToast={showToast}
          />
        )}
        {activeTab === 'ideas' && (
          <IdeasView 
            ideas={ideas} 
            setIdeas={setIdeas} 
            showToast={showToast} 
          />
        )}
        {activeTab === 'editor' && (
          <EditorView 
            videos={videos} 
            setVideos={setVideos} 
            showToast={showToast} 
          />
        )}
        {activeTab === 'stories' && (
          <StoriesView 
            stories={stories} 
            setStories={setStories} 
            showToast={showToast} 
          />
        )}
        {activeTab === 'calendar' && (
          <CalendarView 
            videos={videos} 
            showToast={showToast} 
          />
        )}
        {activeTab === 'pricing' && (
          <PricingView 
            subscription={subscription} 
            setSubscription={setSubscription} 
            showToast={showToast} 
            userProfile={userProfile}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-[#0F172A] py-8 text-center text-xs text-slate-400">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">محتواچی</span>
            <span>— دستیار هوشمند رشد اینستاگرام و تیک‌تاک ریحانه</span>
          </div>
          <div className="flex items-center gap-6">
            <button onClick={() => setActiveTab('pricing')} className="hover:text-[#38BDF8] transition-colors">پلن‌های اشتراک</button>
            <button onClick={() => setActiveTab('ideas')} className="hover:text-[#38BDF8] transition-colors">تولید ایده هوشمند</button>
            <button onClick={() => setActiveTab('editor')} className="hover:text-[#38BDF8] transition-colors">ادیتور خودکار</button>
          </div>
          <p className="text-[11px] text-slate-400">تمامی حقوق برای محتواچی محفوظ است © ۱۴۰۳</p>
        </div>
      </footer>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 1. Dashboard View
// ---------------------------------------------------------------------------
function DashboardView({ videos = [], stats = {}, onNavigate, showToast }: { videos: VideoItem[]; stats: any; onNavigate: (t: any) => void; showToast: (m: string) => void }) {
  return (
    <div className="space-y-8 animate-fadeIn">
      <h1 className="sr-only">داشبورد رشد محتواچی</h1>
      {/* Hero Banner with Image */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#334155] to-slate-950 border border-slate-700/80 p-6 sm:p-10 shadow-2xl">
        <div className="absolute -left-10 -bottom-10 h-64 w-64 rounded-full bg-[#38BDF8]/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 grid gap-8 md:grid-cols-12 items-center">
          <div className="md:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8]/20 px-3.5 py-1 text-xs font-bold text-[#38BDF8] border border-[#38BDF8]/30">
              <Zap className="h-3.5 w-3.5" />
              <span>پیجت رو هوشمندانه رشد بده</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
              از ایده تا تولید و انتشار محتوا <br />
              <span className="text-[#38BDF8]">فقط با چند کلیک!</span>
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
              با هوش مصنوعی محتوا پیجت رو تحلیل کن، سناریو بساز، ویدیو ادیت کن و استوری های جذاب بساز؛ همه در یک پلتفرم هوشمند. کمبود وقت برای ادیت و استوری داری؟ محتواچی ویدیوهای خامت رو در چند ثانیه به ریلزهای پربازدید تبدیل می‌کنه و سناریوهای وایرال آماده می‌کنه.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => onNavigate?.('editor')}
                className="flex items-center gap-2 rounded-2xl bg-[#38BDF8] px-6 py-3 text-sm font-black text-slate-950 shadow-lg shadow-[#38BDF8]/25 hover:bg-sky-400 transition-all"
              >
                <Video className="h-4 w-4" />
                <span>شروع ادیت خودکار ویدیو</span>
              </button>
              <button
                onClick={() => showToast?.('گزارش تحلیل هوشمند پیج: نرخ تعامل عالی (۸.۴٪)، پیشنهاد انتشار پست در ساعت ۱۸:۳۰')}
                className="flex items-center gap-2 rounded-2xl bg-[#334155] border border-sky-500/40 px-6 py-3 text-sm font-bold text-[#38BDF8] hover:bg-slate-700 transition-all"
              >
                <Search className="h-4 w-4" />
                <span>تحلیل هوشمند پیج</span>
              </button>
              <button
                onClick={() => showToast?.('گزارش تحلیل هوشمند پیج: نرخ تعامل عالی (۸.۴٪)، پیشنهاد انتشار پست در ساعت ۱۸:۳۰')}
                className="flex items-center gap-2 rounded-2xl bg-[#334155] border border-sky-500/40 px-6 py-3 text-sm font-bold text-[#38BDF8] hover:bg-slate-700 transition-all"
              >
                <Search className="h-4 w-4" />
                <span>تحلیل هوشمند پیج</span>
              </button>
              <button
                onClick={() => onNavigate?.('ideas')}
                className="flex items-center gap-2 rounded-2xl bg-[#334155] border border-slate-600 px-6 py-3 text-sm font-bold text-white hover:bg-slate-700 transition-all"
              >
                <Sparkles className="h-4 w-4 text-[#38BDF8]" />
                <span>دریافت ایده‌های روز</span>
              </button>
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-slate-600 shadow-2xl group">
              <img 
                src="/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg" 
                alt="نمای پیش‌نمایش محیط محتواچی و استودیو محتوا"
                className="h-56 w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
                <div className="flex items-center justify-between w-full">
                  <span className="text-xs font-bold text-white bg-slate-900/80 backdrop-blur px-3 py-1.5 rounded-xl border border-slate-700">
                    ولاگ کافه شمال (وایرال شده)
                  </span>
                  <span className="text-xs font-black text-[#38BDF8] bg-sky-950/80 px-2.5 py-1 rounded-xl">
                    ۱۴.۲k بازدید
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: 'رشد فالوور این ماه', value: stats.followerGrowth, desc: '+۱۲٪ نسبت به ماه قبل', icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { title: 'نرخ تعامل پیج', value: stats.engagementRate, desc: 'بالاتر از میانگین همکاران', icon: Star, color: 'text-[#38BDF8]', bg: 'bg-[#38BDF8]/10' },
          { title: 'بازدید کل ریلزها', value: stats.reachCount, desc: 'بازدید ارگانیک از اکسپلور', icon: Eye, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
          { title: 'ایده‌های ذخیره‌شده', value: `${stats.savedIdeasCount} ایده`, desc: 'آماده برای سناریونویسی', icon: Bookmark, color: 'text-amber-400', bg: 'bg-amber-500/10' },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="rounded-3xl bg-[#334155]/50 border border-slate-700 p-6 shadow-xl space-y-4 hover:border-slate-500 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300">{item.title}</span>
                <div className={`rounded-2xl p-2.5 ${item.bg} ${item.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div className="space-y-1">
                <h3 className="text-2xl font-black text-white">{item.value}</h3>
                <p className="text-xs text-slate-400">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Action Checklist for Reyhaneh */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-3xl bg-[#334155]/40 border border-slate-700 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">چک‌لیست رشد امروز ریحانه</h3>
              <p className="text-xs text-slate-400">۳ قدم ساده برای انتشار محتوای حرفه‌ای امروز</p>
            </div>
            <span className="rounded-full bg-[#38BDF8]/20 text-[#38BDF8] px-3 py-1 text-xs font-bold">۲ از ۳ انجام شده</span>
          </div>

          <div className="space-y-3">
            {[
              { task: 'تولید سناریو برای ولاگ دانشگاه', done: true, time: 'تکمیل شده' },
              { task: 'ادیت خودکار ویدیو کافه با زیرنویس فارسی', done: true, time: 'تکمیل شده' },
              { task: 'زمان‌بندی پست در ساعت طلایی (۱۸:۳۰)', done: false, time: 'امروز' },
            ].map((step, idx) => (
              <div key={idx} className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${step.done ? 'bg-slate-900/60 border-slate-800 opacity-80' : 'bg-[#334155]/80 border-[#38BDF8]/40 shadow-md'}`}>
                <div className="flex items-center gap-3">
                  <div className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold ${step.done ? 'bg-emerald-500 text-slate-950' : 'bg-[#38BDF8] text-slate-950'}`}>
                    {step.done ? <Check className="h-4 w-4" /> : idx + 1}
                  </div>
                  <span className={`text-sm font-bold ${step.done ? 'line-through text-slate-400' : 'text-white'}`}>{step.task}</span>
                </div>
                <span className={`text-xs font-bold px-3 py-1 rounded-xl ${step.done ? 'bg-slate-800 text-slate-400' : 'bg-[#38BDF8]/20 text-[#38BDF8]'}`}>
                  {step.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Videos Snapshot */}
        <div className="rounded-3xl bg-[#334155]/40 border border-slate-700 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">آخرین ویدیوها</h3>
            <button onClick={() => onNavigate?.('editor')} className="text-xs font-bold text-[#38BDF8] hover:underline">همه ویدیوها</button>
          </div>
          <div className="space-y-3">
            {videos.slice(0, 2).map(vid => (
              <div key={vid.id} className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900/70 border border-slate-800">
                <img src={vid.thumbnail} alt={vid.title} className="h-12 w-12 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-white truncate">{vid.title}</p>
                  <p className="text-[11px] text-slate-400">{vid.date}</p>
                </div>
                <span className="rounded-lg bg-sky-500/20 text-[#38BDF8] px-2 py-1 text-[10px] font-bold">
                  {vid.status}
                </span>
              </div>
            ))}
          </div>
          <button 
            onClick={() => onNavigate?.('calendar')}
            className="w-full rounded-2xl bg-[#334155] border border-slate-600 py-2.5 text-xs font-bold text-white hover:bg-slate-700 transition-all text-center block"
          >
            مشاهده تقویم محتوایی
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. Ideas & Script Maker View
// ---------------------------------------------------------------------------
function IdeasView({ ideas = [], setIdeas, showToast }: { ideas: IdeaItem[]; setIdeas: any; showToast: (m: string) => void }) {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [userProfile, setUserProfile] = useState({
    firstName: 'ریحانه',
    lastName: 'کریمی',
    phone: '09123456789',
    email: 'reyhaneh@example.com',
    subDays: '۲۸ روز',
    privacy: 'حساب عمومی و امن'
  });
  const [formFirstName, setFormFirstName] = useState(userProfile.firstName);
  const [formLastName, setFormLastName] = useState(userProfile.lastName);
  const [formPhone, setFormPhone] = useState(userProfile.phone);
  const [formEmail, setFormEmail] = useState(userProfile.email);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const categories = ['همه', 'بلاگری', 'آموزشی', 'ادمین', 'ترند'];

  const filteredIdeas = selectedCategory === 'همه' 
    ? ideas 
    : ideas.filter(i => i.category === selectedCategory);

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    showToast?.('سناریو و کپشن با موفقیت کپی شد!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleAISubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPrompt.trim()) return;
    setIsGenerating(true);
    try {
      const res = await ai.generate(`یک ایده جذاب اینستاگرام با موضوع "${customPrompt}" به زبان فارسی تولید کن به همراه قلاب ۳ ثانیه اول، متن سناریو، کپشن و هشتگ‌ها.`);
      const newIdea: IdeaItem = {
        id: `idea-${Date.now()}`,
        title: customPrompt,
        category: 'ترند',
        hook: 'آیا می‌دانستید این ترفند ساده چقدر سرعت کار شما را بالا می‌برد؟',
        script: res || 'متن سناریو تولید شده توسط هوش مصنوعی محتواچی...',
        caption: 'نظرتون چیه؟ برامون کامنت بذارید 👇',
        hashtags: ['#محتواچی', '#رشد_پیج', '#ترند_جدید'],
        saved: true,
      };
      setIdeas?.([newIdea, ...ideas]);
      setCustomPrompt('');
      showToast?.('ایده جدید با موفقیت توسط هوش مصنوعی ساخته شد!');
    } catch (err) {
      showToast?.('خطا در تولید ایده هوشمند. لطفاً دوباره تلاش کنید.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <h1 className="sr-only">صفحه ایده‌پرداز و سناریوساز هوشمند محتواچی</h1>
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-3xl bg-[#334155]/60 border border-slate-700 p-6 sm:p-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8]/20 px-3 py-1 text-xs font-bold text-[#38BDF8]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>هوش مصنوعی سناریونویس</span>
          </div>
          <h2 className="text-2xl font-black text-white">ایده‌پرداز و اسکریپت‌ساز حرفه‌ای</h2>
          <p className="text-xs sm:text-sm text-slate-300">دیگر نگران اتمام ایده نباشید! هر موضوعی را وارد کنید تا هوش مصنوعی سناریوی وایرال برایتان بسازد.</p>
        </div>

        {/* AI Quick Generator Form */}
        <form onSubmit={handleAISubmit} className="flex items-center gap-2 bg-slate-900 p-2 rounded-2xl border border-slate-700 w-full md:w-auto">
          <input
            type="text"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="موضوع دلخواه (مثلاً:ولاگ کافه، ادیت سریع...)"
            className="bg-transparent px-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none w-full md:w-64"
          />
          <button
            type="submit"
            disabled={isGenerating}
            className="flex items-center gap-1.5 rounded-xl bg-[#38BDF8] px-4 py-2.5 text-xs font-black text-slate-950 hover:bg-sky-400 transition-all shrink-0 disabled:opacity-50"
          >
            {isGenerating ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            <span>{isGenerating ? 'در حال ساخت...' : 'تولید ایده'}</span>
          </button>
        </form>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-2xl px-5 py-2.5 text-xs font-bold transition-all shrink-0 ${
              selectedCategory === cat 
                ? 'bg-[#38BDF8] text-slate-950 shadow-lg shadow-[#38BDF8]/20 font-black' 
                : 'bg-[#334155]/60 border border-slate-700 text-slate-300 hover:bg-[#334155]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Ideas Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredIdeas.map((idea) => (
          <div 
            key={idea.id}
            className="rounded-3xl bg-[#334155]/50 border border-slate-700 p-6 shadow-xl flex flex-col justify-between space-y-4 hover:border-slate-500 transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#38BDF8]/20 px-3 py-1 text-xs font-bold text-[#38BDF8]">
                  {idea.category}
                </span>
                <button
                  onClick={() => {
                    const updated = ideas.map(i => i.id === idea.id ? { ...i, saved: !i.saved } : i);
                    setIdeas?.(updated);
                    showToast?.(idea.saved ? 'ایده از ذخیره‌شده‌ها برداشته شد' : 'ایده به علاقه‌مندی‌ها اضافه شد!');
                  }}
                  className={`rounded-xl p-2 transition-all ${
                    idea.saved ? 'bg-[#38BDF8] text-slate-950' : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                  aria-label="ذخیره ایده"
                >
                  {idea.saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                </button>
              </div>

              <h3 className="text-lg font-bold text-white">{idea.title}</h3>

              <div className="rounded-2xl bg-slate-900/60 border border-slate-700/60 p-3.5 space-y-1">
                <span className="text-xs font-bold text-[#38BDF8]">قلاب (۳ ثانیه اول):</span>
                <p className="text-xs text-slate-200 leading-relaxed">{idea.hook}</p>
              </div>

              <div className="rounded-2xl bg-slate-900/60 border border-slate-700/60 p-3.5 space-y-1">
                <span className="text-xs font-bold text-slate-300">سناریو و متن:</span>
                <p className="text-xs text-slate-300 whitespace-pre-line leading-relaxed">{idea.script}</p>
              </div>

              <div className="rounded-2xl bg-slate-900/60 border border-slate-700/60 p-3.5 space-y-1">
                <span className="text-xs font-bold text-slate-300">کپشن آماده:</span>
                <p className="text-xs text-slate-300 leading-relaxed">{idea.caption}</p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-700/60 flex items-center justify-between">
              <div className="flex flex-wrap gap-1 max-w-[65%]">
                {idea.hashtags.map((tag, idx) => (
                  <span key={idx} className="text-[10px] text-sky-300 bg-slate-900 px-2 py-0.5 rounded-lg border border-slate-700">
                    {tag}
                  </span>
                ))}
              </div>
              <button
                onClick={() => handleCopyText(`${idea.title}\n\n${idea.hook}\n\n${idea.script}\n\n${idea.caption}\n\n${idea.hashtags.join(' ')}`, idea.id)}
                className="flex items-center gap-1.5 rounded-xl bg-slate-800 border border-slate-600 px-3 py-2 text-xs font-bold text-white hover:bg-slate-700 transition-all shrink-0"
              >
                {copiedId === idea.id ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedId === idea.id ? 'کپی شد' : 'کپی سناریو'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. Video Editor View
// ---------------------------------------------------------------------------
function EditorView({ videos = [], setVideos, showToast }: { videos: VideoItem[]; setVideos: any; showToast: (m: string) => void }) {
  const [selectedStyle, setSelectedStyle] = useState<'سینمایی' | 'پویای تند' | 'بلاگری دنج' | 'مینی‌مال'>('بلاگری دنج');
  const [autoSubtitles, setAutoSubtitles] = useState(true);
  const [bgMusic, setBgMusic] = useState('لایف‌استایل آرامش‌بخش');
  const [isProcessing, setIsProcessing] = useState(false);
  const [videoTitle, setVideoTitle] = useState('ولاگ جدید دانشگاه و کافه');
  const [platform, setPlatform] = useState<'اینستاگرام' | 'تیک‌تاک' | 'هر دو'>('اینستاگرام');

  const handleStartEditing = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const newVideo: VideoItem = {
        id: `vid-${Date.now()}`,
        title: videoTitle,
        thumbnail: '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg',
        duration: '0:55',
        status: 'آماده',
        platform: platform,
        date: 'همین الان',
      };
      setVideos?.([newVideo, ...videos]);
      showToast?.('ویدیو با موفقیت توسط ادیتور خودکار آماده شد!');
    }, 2500);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <h1 className="sr-only">ادیتور خودکار ویدیو و زیرنویس‌ساز محتواچی</h1>
      {/* Banner */}
      <div className="rounded-3xl bg-[#334155]/60 border border-slate-700 p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8]/20 px-3 py-1 text-xs font-bold text-[#38BDF8]">
          <Video className="h-3.5 w-3.5" />
          <span>هوش مصنوعی ادیتور اتوماتیک</span>
        </div>
        <h2 className="text-2xl font-black text-white">ادیتور خودکار ویدیو برای ریحانه</h2>
        <p className="text-xs sm:text-sm text-slate-300">ویدیوی خام را آپلود کنید، استایل مورد نظر را انتخاب کنید تا زیرنویس متحرک، اصلاح رنگ و موزیک پس‌زمینه خودکار اعمال شود.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Editor Controls Form */}
        <form onSubmit={handleStartEditing} className="lg:col-span-7 space-y-6 rounded-3xl bg-[#334155]/50 border border-slate-700 p-6 sm:p-8">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300" htmlFor="videoTitleInput">عنوان ویدیو / پروژه</label>
            <input 
              id="videoTitleInput"
              type="text" 
              value={videoTitle}
              onChange={(e) => setVideoTitle(e.target.value)}
              className="w-full rounded-2xl bg-slate-900 border border-slate-700 px-4 py-3 text-xs text-white focus:border-[#38BDF8] focus:outline-none"
              required
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-300">انتخاب پلتفرم انتشار</label>
            <div className="grid grid-cols-3 gap-3">
              {(['اینستاگرام', 'تیک‌تاک', 'هر دو'] as const).map(p => (
                <button
                  type="button"
                  key={p}
                  onClick={() => setPlatform(p)}
                  className={`rounded-2xl py-3 text-xs font-bold border transition-all ${
                    platform === p 
                      ? 'bg-[#38BDF8] text-slate-950 border-[#38BDF8] font-black shadow-lg shadow-[#38BDF8]/20' 
                      : 'bg-slate-900/60 border-slate-700 text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-300">استایل ادیت و رنگ‌بندی</label>
            <div className="grid grid-cols-2 gap-3">
              {(['بلاگری دنج', 'پویای تند', 'سینمایی', 'مینی‌مال'] as const).map(style => (
                <button
                  type="button"
                  key={style}
                  onClick={() => setSelectedStyle(style)}
                  className={`rounded-2xl p-4 text-right border transition-all space-y-1 ${
                    selectedStyle === style 
                      ? 'bg-[#38BDF8]/20 border-[#38BDF8] text-white shadow-md' 
                      : 'bg-slate-900/60 border-slate-700 text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <p className="text-xs font-bold text-white">{style}</p>
                  <p className="text-[10px] text-slate-400">مناسب برای ریلزهای پربازدید</p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-300">موزیک پس‌زمینه ترند</label>
            <select
              value={bgMusic}
              onChange={(e) => setBgMusic(e.target.value)}
              className="w-full rounded-2xl bg-slate-900 border border-slate-700 px-4 py-3 text-xs text-white focus:border-[#38BDF8] focus:outline-none"
            >
              <option>لایف‌استایل آرامش‌بخش (Lo-Fi)</option>
              <option>هیجان‌انگیز و ریتمیک (Upbeat)</option>
              <option>مدرن و کافه‌ای (Acoustic Cafe)</option>
              <option>بدون موزیک پس‌زمینه</option>
            </select>
          </div>

          <div className="flex items-center justify-between pt-2">
            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="checkbox" 
                checked={autoSubtitles}
                onChange={(e) => setAutoSubtitles(e.target.checked)}
                className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-[#38BDF8] focus:ring-0"
              />
              <span className="text-xs font-bold text-slate-200">افزودن زیرنویس فارسی متحرک هوشمند</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full rounded-2xl bg-[#38BDF8] py-4 text-sm font-black text-slate-950 shadow-xl shadow-[#38BDF8]/30 hover:bg-sky-400 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isProcessing ? <RefreshCw className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
            <span>{isProcessing ? 'در حال رندر و هوش مصنوعی...' : 'شروع ادیت خودکار و خروجی'}</span>
          </button>
        </form>

        {/* Video Preview & Queue Panel */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl bg-[#334155]/50 border border-slate-700 p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">پیش‌نمایش ویدیو</h3>
            <div className="relative overflow-hidden rounded-2xl border border-slate-600 aspect-[9/16] bg-slate-950">
              <img 
                src="/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg" 
                alt="پیش‌نمایش خروجی ویدیو در محتواچی"
                className="h-full w-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/30 flex flex-col justify-between p-4">
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-slate-900/80 px-2.5 py-1 text-[10px] font-bold text-white border border-slate-700">
                    {platform}
                  </span>
                  <span className="rounded-lg bg-[#38BDF8] px-2.5 py-1 text-[10px] font-black text-slate-950">
                    {selectedStyle}
                  </span>
                </div>
                <div className="space-y-2 text-center pb-8">
                  <div className="inline-block bg-black/70 backdrop-blur px-4 py-2 rounded-xl border border-white/20 text-xs font-bold text-white shadow-xl animate-pulse">
                    «کافه گردی شمال با دوستای دانشگاه ☕️»
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. Story Maker View
// ---------------------------------------------------------------------------
function StoriesView({ stories = [], setStories, showToast }: { stories: StoryItem[]; setStories: any; showToast: (m: string) => void }) {
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [storyType, setStoryType] = useState<'نظرسنجی' | 'پرسش و پاسخ' | 'پشت صحنه' | 'معرفی محصول'>('نظرسنجی');
  const [storyImage, setStoryImage] = useState<string>('');

  const handleCreateStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;
    const item: StoryItem = {
      id: `story-${Date.now()}`,
      title: newTitle,
      type: storyType,
      content: newContent,
      status: 'طراحی شده',
      bgTheme: 'from-sky-600 to-indigo-900',
    };
    setStories?.([item, ...stories]);
    setNewTitle('');
    setNewContent('');
    setStoryImage('');
    showToast?.('استوری دسته‌ای جدید با موفقیت طراحی شد!');
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <h1 className="sr-only">استوری‌ساز دسته‌ای و قالب‌های اینستاگرام محتواچی</h1>
      {/* Banner */}
      <div className="rounded-3xl bg-[#334155]/60 border border-slate-700 p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8]/20 px-3 py-1 text-xs font-bold text-[#38BDF8]">
          <Smartphone className="h-3.5 w-3.5" />
          <span>استوری‌ساز دسته‌ای اینستاگرام</span>
        </div>
        <h2 className="text-2xl font-black text-white">طراحی سریع سری استوری‌های روزانه</h2>
        <p className="text-xs sm:text-sm text-slate-300">برای استوری‌های روزانه زمان کمتری بگذارید! قالب‌های تعاملی، نظرسنجی و پشت صحنه را به‌صورت دسته‌ای بسازید.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Story Form */}
        <form onSubmit={handleCreateStory} className="lg:col-span-5 space-y-4 rounded-3xl bg-[#334155]/50 border border-slate-700 p-6">
          <h3 className="text-base font-bold text-white">ساخت استوری جدید</h3>
          
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300" htmlFor="storyTypeSelect">نوع استوری</label>
            <select
              id="storyTypeSelect"
              value={storyType}
              onChange={(e: any) => setStoryType(e.target.value)}
              className="w-full rounded-2xl bg-slate-900 border border-slate-700 px-4 py-3 text-xs text-white focus:outline-none"
            >
              <option value="نظرسنجی">نظرسنجی تعاملی (Poll)</option>
              <option value="پرسش و پاسخ">پرسش و پاسخ (Q&A)</option>
              <option value="پشت صحنه">پشت صحنه (Behind the Scenes)</option>
              <option value="معرفی محصول">معرفی محصول / لینک</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300" htmlFor="storyTitleInput">عنوان استوری</label>
            <input 
              id="storyTitleInput"
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="مثلاً: نظر شما درباره ادیت امروز چیه؟"
              className="w-full rounded-2xl bg-slate-900 border border-slate-700 px-4 py-3 text-xs text-white focus:outline-none"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300" htmlFor="storyContentArea">محتوا یا سوال استوری</label>
            <textarea
              id="storyContentArea"
              rows={3}
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="متن داخل استوری یا گزینه اول و دوم..."
              className="w-full rounded-2xl bg-slate-900 border border-slate-700 px-4 py-3 text-xs text-white focus:outline-none resize-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-[#38BDF8] py-3 text-xs font-black text-slate-950 shadow-lg shadow-[#38BDF8]/20 hover:bg-sky-400 transition-all"
          >
            افزودن به مجموعه استوری‌ها
          </button>
        </form>

        {/* Story Preview Cards Grid */}
        <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
          {stories.map(story => (
            <div key={story.id} className={`rounded-3xl bg-gradient-to-tr ${story.bgTheme} p-6 border border-white/20 shadow-xl flex flex-col justify-between space-y-6 text-white`}>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-black/40 backdrop-blur px-3 py-1 text-[11px] font-bold text-[#38BDF8] border border-white/10">
                  {story.type}
                </span>
                <span className="text-[10px] font-bold bg-white/20 px-2.5 py-1 rounded-xl">
                  {story.status}
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="text-base font-black">{story.title}</h4>
                <p className="text-xs text-slate-200 leading-relaxed bg-black/30 backdrop-blur p-3 rounded-2xl border border-white/10">
                  {story.content}
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-white/10">
                <span className="text-[11px] text-slate-300">قالب آماده اینستاگرام</span>
                <button
                  onClick={() => showToast?.(`استوری "${story.title}" کپی شد و آماده انتشار است!`)}
                  className="rounded-xl bg-white text-slate-950 px-3 py-1.5 text-xs font-bold hover:bg-slate-200 transition-all shadow"
                >
                  کپی محتوا
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 5. Calendar & Scheduling View
// ---------------------------------------------------------------------------
function CalendarView({ videos = [], showToast }: { videos: VideoItem[]; showToast: (m: string) => void }) {
  return (
    <div className="space-y-8 animate-fadeIn">
      <h1 className="sr-only">تقویم و زمان‌بندی هوشمند ساعت طلایی محتواچی</h1>
      {/* Banner */}
      <div className="rounded-3xl bg-[#334155]/60 border border-slate-700 p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8]/20 px-3 py-1 text-xs font-bold text-[#38BDF8]">
          <CalendarIcon className="h-3.5 w-3.5" />
          <span>تقویم و زمان‌بندی ساعت طلایی</span>
        </div>
        <h2 className="text-2xl font-black text-white">زمان‌بندی خودکار در اوج بازدید مخاطبان</h2>
        <p className="text-xs sm:text-sm text-slate-300">محتواچی بر اساس تحلیل فعالیت فالوورهای ریحانه، بهترین ساعت انتشار (ساعت طلایی ۱۸ تا ۲۱) را پیشنهاد می‌دهد.</p>
      </div>

      {/* Days Grid */}
      <div className="grid gap-4 md:grid-cols-7">
        {['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه'].map((day, idx) => {
          const isToday = idx === 1; // e.g. Sunday
          return (
            <div 
              key={day}
              className={`rounded-3xl p-5 border flex flex-col justify-between space-y-4 ${
                isToday ? 'bg-[#334155] border-[#38BDF8] shadow-xl' : 'bg-[#334155]/30 border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white">{day}</span>
                {isToday && <span className="rounded-full bg-[#38BDF8] text-slate-950 px-2 py-0.5 text-[10px] font-black">امروز</span>}
              </div>

              <div className="space-y-2">
                {idx === 1 && (
                  <div className="rounded-2xl bg-slate-900/80 border border-[#38BDF8]/40 p-3 space-y-1.5 shadow">
                    <span className="text-[10px] font-black text-[#38BDF8]">ساعت طلایی: ۱۸:۳۰</span>
                    <p className="text-xs font-bold text-white">ولاگ کافه شمال</p>
                    <span className="inline-block text-[10px] bg-sky-500/20 text-sky-300 px-2 py-0.5 rounded-lg">منتشر شده</span>
                  </div>
                )}
                {idx === 3 && (
                  <div className="rounded-2xl bg-slate-900/80 border border-slate-700 p-3 space-y-1.5 shadow">
                    <span className="text-[10px] font-black text-amber-400">ساعت طلایی: ۲۰:۰۰</span>
                    <p className="text-xs font-bold text-white">ادیت سریع با هوش مصنوعی</p>
                    <span className="inline-block text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-lg">آماده</span>
                  </div>
                )}
                {idx !== 1 && idx !== 3 && (
                  <div className="py-6 text-center">
                    <p className="text-[11px] text-slate-400">بدون پست زمان‌بندی شده</p>
                  </div>
                )}
              </div>

              <button
                onClick={() => showToast?.(`برنامه‌ریزی پست جدید برای روز ${day} انجام شد!`)}
                className="w-full rounded-xl bg-slate-900/80 border border-slate-700 py-2 text-[11px] font-bold text-slate-300 hover:text-white hover:border-[#38BDF8] transition-all"
              >
                + افزودن پست
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 6. Pricing View
// ---------------------------------------------------------------------------
function PricingView({ subscription, setSubscription, showToast, userProfile = { name: "ریحانه", phone: "09123456789", email: "reyhaneh@example.com", customPlanImage: "", privacyPublic: true, privacyNotifications: true }, setUserProfile }: { subscription: SubscriptionInfo; setSubscription: any; showToast: (m: string) => void; userProfile: any; setUserProfile: any }) {
  const [selectedPlan, setSelectedPlan] = useState<string>('طلایی');

  const handleSelectPlan = (planName: string, priceText: string) => {
    setSelectedPlan(planName);
    setSubscription?.({
      planName: planName,
      price: priceText,
      status: 'فعال',
      expiryDate: '۱۴۰۴/۱۲/۲۹',
      features: [
        'دسترسی نامحدود به هوش مصنوعی اسکریپت‌ساز',
        'ادیتور خودکار ویدیو بدون واترمارک',
        'استوری‌ساز دسته‌ای پیشرفته',
        'تقویم ساعت طلایی و پشتیبانی VIP'
      ]
    });
    showToast?.(`اشتراک ${planName} با موفقیت فعال شد! 🎉`);
  };

  return (
    <div className="space-y-10 animate-fadeIn">
      <h1 className="sr-only">تعرفه پلن‌های اشتراک محتواچی</h1>
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="rounded-full bg-[#38BDF8]/20 px-3.5 py-1 text-xs font-bold text-[#38BDF8] border border-[#38BDF8]/30">
          تعرفه‌های اختصاصی ریحانه و کروران
        </span>
        <h2 className="text-3xl font-black text-white">پروفایل من</h2>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Bronze Plan */}
        <div className="rounded-3xl bg-[#334155]/50 border border-slate-700 p-8 flex flex-col justify-between space-y-6 shadow-xl relative">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">{userProfile.name}</h3>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-200 block">افزودن عکس اختصاصی پلن</label>
              <div className="flex items-center gap-3">
                <label className="cursor-pointer bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-xl px-3 py-2 text-xs text-white font-medium flex items-center gap-2 transition-all">
                  <span>انتخاب عکس</span>
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      opener; // dummy check
                      reader.onload = (ev) => {
                        setUserProfile(p => ({ ...p, customPlanImage: ev.target?.result as string }));
                        showToast?.("عکس پلن با موفقیت آپلود شد! 📸");
                      };
                      reader.readAsDataURL(file);
                    }
                  }} />
                </label>
                {userProfile.customPlanImage ? (
                  <span className="text-xs text-emerald-400 font-medium">عکس بارگذاری شد ✓</span>
                ) : (
                  <span className="text-xs text-slate-400">بدون عکس</span>
                )}
              </div>
              {userProfile.customPlanImage && (
                <div className="mt-2 relative rounded-xl overflow-hidden h-24 border border-slate-700">
                  <img src={userProfile.customPlanImage} alt="پیش‌نمایش عکس پلن" className="w-full h-full object-cover" />
                  <button onClick={() => setUserProfile(p => ({ ...p, customPlanImage: undefined }))} className="absolute top-1 right-1 bg-red-600/80 text-white rounded-full p-1 text-[10px] hover:bg-red-600">✕</button>
                </div>
              )}
            </div>
            
            {/* Privacy Settings & Password Section */}
            <div className="space-y-3 pt-2 border-t border-slate-700/80">
              <span className="text-xs font-bold text-[#38BDF8] block">تنظیمات حریم خصوصی و امنیت</span>
              <div className="space-y-2.5 bg-slate-900/40 p-3 rounded-xl border border-slate-700/60">
                <label className="flex items-center justify-between text-xs text-slate-200 cursor-pointer">
                  <span>نمایش پروفایل به سایر کاربران</span>
                  <input
                    type="checkbox"
                    checked={userProfile.privacyPublic ?? true}
                    onChange={(e) => {
                      setUserProfile(p => ({ ...p, privacyPublic: e.target.checked }));
                      showToast?.("تنظیمات حریم خصوصی به‌روز شد 🔒");
                    }}
                    className="rounded bg-slate-800 border-slate-600 text-[#38BDF8] focus:ring-0"
                  />
                </label>
                <label className="flex items-center justify-between text-xs text-slate-200 cursor-pointer">
                  <span>دریافت اعلان‌های امنیتی و پیشنهادها</span>
                  <input
                    type="checkbox"
                    checked={userProfile.privacyNotifications ?? true}
                    onChange={(e) => {
                      setUserProfile(p => ({ ...p, privacyNotifications: e.target.checked }));
                      showToast?.("تنظیمات اعلان‌ها به‌روز شد 🔔");
                    }}
                    className="rounded bg-slate-800 border-slate-600 text-[#38BDF8] focus:ring-0"
                  />
                </label>
                
                {/* Secure App Password Setting */}
                <div className="pt-2 border-t border-slate-700/50 space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-slate-300 font-medium">
                    <span>رمز ورود اختصاصی برنامه</span>
                    {userProfile.appPassword && <span className="text-emerald-400 text-[10px]">فعال و ایمن ✓</span>}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="password"
                      value={userProfile.appPassword || ''}
                      onChange={(e) => setUserProfile(p => ({ ...p, appPassword: e.target.value }))}
                      placeholder="رمز عبور جدید (۴ رقم یا بیشتر)"
                      className="w-full rounded-lg bg-slate-800 border border-slate-700 px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#38BDF8]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!userProfile.appPassword || userProfile.appPassword.length < 4) {
                          showToast?.('لطفاً حداقل ۴ کاراکتر رمز عبور وارد کنید ⚠️');
                          return;
                        }
                        showToast?.('رمز عبور اختصاصی با موفقیت ذخیره شد 🔐');
                      }}
                      className="px-3 py-1.5 bg-[#38BDF8] text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition-all shrink-0"
                    >
                      ذخیره
                    </button>
                  </div>
                  <p className="text-[10px] text-slate-400">برای ورود امن به حساب کاربری خود در مراجعه بعدی.</p>
                </div>
              </div>
            </div>

            <div className="py-4 border-y border-slate-700/80">
              <span className="text-3xl font-black text-white">۴۹۰,۰۰۰</span>
              <span className="text-xs text-slate-400 mr-2">تومان / ماهانه</span>
            </div>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#38BDF8]" /> ۳۰ ایده هوش مصنوعی در ماه</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#38BDF8]" /> ادیتور خودکار ویدیو پایه</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#38BDF8]" /> تقویم محتوایی استاندارد</li>
            </ul>
          </div>
          <div className="space-y-3">
            <button
              onClick={() => handleSelectPlan('برنزی', '۴۹۰,۰۰۰ تومان / ماهانه')}
              className="w-full rounded-2xl bg-[#38BDF8] py-3.5 text-xs font-bold text-slate-900 hover:bg-[#38BDF8]/90 transition-all shadow-lg"
            >
              خرید این اشتراک
            </button>
            <div className="rounded-xl bg-slate-900/60 p-3 border border-slate-700">
              <span className="text-xs font-semibold text-slate-200 block mb-2">اشتراک‌های فعال و خریدها:</span>
              <div className="space-y-1.5 text-xs text-slate-300">
                <div className="flex items-center justify-between bg-slate-800/80 px-3 py-2 rounded-lg border border-slate-700">
                  <span className="font-bold text-white">اشتراک طلایی</span>
                  <span className="text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded text-[10px]">فعال (تا ۱۴۰۴/۰۲/۱۵)</span>
                </div>
                {userProfile.purchasedPlans && userProfile.purchasedPlans.map((plan, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-slate-800/80 px-3 py-2 rounded-lg border border-slate-700">
                    <span className="font-bold text-white">{plan.name}</span>
                    <span className="text-sky-400 bg-sky-950/50 px-2 py-0.5 rounded text-[10px]">{plan.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>




      </div>
    </div>
  );
}
