import React, { useState } from 'react';
import { Sparkles, Layers, Image as ImageIcon, Upload, Download, Copy, Check, Wand2 } from 'lucide-react';
import { StoryItem } from '../types';

interface BatchStoryProps {
  stories: StoryItem[];
  onAddStory: (story: StoryItem) => void;
  showToast: (msg: string) => void;
}

export default function BatchStoryView({ stories = [], onAddStory, showToast }: BatchStoryProps) {
  const [topic, setTopic] = useState('پیشنهاد شگفت‌انگیز آخر هفته');
  const [bgTheme, setBgTheme] = useState('from-indigo-600 to-purple-800');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setUploadedImage(url);
      showToast?.('تصویر با موفقیت بارگذاری شد');
    }
  };

  const handleGenerateBatch = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onAddStory?.({
        id: Date.now().toString(),
        title: topic,
        type: 'product_intro',
        content: `استوری دسته‌ای جدید درباره: ${topic} با طراحی بهینه اینستاگرام`,
        status: 'designed',
        bgTheme
      });
      showToast?.('سری استوری‌های دسته‌ای با موفقیت ساخته شد!');
    }, 1000);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-black text-white">استوری‌ساز دسته‌ای اینستاگرام</h1>
        <p className="text-xs text-slate-400 mt-1">طراحی سریع سری استوری‌های روزانه همراه با قالب‌های مدرن و بارگذاری عکس اختصاصی</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form controls */}
        <div className="lg:col-span-1 rounded-3xl bg-[#334155]/60 border border-slate-700 p-6 space-y-6 shadow-xl">
          <form onSubmit={handleGenerateBatch} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-200">موضوع یا کمپین استوری‌ها</label>
              <input
                type="text"
                value={topic}
                onChange={e => setTopic(e.target.value)}
                placeholder="مثلاً: تخفیف ویژه دوره آموزشی"
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
                required
              />
            </div>

            {/* Image upload section as requested */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-200">آپلود عکس اختصاصی برای استوری</label>
              <div className="flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-700 border-dashed rounded-2xl cursor-pointer bg-slate-900/50 hover:bg-slate-900 transition-all">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6 px-4 text-center">
                    <Upload className="w-8 h-8 mb-2 text-[#38BDF8]" />
                    <p className="text-xs font-bold text-slate-300">کلیک کنید یا عکس را رها کنید</p>
                    <p className="text-[10px] text-slate-500 mt-1">PNG, JPG یا WEBP (حداکثر ۱۰ مگابایت)</p>
                  </div>
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                </label>
              </div>
              {uploadedImage && (
                <div className="flex items-center gap-3 p-2 rounded-xl bg-slate-900 border border-slate-700">
                  <img src={uploadedImage} alt="بارگذاری شده" className="w-12 h-12 object-cover rounded-lg" />
                  <span className="text-xs text-emerald-400 font-bold">عکس با موفقیت ضمیمه شد</span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-200">رنگ‌بندی پس‌زمینه</label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { id: 'from-indigo-600 to-purple-800', label: 'بنفش' },
                  { id: 'from-sky-600 to-blue-900', label: 'آبی' },
                  { id: 'from-emerald-600 to-teal-900', label: 'سبز' },
                  { id: 'from-rose-600 to-pink-900', label: 'صورتی' },
                ].map(th => (
                  <button
                    key={th.id}
                    type="button"
                    onClick={() => setBgTheme(th.id)}
                    className={`h-10 rounded-xl bg-gradient-to-r ${th.id} border-2 ${bgTheme === th.id ? 'border-[#38BDF8]' : 'border-transparent'}`}
                    title={th.label}
                  />
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#38BDF8] py-3.5 text-sm font-black text-slate-950 hover:bg-sky-400 transition-all shadow-lg shadow-[#38BDF8]/20 disabled:opacity-50"
            >
              {loading ? <Wand2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
              <span>تولید خودکار ۵ استوری دسته‌ای</span>
            </button>
          </form>
        </div>

        {/* Story Preview Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">استوری‌های آماده خروجی</h2>
            <span className="text-xs text-slate-400">تعداد: {stories.length} قالب</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stories.map(st => (
              <div key={st.id} className="relative rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 shadow-xl group">
                <div className={`absolute inset-0 bg-gradient-to-br ${st.bgTheme} opacity-90`} />
                {uploadedImage && (
                  <div className="absolute inset-0 opacity-30 mix-blend-overlay">
                    <img src={uploadedImage} alt="" className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="relative z-10 p-6 flex flex-col justify-between h-64">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-black/40 backdrop-blur px-3 py-1 text-[11px] font-bold text-white">
                      استوری اینستاگرام
                    </span>
                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                      طراحی شده
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-black text-white">{st.title}</h3>
                    <p className="text-xs text-slate-200 line-clamp-2">{st.content}</p>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <button
                      onClick={() => showToast?.('استوری در گالری ذخیره شد')}
                      className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur py-2 text-xs font-bold text-white transition-all"
                    >
                      <Download className="h-4 w-4" />
                      <span>دانلود عکس</span>
                    </button>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(st.content);
                        showToast?.('متن استوری کپی شد!');
                      }}
                      className="rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur p-2 text-white transition-all"
                      title="کپی متن"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
