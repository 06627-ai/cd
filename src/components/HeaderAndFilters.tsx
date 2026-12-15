import React, { useState } from 'react';
import {
  Ban,
  Briefcase,
  CheckSquare,
  Clock,
  LogIn,
  LogOut,
  Scissors,
  Search,
  Shield,
  Shirt,
  Smartphone,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  type AudienceRole,
  type CategoryId,
  type GradeLevel,
} from '../data/rulesData';
import type { UserProfileRecord } from './AdminStudio';

interface HeaderAndFiltersProps {
  activeCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
  audience: AudienceRole;
  onAudienceChange: (role: AudienceRole) => void;
  gradeLevel: GradeLevel;
  onGradeLevelChange: (level: GradeLevel) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  currentUser: UserProfileRecord | null;
  authLoading: boolean;
  isAdminView: boolean;
  canAccessAdmin: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
  onToggleAdminView: () => void;
}

const TAB_ACTIVE_CARD: Record<CategoryId, string> = {
  assembly: 'bg-gradient-to-r from-pink-500 to-rose-500 text-white border-pink-500 shadow-sm',
  uniform: 'bg-gradient-to-r from-pink-500 to-rose-500 text-white border-pink-500 shadow-sm',
  hair: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-emerald-500 shadow-sm',
  gear: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-amber-500 shadow-sm',
  prohibited: 'bg-gradient-to-r from-rose-500 to-pink-600 text-white border-rose-500 shadow-sm',
  parent: 'bg-gradient-to-r from-orange-500 to-amber-500 text-white border-orange-500 shadow-sm',
  mobile: 'bg-gradient-to-r from-sky-500 to-blue-600 text-white border-sky-500 shadow-sm',
  checklist: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-emerald-600 shadow-sm',
  quiz: 'bg-gradient-to-r from-violet-600 to-purple-600 text-white border-violet-600 shadow-sm',
};

const TAB_ICON_BG: Record<CategoryId, string> = {
  assembly: 'bg-pink-100 text-pink-600',
  uniform: 'bg-blue-100 text-blue-600',
  hair: 'bg-emerald-100 text-emerald-600',
  gear: 'bg-amber-100 text-amber-600',
  prohibited: 'bg-rose-100 text-rose-600',
  parent: 'bg-orange-100 text-orange-600',
  mobile: 'bg-sky-100 text-sky-600',
  checklist: 'bg-emerald-100 text-emerald-600',
  quiz: 'bg-violet-100 text-violet-600',
};

function CategoryIcon({ id, active }: { id: CategoryId; active: boolean }) {
  const cls = `w-4 h-4 ${active ? 'text-white' : ''}`;
  switch (id) {
    case 'assembly':
      return <Clock className={cls} />;
    case 'uniform':
      return <Shirt className={cls} />;
    case 'hair':
      return <Scissors className={cls} />;
    case 'gear':
      return <Briefcase className={cls} />;
    case 'prohibited':
      return <Ban className={cls} />;
    case 'parent':
      return <Users className={cls} />;
    case 'mobile':
      return <Smartphone className={cls} />;
    case 'checklist':
      return <CheckSquare className={cls} />;
    case 'quiz':
      return <Sparkles className={cls} />;
  }
}

export const HeaderAndFilters: React.FC<HeaderAndFiltersProps> = ({
  activeCategory,
  onSelectCategory,
  audience,
  onAudienceChange,
  gradeLevel,
  onGradeLevelChange,
  searchQuery,
  onSearchChange,
  currentUser,
  authLoading,
  isAdminView,
  canAccessAdmin,
  onSignIn,
  onSignOut,
  onToggleAdminView,
}) => {
  const [showSearchBar, setShowSearchBar] = useState(false);

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-2xs">
      {/* Prototype 5-Color Segmented Top Strip */}
      <div className="grid grid-cols-5 h-1.5 w-full" aria-hidden="true">
        <div className="bg-pink-500" />
        <div className="bg-amber-400" />
        <div className="bg-emerald-500" />
        <div className="bg-blue-600" />
        <div className="bg-slate-800" />
      </div>

      {/* Main Prototype Header Row */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          {/* Left: Prototype Logo + Rainbow Title + Subtitle */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                if (isAdminView) onToggleAdminView();
                onSearchChange('');
                onSelectCategory('uniform');
              }}
              className="w-11 h-11 rounded-2xl border border-pink-200 bg-gradient-to-br from-pink-50 via-amber-50 to-sky-50 flex flex-col items-center justify-center shrink-0 cursor-pointer shadow-2xs"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                <defs>
                  <linearGradient id="igLogo" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#EC4899" />
                    <stop offset="45%" stopColor="#F97316" />
                    <stop offset="75%" stopColor="#FACC15" />
                    <stop offset="100%" stopColor="#0EA5E9" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 3L4 8V10H20V8L12 3ZM6 11V17H8V11H6ZM11 11V17H13V11H11ZM16 11V17H18V11H16ZM4 19V21H20V19H4Z"
                  fill="url(#igLogo)"
                />
              </svg>
              <span className="text-[8px] font-bold text-pink-600 leading-none">
                .cds
              </span>
            </button>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (isAdminView) onToggleAdminView();
                    onSearchChange('');
                    onSelectCategory('uniform');
                  }}
                  className="font-display text-2xl font-bold tracking-tight bg-gradient-to-r from-pink-600 via-orange-500 via-amber-500 to-sky-600 bg-clip-text text-transparent cursor-pointer"
                >
                  จิตรลดากฎ.cds
                </button>
                <span className="px-2.5 py-0.5 rounded-full bg-pink-50 border border-pink-200 text-[11px] font-semibold text-pink-600 whitespace-nowrap">
                  ฉบับปรับปรุง ๒๕๖๙
                </span>
              </div>
              <p className="text-xs text-slate-500 truncate mt-0.5">
                ระเบียบปฏิบัติและคู่มือนักเรียนโรงเรียนจิตรลดา · สไตล์ Whimsy ทันสมัย
              </p>
            </div>
          </div>

          {/* Right: Prototype Controls (นร.ชาย/หญิง/ผปค + ม.ต้น/ม.ปลาย + ค้นหากฎ + แอดมิน/เข้าสู่ระบบ) */}
          <div className="flex flex-col sm:items-end gap-2">
            {!isAdminView && (
              <div className="flex flex-wrap items-center gap-2">
                {/* Role Pill Bar */}
                <div className="inline-flex items-center p-1 bg-slate-50 border border-slate-200 rounded-full gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      onAudienceChange('male');
                      if (activeCategory === 'parent') onSelectCategory('uniform');
                    }}
                    className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                      audience === 'male'
                        ? 'bg-blue-600 text-white shadow-2xs'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    นร.ชาย
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onAudienceChange('female');
                      if (activeCategory === 'parent') onSelectCategory('uniform');
                    }}
                    className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                      audience === 'female'
                        ? 'bg-amber-300 text-slate-900 shadow-2xs'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    นร.หญิง
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onAudienceChange('parent');
                      onSelectCategory('parent');
                    }}
                    className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                      audience === 'parent'
                        ? 'bg-orange-500 text-white shadow-2xs'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    ผปค.
                  </button>
                </div>

                {/* Grade Level Pill Bar */}
                <div className="inline-flex items-center p-1 bg-slate-50 border border-slate-200 rounded-full gap-1">
                  <button
                    type="button"
                    onClick={() => onGradeLevelChange('junior')}
                    className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                      gradeLevel === 'junior'
                        ? 'bg-emerald-600 text-white shadow-2xs'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    ม.ต้น
                  </button>
                  <button
                    type="button"
                    onClick={() => onGradeLevelChange('senior')}
                    className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                      gradeLevel === 'senior'
                        ? 'bg-sky-600 text-white shadow-2xs'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    ม.ปลาย
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              {!isAdminView && (
                <button
                  type="button"
                  onClick={() => setShowSearchBar((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Search className="w-3.5 h-3.5 text-amber-700" />
                  <span>ค้นหากฎ</span>
                </button>
              )}

              {authLoading ? (
                <span className="text-xs text-slate-400">กำลังโหลด...</span>
              ) : !currentUser ? (
                <button
                  type="button"
                  onClick={onSignIn}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-pink-500 via-orange-500 to-amber-500 text-white text-xs font-semibold hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>เข้าสู่ระบบ</span>
                </button>
              ) : canAccessAdmin ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={onToggleAdminView}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isAdminView
                        ? 'bg-slate-900 text-white'
                        : 'bg-gradient-to-r from-pink-600 to-orange-500 text-white'
                    }`}
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>{isAdminView ? 'กลับฟีดนักเรียน' : 'ฟีดแอดมิน'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onSignOut}
                    title="ออกจากระบบ"
                    className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onSignOut}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium cursor-pointer whitespace-nowrap"
                >
                  <User className="w-3.5 h-3.5 text-sky-600" />
                  <span className="max-w-[110px] truncate">{currentUser.displayName}</span>
                  <LogOut className="w-3 h-3 text-slate-400" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Expandable Search Input triggered by ค้นหากฎ */}
        {!isAdminView && (showSearchBar || searchQuery.trim().length > 0) && (
          <div className="mt-3 pt-3 border-t border-slate-100 relative">
            <Search className="w-4 h-4 text-amber-600 absolute left-3.5 top-1/2 translate-y-0.5 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="พิมพ์คำค้นหากฎ เช่น 07.45, มือถือ, กระโปรง, ยีนส์, บุหรี่ไฟฟ้า..."
              autoFocus
              className="w-full pl-10 pr-10 py-2 text-sm bg-amber-50/50 border border-amber-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white"
            />
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                setShowSearchBar(false);
              }}
              aria-label="ปิดค้นหา"
              className="absolute right-3 top-1/2 translate-y-0.5 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Prototype Thin Info Strip */}
      {!isAdminView && (
        <div className="bg-gradient-to-r from-pink-50/60 via-amber-50/50 to-sky-50/60 border-t border-slate-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-slate-600">
            <div className="flex items-center gap-2">
              <span className="font-bold text-pink-600">จิตรลดากฎ.cds</span>
              <span aria-hidden="true">·</span>
              <span>เครื่องแบบพระราชทาน และระเบียบปฏิบัติในเขตพระราชฐาน</span>
            </div>
            <span className="text-emerald-700 font-semibold">
              เข้าแถวก่อน 07.45 น. · ปรับปรุงล่าสุด ๒๕๖๙
            </span>
          </div>
        </div>
      )}

      {/* Prototype Icon-Card Category Tabs */}
      {!isAdminView && (
        <div className="bg-slate-50/70 border-t border-slate-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-2.5 overflow-x-auto no-scrollbar">
            {CATEGORIES.map((cat) => {
              const isActive = !searchQuery && activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    onSearchChange('');
                    onSelectCategory(cat.id);
                  }}
                  className={`flex items-center gap-2.5 px-3.5 py-2 rounded-2xl border transition-all shrink-0 text-left cursor-pointer ${
                    isActive
                      ? TAB_ACTIVE_CARD[cat.id]
                      : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      isActive ? 'bg-white/20 text-white' : TAB_ICON_BG[cat.id]
                    }`}
                  >
                    <CategoryIcon id={cat.id} active={isActive} />
                  </span>
                  <div className="min-w-0">
                    <p
                      className={`text-xs font-bold leading-tight whitespace-nowrap ${
                        isActive ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {cat.shortLabel}
                    </p>
                    <p
                      className={`text-[10px] leading-tight whitespace-nowrap mt-0.5 ${
                        isActive ? 'text-white/90' : 'text-slate-500'
                      }`}
                    >
                      {cat.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
