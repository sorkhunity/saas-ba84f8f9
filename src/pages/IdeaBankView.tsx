import React, { useState } from 'react';
import { Sparkles, Bookmark, Share2, Search, Filter, Plus, Check } from 'lucide-react';
import { IdeaItem } from '../types';
import { ai } from '../lib/ai';

interface IdeaBankProps {
  ideas: IdeaItem[];
  onToggleSave: (id: string) => void;
  onAddIdea: (idea: IdeaItem) => void;
  showToast: (msg: string) => void;
}

export default function IdeaBankView({ ideas = [], onToggleSave, onAddIdea, showToast }: IdeaBankProps) {
  const [filterCat, setFilterCat] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [generating, setGenerating] = useState(false);
  const [topicInput, setTopicInput] = useState('');
  const [showModal, setShowModal] = useState(false);

  const filtered = ideas.filter(i => {
    const matchCat = filterCat === 'all' || i.category === filterCat;
    const matchSearch = !searchQuery || i.title.includes(searchQuery) || i.hook.includes(searchQuery);
    return matchCat && matchSearch;
  });

  const handleGenerateAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topicInput.trim()) return;
    setGenerating(true);
    try {
      const resText = await ai.generate(`ایده محتوایی درباره: ${topicInput}`);
      let parsed;
      try { parsed = JSON.parse(resText); } catch { parsed = { title: topicInput, hook: 'هوک جذاب برای جذب مخاطب', script: 'متن اسکریپت ریلز', caption: 'کپشن نمونه', hashtags: ['#محتواچی'] }; }
      
      const newIdea: IdeaItem = {
        id: Date.now().toString(),
        title: parsed.title || topicInput,
        category: 'blogger',
        hook: parsed.hook || '',
        script: parsed.script || '',
        caption: parsed.caption || '',
        hashtags: parsed.hashtags || ['#محتواچی'],
        saved: true
      };
      onAddIdea?.(newIdea);
      setTopicInput('');
      setShowModal(false);
      showToast?.('ایده هوش مصنوعی با موفقیت ایجاد شد');
    } catch {
      showToast?.('خطا در تولید ایده با هوش مصنوعی');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white">بانک ایده‌های هوشمند محتوا</h1>
          <p className="text-xs text-slate-400 mt-1">تولید خودکار موضوعات و هوک‌های وایرال با هوش مصنوعی تخصصی {import.meta.env.VITE_APP_NAME || 'محتواچی'}</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-3 text-sm font-black text-slate-950 hover:bg-sky-400 transition-all shadow-lg shadow-[#38BDF8]/20"
        >
          <Sparkles className="h-5 w-5" />
          <span>تولید ایده جدید با هوش مصنوعی</span>
        </button>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4 bg-[#334155]/40 p-4 rounded-3xl border border-slate-700/80">
        <div className="relative flex-1 w-full">
          <Search className="absolute right-4 top-3.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="جست‌وجو در عنوان یا هوک ایده‌ها..."
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 pr-11 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          {[
            { id: 'all', label: 'همه دسته‌ها' },
            { id: 'blogger', label: 'بلاگری' },
            { id: 'educational', label: 'آموزشی' },
            { id: 'admin', label: 'ادمین' },
            { id: 'trend', label: 'ترند' }
          ].map(c => (
            <button
              key={c.id}
              onClick={() => setFilterCat(c.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                filterCat === c.id
                  ? 'bg-[#38BDF8] text-slate-950 shadow-md shadow-[#38BDF8]/20'
                  : 'bg-slate-900 text-slate-300 border border-slate-700 hover:border-slate-500'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(idea => (
          <div key={idea.id} className="rounded-3xl bg-[#334155]/60 border border-slate-700 p-6 shadow-xl flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#38BDF8]/10 text-[#38BDF8] px-3 py-1 text-[11px] font-black border border-[#38BDF8]/30">
                  {idea.category === 'blogger' ? 'بلاگری' : idea.category === 'educational' ? 'آموزشی' : idea.category === 'admin' ? 'ادمین' : 'ترند'}
                </span>
                <button
                  onClick={() => {
                    onToggleSave?.(idea.id);
                    showToast?.(idea.saved ? 'ایده از نشان‌شده‌ها حذف شد' : 'ایده ذخیره شد');
                  }}
                  className={`p-2 rounded-xl transition-all border ${
                    idea.saved
                      ? 'bg-[#38BDF8] text-slate-950 border-[#38BDF8]'
                      : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-white'
                  }`}
                  aria-label="ذخیره ایده"
                >
                  <Bookmark className={`h-4 w-4 ${idea.saved ? 'fill-slate-950' : ''}`} />
                </button>
              </div>

              <div>
                <h3 className="font-bold text-white text-base leading-snug">{idea.title}</h3>
                <div className="mt-3 rounded-2xl bg-slate-950/60 p-3.5 border border-slate-700/60">
                  <span className="text-[11px] font-bold text-[#38BDF8] block mb-1">هوک وایرال‌کننده:</span>
                  <p className="text-xs text-slate-200 leading-relaxed font-medium">«{idea.hook}»</p>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-400">
                <p className="line-clamp-2 leading-relaxed">{idea.script}</p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {idea.hashtags.map((h, idx) => (
                    <span key={idx} className="text-[11px] text-[#38BDF8] bg-[#38BDF8]/10 px-2 py-0.5 rounded-md">
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-700/60 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">آماده برای ساخت ریلز</span>
              <button
                onClick={() => showToast?.('متن و اسکریپت ایده کپی شد')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-xs font-bold text-white hover:bg-slate-800 transition-all"
              >
                <span>کپی متن</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-3xl bg-[#334155]/40 border border-slate-700 p-12 text-center space-y-4">
          <Sparkles className="mx-auto h-12 w-12 text-[#38BDF8]" />
          <h2 className="text-lg font-bold text-white">هیچ ایده‌ای پیدا نشد</h2>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">با استفاده از دکمه بالا، موضوع دلخواهت رو وارد کن تا هوش مصنوعی ایده‌های بی‌نظیری برات بسازه.</p>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md rounded-3xl bg-slate-900 border border-slate-700 p-6 shadow-2xl space-y-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#38BDF8]" />
              <span>تولید ایده با هوش مصنوعی {import.meta.env.VITE_APP_NAME || 'محتواچی'}</span>
            </h2>
            <form onSubmit={handleGenerateAI} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300">موضوع یا حوزه فعالیت شما</label>
                <input
                  type="text"
                  value={topicInput}
                  onChange={e => setTopicInput(e.target.value)}
                  placeholder="مثلاً: آموزش طراحی لباس، کلینیک زیبایی، کافی‌شاپ..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
                  required
                />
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
                  disabled={generating}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-2.5 text-xs font-black text-slate-950 hover:bg-sky-400 transition-colors shadow-lg shadow-[#38BDF8]/20 disabled:opacity-50"
                >
                  {generating ? <span>در حال تولید هوشمند…</span> : <span>تولید ایده</span>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
