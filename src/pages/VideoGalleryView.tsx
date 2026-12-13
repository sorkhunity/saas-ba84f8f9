import React, { useState } from 'react';
import { VideoItem } from '../types';

interface VideoGalleryProps {
  videos: VideoItem[];
  onAddVideo: (vid: VideoItem) => void;
  showToast: (msg: string) => void;
}

export default function VideoGalleryView({ videos = [], onAddVideo, showToast }: VideoGalleryProps) {
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [platform, setPlatform] = useState<'instagram' | 'tiktok' | 'both'>('instagram');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddVideo?.({
      id: Date.now().toString(),
      title,
      thumbnail: '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg',
      duration: '0:45',
      status: 'ready',
      platform,
      views: 1250,
      likes: 98,
      date: 'امروز'
    });
    setTitle('');
    setShowModal(false);
    showToast?.('ویدیو با موفقیت افزوده شد');
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white">گالری ویدیوهای ریلز و تیک‌تاک</h1>
          <p className="text-xs text-slate-400 mt-1">مدیریت، بررسی و انتشار ویدیوهای کوتاه با قابلیت تحلیل بازدید</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-3 text-sm font-black text-slate-950 hover:bg-sky-400 transition-all shadow-lg shadow-[#38BDF8]/20"
        >
          <Plus className="h-5 w-5" />
          <span>افزودن ویدیوی جدید</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map(v => (
          <div key={v.id} className="rounded-3xl bg-[#334155]/60 border border-slate-700 overflow-hidden shadow-xl flex flex-col justify-between group">
            <div className="relative h-48 bg-slate-900 overflow-hidden">
              <img src={v.thumbnail} alt={v.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute top-3 right-3 flex items-center gap-2">
                <span className="rounded-full bg-slate-900/80 backdrop-blur px-3 py-1 text-[11px] font-bold text-white border border-slate-700">
                  {v.platform === 'instagram' ? 'اینستاگرام ریلز' : v.platform === 'tiktok' ? 'تیک‌تاک' : 'هر دو پلتفرم'}
                </span>
              </div>
              <div className="absolute bottom-3 right-3 left-3 flex items-center justify-between text-white text-xs font-bold">
                <span className="flex items-center gap-1 bg-black/50 backdrop-blur px-2.5 py-1 rounded-lg">
                  <Play className="h-3.5 w-3.5 fill-white" />
                  {v.duration}
                </span>
                <span className="rounded-lg bg-emerald-500/20 text-emerald-400 px-2.5 py-1 border border-emerald-500/30">
                  آماده انتشار
                </span>
              </div>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-white text-base leading-snug line-clamp-2">{v.title}</h3>
                <div className="flex items-center gap-4 mt-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Eye className="h-4 w-4 text-[#38BDF8]" />
                    {(v.views || 0).toLocaleString('fa')} بازدید
                  </span>
                  <span className="flex items-center gap-1">
                    <ThumbsUp className="h-4 w-4 text-emerald-400" />
                    {(v.likes || 0).toLocaleString('fa')} لایک
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-700/60 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {v.date}
                </span>
                <button
                  onClick={() => showToast?.('انتقال به بخش اشتراک‌گذاری')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#38BDF8] hover:underline"
                >
                  <span>جزئیات</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md rounded-3xl bg-slate-900 border border-slate-700 p-6 shadow-2xl space-y-6">
            <h2 className="text-lg font-bold text-white">افزودن ویدیوی جدید</h2>
            <form onSubmit={handleAdd} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300">عنوان ویدیو</label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="مثلاً: رازهای رشد سریع پیج در سال جدید"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300">پلتفرم مقصد</label>
                <select
                  value={platform}
                  onChange={e => setPlatform(e.target.value as any)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
                >
                  <option value="instagram">اینستاگرام ریلز</option>
                  <option value="tiktok">تیک‌تاک</option>
                  <option value="both">هر دو پلتفرم</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl px-4 py-2.5 text-xs font-bold text-slate-400 hover:text-white transition-colors"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#38BDF8] px-5 py-2.5 text-xs font-black text-slate-950 hover:bg-sky-400 transition-colors shadow-lg shadow-[#38BDF8]/20"
                >
                  ثبت ویدیو
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
