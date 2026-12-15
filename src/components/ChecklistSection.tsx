import React, { useEffect, useState } from 'react';
import { Check, CheckCheck, RotateCcw } from 'lucide-react';
import {
  CHECKLIST_ITEMS,
  type AudienceRole,
  type GradeLevel,
} from '../data/rulesData';

interface ChecklistSectionProps {
  audience: AudienceRole;
  gradeLevel: GradeLevel;
}

const STORAGE_KEY = 'chitralada_rules_checklist_v1';

export const ChecklistSection: React.FC<ChecklistSectionProps> = ({
  audience,
  gradeLevel,
}) => {
  const effectiveGender = audience === 'female' ? 'female' : 'male';

  const visibleItems = CHECKLIST_ITEMS.filter(
    (item) =>
      (item.gender === 'both' || item.gender === effectiveGender) &&
      (item.level === 'both' || item.level === gradeLevel)
  );

  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedIds]);

  const completedCount = visibleItems.filter((item) =>
    checkedIds.includes(item.id)
  ).length;
  const totalCount = visibleItems.length;
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const checkAll = () => {
    const visibleIds = visibleItems.map((i) => i.id);
    setCheckedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
  };

  const resetVisible = () => {
    const visibleSet = new Set(visibleItems.map((i) => i.id));
    setCheckedIds((prev) => prev.filter((id) => !visibleSet.has(id)));
  };

  return (
    <div className="space-y-5">
      {/* Prototype Emerald Gradient Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 text-white rounded-3xl p-6 sm:p-7 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
              <Check className="w-6 h-6 text-white stroke-[2.5]" />
            </div>
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold">
                CD-Ready Check : ตรวจความพร้อมก่อนก้าวเข้าโรงเรียน
              </h2>
              <p className="text-emerald-50 text-xs sm:text-sm mt-1">
                เช็กลิสต์เครื่องแบบ อุปกรณ์ และระเบียบประจำวัน สำหรับ{' '}
                {effectiveGender === 'male' ? 'นักเรียนชาย' : 'นักเรียนหญิง'} ({gradeLevel === 'junior' ? 'ม.ต้น' : 'ม.ปลาย'})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={checkAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white text-emerald-800 hover:bg-emerald-50 font-bold text-xs rounded-2xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <CheckCheck className="w-4 h-4 shrink-0" />
              <span>ตรวจครบทั้งหมด</span>
            </button>
            <button
              type="button"
              onClick={resetVisible}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-700/80 text-white hover:bg-emerald-700 font-semibold text-xs rounded-2xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" />
              <span>รีเซ็ต</span>
            </button>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
            <span>ความพร้อมปัจจุบัน</span>
            <span className="tabular-nums font-mono">
              {completedCount} จาก {totalCount} ข้อ ({percent}%)
            </span>
          </div>
          <div className="w-full h-2.5 bg-emerald-950/35 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-200 rounded-full"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Prototype 2-Column Checklist Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visibleItems.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-pressed={isChecked}
              className={`text-left p-5 rounded-3xl border transition-colors flex items-start justify-between gap-3 cursor-pointer shadow-2xs ${
                isChecked
                  ? 'bg-emerald-50/70 border-emerald-300'
                  : 'bg-white border-slate-200 hover:border-emerald-200'
              }`}
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <span
                  className={`mt-0.5 w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                    isChecked
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-white border-slate-300 text-transparent'
                  }`}
                >
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </span>
                <div className="min-w-0">
                  <h3
                    className={`font-semibold text-sm leading-snug ${
                      isChecked
                        ? 'text-emerald-950 line-through decoration-emerald-500/60'
                        : 'text-slate-900'
                    }`}
                  >
                    {item.label}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>

              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-semibold shrink-0 whitespace-nowrap">
                {item.category}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
