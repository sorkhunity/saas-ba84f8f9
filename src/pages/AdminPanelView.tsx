import React, { useState, useEffect } from 'react';
import { 
  Users, ShoppingBag, FileText, CheckCircle2, XCircle, AlertCircle, 
  Search, Upload, Trash2, Edit3, ShieldAlert, RefreshCw, Film, Image as ImageIcon
} from 'lucide-react';

declare const auth: any;

interface AdminPanelProps {
  onClose: () => void;
  showToast: (msg: string) => void;
}

export function AdminPanelView({ onClose, showToast }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'users' | 'purchases' | 'content'>('users');
  const [loading, setLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);

  // Users state
  const [users, setUsers] = useState<any[]>([]);
  const [userSearch, setUserSearch] = useState('');
  const [userLoading, setUserLoading] = useState(false);

  // Purchases state
  const [purchases, setPurchases] = useState<any[]>([]);
  const [purchaseLoading, setPurchaseLoading] = useState(false);
  const [reviewNote, setReviewNote] = useState('');
  const [reviewingId, setReviewingId] = useState<string | null>(null);

  // Content state
  const [contents, setContents] = useState<any[]>([]);
  const [contentLoading, setContentLoading] = useState(false);
  const [contentTitle, setContentTitle] = useState('');
  const [contentBody, setContentBody] = useState('');
  const [contentKind, setContentKind] = useState<'text' | 'image' | 'video'>('text');
  const [contentStatus, setContentStatus] = useState<'draft' | 'published'>('published');
  const [uploadedMedia, setUploadedMedia] = useState<{ path: string; url: string; name: string } | null>(null);
  const [uploading, setUploading] = useState(false);
  const [savingContent, setSavingContent] = useState(false);

  useEffect(() => {
    checkOwnerRole();
  }, []);

  const checkOwnerRole = async () => {
    try {
      setLoading(true);
      const me = await auth.me();
      if (me?.role === 'owner') {
        setIsOwner(true);
        loadAllData();
      } else {
        setIsOwner(false);
      }
    } catch {
      setIsOwner(false);
    } finally {
      setLoading(false);
    }
  };

  const loadAllData = () => {
    loadUsers();
    loadPurchases();
    loadContent();
  };

  const loadUsers = async (query = '') => {
    setUserLoading(true);
    try {
      const res = await auth.listUsers(query);
      setUsers(Array.isArray(res) ? res : []);
    } catch (err: any) {
      showToast?.('خطا در دریافت لیست کاربران');
    } finally {
      setUserLoading(false);
    }
  };

  const loadPurchases = async () => {
    setPurchaseLoading(true);
    try {
      const res = await auth.listPurchases();
      setPurchases(Array.isArray(res) ? res : []);
    } catch (err: any) {
      showToast?.('خطا در دریافت لیست سفارش‌ها');
    } finally {
      setPurchaseLoading(false);
    }
  };

  const loadContent = async () => {
    setContentLoading(true);
    try {
      const res = await auth.listContent();
      setContents(Array.isArray(res) ? res : []);
    } catch (err: any) {
      showToast?.('خطا در دریافت محتواها');
    } finally {
      setContentLoading(false);
    }
  };

  const handleToggleUserStatus = async (userId: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'suspended' ? 'active' : 'suspended';
    try {
      await auth.setUserStatus(userId, nextStatus);
      showToast?.(nextStatus === 'suspended' ? 'کاربر معلق شد' : 'کاربر فعال شد');
      loadUsers(userSearch);
    } catch (err: any) {
      showToast?.('خطا در تغییر وضعیت کاربر: ' + (err?.message || 'نامشخص'));
    }
  };

  const handleReviewPurchase = async (purchaseId: string, status: 'approved' | 'rejected') => {
    if (status === 'rejected' && (!reviewNote.trim() || reviewNote.trim().length < 10)) {
      showToast?.('برای رد درخواست، دلیل رد حداقل باید ۱۰ کاراکتر باشد.');
      return;
    }
    try {
      await auth.reviewPurchase(purchaseId, status, reviewNote.trim() || undefined);
      showToast?.(status === 'approved' ? 'درخواست خرید تأیید شد' : 'درخواست خرید رد شد');
      setReviewingId(null);
      setReviewNote('');
      loadPurchases();
      loadUsers(userSearch);
    } catch (err: any) {
      showToast?.('خطا در ثبت بررسی: ' + (err?.message || 'نامشخص'));
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 25 * 1024 * 1024) {
      showToast?.('حجم فایل نباید بیشتر از ۲۵ مگابایت باشد.');
      return;
    }
    setUploading(true);
    try {
      const res = await auth.uploadMedia(file);
      setUploadedMedia({ path: res.path, url: res.url, name: file.name });
      setContentKind(file.type.startsWith('video') ? 'video' : 'image');
      showToast?.('فایل با موفقیت بارگذاری شد');
    } catch (err: any) {
      showToast?.('خطا در بارگذاری فایل: ' + (err?.message || 'فرمت یا حجم نامعتبر'));
    } finally {
      setUploading(false);
    }
  };

  const handleSaveContent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contentTitle.trim()) {
      showToast?.('عنوان محتوا الزامی است');
      return;
    }
    setSavingContent(true);
    try {
      await auth.saveContent({
        kind: contentKind,
        title: contentTitle.trim(),
        body: contentBody.trim(),
        mediaPath: uploadedMedia?.path,
        status: contentStatus
      });
      showToast?.('محتوا با موفقیت ذخیره شد');
      setContentTitle('');
      setContentBody('');
      setUploadedMedia(null);
      loadContent();
    } catch (err: any) {
      showToast?.('خطا در ذخیره محتوا: ' + (err?.message || 'نامشخص'));
    } finally {
      setSavingContent(false);
    }
  };

  const handleDeleteContent = async (contentId: string) => {
    if (!confirm('آیا از حذف این محتوا اطمینان دارید؟')) return;
    try {
      await auth.deleteContent(contentId);
      showToast?.('محتوا با موفقیت حذف شد');
      loadContent();
    } catch (err: any) {
      showToast?.('خطا در حذف محتوا');
    }
  };

  const getPlanStatusBadge = (plan: any) => {
    if (!plan || !plan.status) {
      return <span className="text-xs text-slate-500">بدون پلن</span>;
    }
    switch (plan.status) {
      case 'approved':
        return <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">فعال ({plan.name || 'پلن'})</span>;
      case 'pending':
        return <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-950 text-amber-400 border border-amber-800">در انتظار تأیید</span>;
      case 'rejected':
        return <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-950 text-rose-400 border border-rose-800">رد شده</span>;
      case 'cancelled':
        return <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-800 text-slate-400 border border-slate-700">لغو شده</span>;
      default:
        return <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-800 text-slate-300">{plan.status}</span>;
    }
  };

  if (loading) {
    return (
      <div className="min-h-[500px] flex items-center justify-center p-8 text-white">
        <RefreshCw className="h-8 w-8 animate-spin text-[#38BDF8]" />
        <span className="ms-3 text-sm">در حال بررسی دسترسی مدیر...</span>
      </div>
    );
  }

  if (!isOwner) {
    return (
      <div className="rounded-3xl bg-slate-900 border border-rose-900/50 p-8 text-center max-w-lg mx-auto my-12 space-y-4">
        <div className="w-14 h-14 mx-auto rounded-full bg-rose-500/10 flex items-center justify-center text-rose-400">
          <ShieldAlert className="h-8 w-8" />
        </div>
        <h2 className="text-xl font-black text-white">دسترسی غیرمجاز</h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          تنها حساب کاربری مالک رسمی «محتواچی» مجاز به دسترسی به پنل مدیریت است. در صورتی که مالک هستید، لطفاً با ایمیل حساب سرخ خود وارد شوید.
        </p>
        <button
          onClick={onClose}
          className="mt-4 px-6 py-2.5 rounded-xl bg-[#38BDF8] text-slate-950 font-bold text-sm hover:bg-sky-400"
        >
          بازگشت به برنامه
        </button>
      </div>
    );
  }

  const pendingPurchasesCount = purchases.filter(p => p.status === 'pending').length;

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 rounded-3xl border border-slate-700 shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-black rounded-full bg-[#38BDF8] text-slate-950 uppercase tracking-wider">
              مدیریت پلتفرم
            </span>
            <h1 className="text-2xl font-black text-white">پنل اختصاصی مدیریت محتواچی</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">مدیریت اعضا، تأیید درخواست‌های خرید اشتراک، و مدیریت محتوای رسمی</p>
        </div>
        <button
          onClick={onClose}
          className="px-4 py-2 text-xs font-bold rounded-xl bg-slate-800 text-slate-300 border border-slate-700 hover:text-white hover:bg-slate-700 self-start sm:self-auto"
        >
          بازگشت به محیط کاربری
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block font-medium">کل کاربران ثبت‌نامی</span>
            <span className="text-2xl font-black text-white mt-1 block">{users.length} نفر</span>
          </div>
          <div className="p-3 rounded-xl bg-[#38BDF8]/10 text-[#38BDF8]">
            <Users className="h-6 w-6" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block font-medium">سفارش‌های در انتظار بررسی</span>
            <span className="text-2xl font-black text-amber-400 mt-1 block">{pendingPurchasesCount} درخواست</span>
          </div>
          <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
            <ShoppingBag className="h-6 w-6" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block font-medium">محتواهای منتشر شده</span>
            <span className="text-2xl font-black text-sky-400 mt-1 block">
              {contents.filter(c => c.status === 'published').length} مورد
            </span>
          </div>
          <div className="p-3 rounded-xl bg-sky-500/10 text-sky-400">
            <FileText className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-700 gap-2">
        <button
          onClick={() => setActiveTab('users')}
          className={`flex items-center gap-2 px-5 py-3 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'users'
              ? 'border-[#38BDF8] text-[#38BDF8]'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Users className="h-4 w-4" />
          <span>کاربران و اشتراک‌ها ({users.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('purchases')}
          className={`flex items-center gap-2 px-5 py-3 text-sm font-bold border-b-2 transition-all relative ${
            activeTab === 'purchases'
              ? 'border-[#38BDF8] text-[#38BDF8]'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <ShoppingBag className="h-4 w-4" />
          <span>درخواست‌های خرید اشتراک ({purchases.length})</span>
          {pendingPurchasesCount > 0 && (
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('content')}
          className={`flex items-center gap-2 px-5 py-3 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'content'
              ? 'border-[#38BDF8] text-[#38BDF8]'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <FileText className="h-4 w-4" />
          <span>مدیریت محتوا و مدیا ({contents.length})</span>
        </button>
      </div>

      {/* Tab: Users */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-slate-900/60 p-3 rounded-2xl border border-slate-800">
            <div className="relative w-full sm:w-80">
              <Search className="absolute right-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="جست‌وجو در نام یا ایمیل کاربر..."
                value={userSearch}
                onChange={e => {
                  setUserSearch(e.target.value);
                  loadUsers(e.target.value);
                }}
                className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 pr-10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#38BDF8]"
              />
            </div>
            <button
              onClick={() => loadUsers(userSearch)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800 text-xs font-bold text-slate-300 hover:text-white border border-slate-700"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${userLoading ? 'animate-spin' : ''}`} />
              <span>تازه‌سازی</span>
            </button>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900">
            <table className="w-full text-right text-xs">
              <thead className="bg-slate-950/70 text-slate-400 font-bold border-b border-slate-800">
                <tr>
                  <th className="p-3.5">نام و مشخصات</th>
                  <th className="p-3.5">ایمیل</th>
                  <th className="p-3.5">هدف و حوزه محتوا</th>
                  <th className="p-3.5">آخرین وضعیت پلن</th>
                  <th className="p-3.5">وضعیت حساب</th>
                  <th className="p-3.5">تاریخ عضویت</th>
                  <th className="p-3.5 text-center">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {users.map(u => (
                  <tr key={u.id} className="hover:bg-slate-800/40">
                    <td className="p-3.5 font-bold text-white flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-[#38BDF8]/20 text-[#38BDF8] flex items-center justify-center font-black">
                        {u.name?.charAt(0) || 'ک'}
                      </div>
                      <div>
                        <div>{u.name || 'بدون نام'}</div>
                        <div className="text-[10px] text-slate-400 font-normal">
                          {u.role === 'owner' ? 'مالک پلتفرم' : u.role === 'admin' ? 'مدیر دسترسی' : 'عضو'}
                        </div>
                      </div>
                    </td>
                    <td className="p-3.5 text-slate-300 font-mono text-[11px]">{u.email}</td>
                    <td className="p-3.5 text-slate-300">
                      {u.profile?.contentNiche || u.profile?.goal || u.profile?.role || 'ثبت نشده'}
                    </td>
                    <td className="p-3.5">
                      {getPlanStatusBadge(u.plan)}
                    </td>
                    <td className="p-3.5">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        u.status === 'suspended'
                          ? 'bg-rose-950 text-rose-400 border border-rose-800'
                          : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      }`}>
                        {u.status === 'suspended' ? 'معلق شده' : 'فعال'}
                      </span>
                    </td>
                    <td className="p-3.5 text-slate-400">
                      {u.created_at ? new Date(u.created_at).toLocaleDateString('fa-IR') : '—'}
                    </td>
                    <td className="p-3.5 text-center">
                      {u.role !== 'owner' ? (
                        <button
                          onClick={() => handleToggleUserStatus(u.id, u.status)}
                          className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all ${
                            u.status === 'suspended'
                              ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-600/30'
                              : 'bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/30'
                          }`}
                        >
                          {u.status === 'suspended' ? 'رفع تعلیق' : 'تعلیق کاربر'}
                        </button>
                      ) : (
                        <span className="text-[10px] text-slate-500 font-medium">غیرقابل تعلیق</span>
                      )}
                    </td>
                  </tr>
                ))}
                {users.length === 0 && !userLoading && (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-slate-400">
                      هیچ کاربری یافت نشد.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Purchases */}
      {activeTab === 'purchases' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-slate-900/60 p-3 rounded-2xl border border-slate-800">
            <span className="text-xs text-slate-300">
              درخواست‌های خرید ثبت‌شده توسط کاربران (نیازمند تأیید مدیر برای فعال‌سازی):
            </span>
            <button
              onClick={loadPurchases}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800 text-xs font-bold text-slate-300 hover:text-white border border-slate-700"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${purchaseLoading ? 'animate-spin' : ''}`} />
              <span>بروزرسانی</span>
            </button>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900">
            <table className="w-full text-right text-xs">
              <thead className="bg-slate-950/70 text-slate-400 font-bold border-b border-slate-800">
                <tr>
                  <th className="p-3.5">شناسه درخواست</th>
                  <th className="p-3.5">خریدار</th>
                  <th className="p-3.5">پلن درخواستی</th>
                  <th className="p-3.5">مبلغ و واحد</th>
                  <th className="p-3.5">وضعیت</th>
                  <th className="p-3.5">تاریخ ثبت</th>
                  <th className="p-3.5 text-center">بررسی و اقدام</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {purchases.map(p => (
                  <tr key={p.id} className="hover:bg-slate-800/40">
                    <td className="p-3.5 font-mono text-[11px] text-slate-400">#{p.id?.slice(-6) || p.id}</td>
                    <td className="p-3.5">
                      <div className="font-bold text-white">{p.user_name || p.userName || 'کاربر'}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{p.user_email || p.userEmail}</div>
                    </td>
                    <td className="p-3.5 font-bold text-[#38BDF8]">{p.planName || p.plan_name || p.planId}</td>
                    <td className="p-3.5 font-bold text-white">
                      {p.amount ? Number(p.amount).toLocaleString('fa-IR') : '—'} {p.currency === 'IRT' ? 'تومان' : p.currency || 'تومان'}
                    </td>
                    <td className="p-3.5">
                      {p.status === 'pending' ? (
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-950 text-amber-400 border border-amber-800 animate-pulse">
                          در انتظار تأیید مدیر
                        </span>
                      ) : p.status === 'approved' ? (
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">
                          تأیید شده
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-950 text-rose-400 border border-rose-800">
                          رد شده
                        </span>
                      )}
                    </td>
                    <td className="p-3.5 text-slate-400">
                      {p.created_at ? new Date(p.created_at).toLocaleDateString('fa-IR') : '—'}
                    </td>
                    <td className="p-3.5 text-center">
                      {p.status === 'pending' ? (
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleReviewPurchase(p.id, 'approved')}
                            className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-500 flex items-center gap-1 shadow-sm"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>تأیید</span>
                          </button>
                          <button
                            onClick={() => {
                              setReviewingId(p.id);
                              setReviewNote('');
                            }}
                            className="px-3 py-1.5 rounded-xl bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/30 font-bold text-xs flex items-center gap-1"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            <span>رد درخواست</span>
                          </button>
                        </div>
                      ) : (
                        <span className="text-[11px] text-slate-400">
                          {p.note ? `یادداشت: ${p.note}` : 'بررسی شده'}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
                {purchases.length === 0 && !purchaseLoading && (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-slate-400">
                      هیچ درخواست خریدی هنوز ثبت نشده است.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Review Rejection Modal */}
          {reviewingId && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
              <div className="w-full max-w-md rounded-3xl bg-slate-900 border border-slate-700 p-6 shadow-2xl space-y-4">
                <div className="flex items-center gap-2 text-rose-400 font-bold text-base">
                  <AlertCircle className="h-5 w-5" />
                  <span>دلیل رد درخواست خرید اشتراک</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  لطفاً دلیل شفاف برای رد این سفارش بنویسید (حداقل ۱۰ کاراکتر جهت اطلاع کاربر):
                </p>
                <textarea
                  value={reviewNote}
                  onChange={e => setReviewNote(e.target.value)}
                  placeholder="مثلاً: فیش ارسالی نامعتبر است یا با مشخصات واریزکننده همخوانی ندارد..."
                  className="w-full h-24 rounded-xl border border-slate-700 bg-slate-950 p-3 text-xs text-white focus:outline-none focus:border-rose-500"
                />
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>طول متن: {reviewNote.length} کاراکتر</span>
                  {reviewNote.length < 10 && <span className="text-rose-400">حداقل ۱۰ کاراکتر موردنیاز است</span>}
                </div>
                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    onClick={() => {
                      setReviewingId(null);
                      setReviewNote('');
                    }}
                    className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-white"
                  >
                    انصراف
                  </button>
                  <button
                    onClick={() => handleReviewPurchase(reviewingId, 'rejected')}
                    disabled={reviewNote.trim().length < 10}
                    className="px-4 py-2 rounded-xl bg-rose-600 text-white font-bold text-xs hover:bg-rose-500 disabled:opacity-50"
                  >
                    ثبت رد درخواست
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab: Content Management */}
      {activeTab === 'content' && (
        <div className="space-y-6">
          {/* Create new content form */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <h2 className="text-base font-black text-white flex items-center gap-2">
              <Edit3 className="h-5 w-5 text-[#38BDF8]" />
              <span>انتشار پست یا رسانه رسمی در محتواچی</span>
            </h2>
            <p className="text-xs text-slate-400">
              محتواهایی که در وضعیت «منتشر شده» قرار گیرند، در بخش‌های عمومی برای کاربران نمایش داده می‌شوند. پیش‌نویس‌ها فقط برای شما قابل رویت هستند.
            </p>

            <form onSubmit={handleSaveContent} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">عنوان محتوا *</label>
                  <input
                    type="text"
                    value={contentTitle}
                    onChange={e => setContentTitle(e.target.value)}
                    placeholder="مثلاً: راهنمای تولید سناریوی ۳ ثانیه‌ای اول..."
                    className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#38BDF8]"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">وضعیت انتشار</label>
                  <select
                    value={contentStatus}
                    onChange={e => setContentStatus(e.target.value as any)}
                    className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#38BDF8]"
                  >
                    <option value="published">عمومی (منتشر شده)</option>
                    <option value="draft">پیش‌نویس (خصوصی)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">متن محتوا یا توضیحات</label>
                <textarea
                  value={contentBody}
                  onChange={e => setContentBody(e.target.value)}
                  placeholder="متن کامل یا توضیحات تکمیلی..."
                  className="w-full h-24 rounded-xl bg-slate-950 border border-slate-700 p-3 text-xs text-white focus:outline-none focus:border-[#38BDF8]"
                />
              </div>

              {/* Upload media */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <Upload className="h-4 w-4 text-[#38BDF8]" />
                  <span>آپلود عکس یا ویدیو (اختیاری - حداکثر ۲۵ مگابایت)</span>
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif,video/mp4,video/webm"
                    onChange={handleFileUpload}
                    disabled={uploading}
                    className="text-xs text-slate-400 file:mr-0 file:ml-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-slate-800 file:text-[#38BDF8] hover:file:bg-slate-700 cursor-pointer"
                  />
                  {uploading && <span className="text-xs text-[#38BDF8] animate-pulse">در حال آپلود رسانه...</span>}
                </div>
                {uploadedMedia && (
                  <div className="text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-800 p-2 rounded-xl flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>فایل آماده است: {uploadedMedia.name}</span>
                  </div>
                )}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={savingContent}
                  className="px-6 py-2.5 rounded-xl bg-[#38BDF8] text-slate-950 font-black text-xs hover:bg-sky-400 transition-all shadow-lg shadow-[#38BDF8]/20 disabled:opacity-50"
                >
                  {savingContent ? 'در حال ذخیره‌سازی...' : 'ذخیره محتوا'}
                </button>
              </div>
            </form>
          </div>

          {/* Content List */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white">لیست تمامی محتواها ({contents.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {contents.map(c => (
                <div key={c.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        c.status === 'published'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}>
                        {c.status === 'published' ? 'منتشر شده' : 'پیش‌نویس'}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {c.created_at ? new Date(c.created_at).toLocaleDateString('fa-IR') : ''}
                      </span>
                    </div>
                    <h4 className="font-bold text-white text-sm mt-2">{c.title}</h4>
                    {c.body && <p className="text-xs text-slate-300 mt-1 line-clamp-2">{c.body}</p>}
                    {c.mediaUrl && (
                      <div className="mt-2 rounded-xl overflow-hidden max-h-36 bg-black border border-slate-800">
                        {c.kind === 'video' ? (
                          <video src={c.mediaUrl} controls className="w-full max-h-36 object-contain" />
                        ) : (
                          <img src={c.mediaUrl} alt={c.title} className="w-full h-32 object-cover" />
                        )}
                      </div>
                    )}
                  </div>
                  <div className="pt-2 border-t border-slate-800 flex justify-end">
                    <button
                      onClick={() => handleDeleteContent(c.id)}
                      className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 font-bold"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>حذف محتوا</span>
                    </button>
                  </div>
                </div>
              ))}
              {contents.length === 0 && !contentLoading && (
                <div className="col-span-2 p-8 text-center text-slate-400 bg-slate-900 rounded-2xl border border-slate-800">
                  هنوز هیچ محتوایی اضافه نشده است. با فرم بالا اولین محتوا را ثبت کنید.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
