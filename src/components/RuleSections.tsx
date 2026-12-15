import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Ban,
  Briefcase,
  CheckCircle2,
  Clock,
  CreditCard,
  Glasses,
  Scissors,
  ShieldAlert,
  Smartphone,
  Sparkles,
  UserCheck,
  Watch,
} from 'lucide-react';
import {
  ASSEMBLY_RULES,
  MOBILE_COMPARISON_RULES,
  MOBILE_CONSEQUENCES,
  PARENT_DRESS_RULES,
  PARENT_VISIT_PROTOCOLS,
  PROHIBITED_ITEMS,
  REQUIRED_ITEMS,
  UNIFORM_ITEMS,
  type AudienceRole,
  type CategoryId,
  type GradeLevel,
  type SchoolRuleRecord,
  type SearchableRuleItem,
} from '../data/rulesData';
import { UniformDiagram } from './UniformDiagram';

function CustomSyncedRulesBlock({
  category,
  firestoreRules,
}: {
  category: SchoolRuleRecord['category'];
  firestoreRules: SchoolRuleRecord[];
}) {
  const customForCat = firestoreRules.filter((r) => r.category === category);
  if (customForCat.length === 0) return null;

  return (
    <div className="bg-gradient-to-br from-pink-50/80 via-amber-50/60 to-sky-50/80 border border-pink-200 rounded-3xl p-6 space-y-4">
      <div className="flex items-center gap-2 text-sm font-bold text-pink-600">
        <Sparkles className="w-4 h-4 shrink-0" />
        <span>อัปเดตล่าสุดจากคุณครู / ผู้ดูแลระบบ</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {customForCat.map((rule) => (
          <article
            key={rule.id}
            className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col shadow-2xs"
          >
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 font-semibold">
                {rule.badge}
              </span>
              {rule.updatedByName && <span>โดย {rule.updatedByName}</span>}
            </div>
            <h3 className="text-base font-bold text-slate-900">{rule.title}</h3>
            <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
              {rule.summary}
            </p>
            {rule.points.length > 0 && (
              <ul className="space-y-2 mt-3 pt-3 border-t border-slate-100">
                {rule.points.map((pt, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    {rule.statusTag === 'prohibited' ? (
                      <Ban className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    )}
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

/* 1. การเข้าแถว (ก่อน 07.45 น.) */
export const AssemblySection: React.FC<{ firestoreRules: SchoolRuleRecord[] }> = ({
  firestoreRules,
}) => {
  const customMap = new Map(firestoreRules.map((r) => [r.id, r]));
  const extraRules = firestoreRules.filter(
    (r) =>
      r.category === 'assembly' &&
      !ASSEMBLY_RULES.some((def) => def.id === r.id)
  );

  return (
    <div className="space-y-6">
      <div className="bg-white border-2 border-pink-200 rounded-3xl p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-pink-500 text-white text-xs font-bold">
                หมวดเข้าแถว
              </span>
              <h2 className="font-display text-xl font-bold text-slate-900">
                ต่อแถวเข้าโรงเรียนก่อนเวลา 07.45 น.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              สแกนบัตรประจำตัวนักเรียน และเตรียมความพร้อมหน้าเสาธงก่อน 07.45 น. ทุกวัน
            </p>
          </div>
        </div>
        <div className="px-4 py-2 rounded-2xl bg-gradient-to-r from-pink-500 to-orange-500 text-white font-mono tabular-nums font-bold text-sm shrink-0 self-start sm:self-center">
          ก่อน 07.45 น.
        </div>
      </div>

      <div className="space-y-4">
        {ASSEMBLY_RULES.map((rule, index) => {
          const override = customMap.get(rule.id);
          const title = override ? override.title : rule.title;
          const summary = override ? override.summary : rule.summary;
          const timeBadge = override ? override.badge : rule.time;
          const points = override ? override.points : rule.points;

          return (
            <article
              key={rule.id}
              className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-2xs"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <span className="w-8 h-8 rounded-full bg-pink-100 text-pink-700 font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
                      {title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-0.5">{summary}</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold shrink-0">
                  {timeBadge}
                </span>
              </div>

              <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2 pl-11">
                {points.map((pt, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      {extraRules.length > 0 && (
        <CustomSyncedRulesBlock category="assembly" firestoreRules={extraRules} />
      )}
    </div>
  );
};

/* 2. เครื่องแบบนักเรียน (Prototype Screenshot 1 Layout) */
export const UniformSection: React.FC<{
  audience: AudienceRole;
  gradeLevel: GradeLevel;
  onAudienceChange: (r: AudienceRole) => void;
  firestoreRules: SchoolRuleRecord[];
}> = ({ audience, gradeLevel, onAudienceChange, firestoreRules }) => {
  const [subTab, setSubTab] = useState<'royal' | 'pe' | 'scout'>('royal');
  const effectiveGender = audience === 'female' ? 'female' : 'male';
  const customMap = new Map(firestoreRules.map((r) => [r.id, r]));

  const items = UNIFORM_ITEMS[subTab].filter((item) => {
    const matchGender = item.gender === 'both' || item.gender === effectiveGender;
    const matchLevel = item.level === 'both' || item.level === gradeLevel;
    return matchGender && matchLevel;
  });

  const extraUniformRules = firestoreRules.filter(
    (r) =>
      r.category === 'uniform' &&
      !Object.entries(UNIFORM_ITEMS).some(([tab, list]) =>
        list.some((u) => `${tab}-${u.id}` === r.id)
      )
  );

  return (
    <div className="space-y-5">
      {/* Prototype Sub-tab Pill Box with Pink Border */}
      <div className="bg-white border-2 border-pink-200 rounded-3xl p-3 shadow-2xs">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSubTab('royal')}
            className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              subTab === 'royal'
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            👑 เครื่องแบบพระราชทาน
          </button>
          <button
            type="button"
            onClick={() => setSubTab('pe')}
            className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              subTab === 'pe'
                ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            🏃 เครื่องแบบพลศึกษา
          </button>
          <button
            type="button"
            onClick={() => setSubTab('scout')}
            className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              subTab === 'scout'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            ⚜️ ลูกเสือ &amp; นศท. (รด.)
          </button>
        </div>
        <p className="text-[11px] text-slate-500 mt-2 px-2">
          ● ๑.๑ เครื่องแบบนักเรียนโรงเรียนจิตรลดา
        </p>
      </div>

      {/* Prototype Soft Pink Header Banner + ชาย/หญิง toggle */}
      <div className="bg-pink-50/70 border border-pink-200 rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-pink-500 text-white text-[11px] font-bold">
              ข้อ ๑.๑
            </span>
            <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
              เครื่องแบบพระราชทาน ห้ามดัดแปลง
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            นักเรียนทุกคนต้องแต่งให้ถูกต้องตรงตามรูปลักษณ์ และสีที่กำหนดไว้อย่างครบถ้วน ห้ามดัดแปลง (ภาคผนวก หน้า ๖๓ – ๖๔)
          </p>
        </div>

        <div className="inline-flex items-center p-1 bg-white border border-slate-200 rounded-2xl shrink-0 self-start sm:self-center">
          <button
            type="button"
            onClick={() => onAudienceChange('male')}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl cursor-pointer transition-colors ${
              effectiveGender === 'male'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            ดูชุด นร.ชาย
          </button>
          <button
            type="button"
            onClick={() => onAudienceChange('female')}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl cursor-pointer transition-colors ${
              effectiveGender === 'female'
                ? 'bg-pink-600 text-white'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            ดูชุด นร.หญิง
          </button>
        </div>
      </div>

      {subTab === 'royal' && (
        <UniformDiagram gender={effectiveGender} level={gradeLevel} />
      )}

      {/* Prototype Numbered Cards (1 เสื้อเชิ้ต, 2 กางเกง, 3 เข็มขัด, 4 ถุงเท้า) */}
      <div className="space-y-4">
        {items.map((item) => {
          const override = customMap.get(`${subTab}-${item.id}`);
          const title = override ? override.title : item.title;
          const subtitle = override ? override.summary : item.subtitle;
          const badge = override ? override.badge : item.badge;
          const checks = override ? override.points : item.checks;

          return (
            <article
              key={item.id}
              className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-2xs"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <span className="w-8 h-8 rounded-full bg-pink-100 text-pink-600 font-bold text-sm flex items-center justify-center shrink-0">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
                      {title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">
                      {subtitle}
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold shrink-0">
                  {badge}
                </span>
              </div>

              <ul className="mt-4 pt-3.5 border-t border-slate-100 space-y-2 pl-11">
                {checks.map((c, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      {extraUniformRules.length > 0 && (
        <CustomSyncedRulesBlock category="uniform" firestoreRules={extraUniformRules} />
      )}
    </div>
  );
};

/* 3. ทรงผม & เครื่องประดับ (Prototype Screenshot 1 Right Layout) */
export const HairAndAccessoriesSection: React.FC<{
  audience: AudienceRole;
  onAudienceChange: (r: AudienceRole) => void;
}> = ({ audience, onAudienceChange }) => {
  const effectiveGender = audience === 'female' ? 'female' : 'male';
  const hairStyles = UNIFORM_ITEMS.hair.filter(
    (h) => h.gender === effectiveGender
  );

  return (
    <div className="space-y-6">
      {/* Emerald Bordered Hair Header */}
      <div className="bg-white border-2 border-emerald-400 rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-2xs">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <Scissors className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-bold">
                ข้อ ๑.๒
              </span>
              <h2 className="font-display text-lg font-bold text-slate-900">
                ระเบียบทรงผมนักเรียนจิตรลดา
              </h2>
            </div>
            <p className="text-xs text-slate-600 mt-0.5">
              บุคลิกภาพสุภาพ เรียบร้อย ตามแบบฉบับนักเรียนจิตรลดา
            </p>
          </div>
        </div>

        <div className="inline-flex items-center p-1 bg-slate-100 rounded-2xl shrink-0 self-start sm:self-center">
          <button
            type="button"
            onClick={() => onAudienceChange('male')}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl cursor-pointer transition-colors ${
              effectiveGender === 'male'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-white'
            }`}
          >
            ทรงผม นร.ชาย
          </button>
          <button
            type="button"
            onClick={() => onAudienceChange('female')}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl cursor-pointer transition-colors ${
              effectiveGender === 'female'
                ? 'bg-amber-300 text-slate-950'
                : 'text-slate-600 hover:bg-white'
            }`}
          >
            ทรงผม นร.หญิง
          </button>
        </div>
      </div>

      {/* 2 Side-by-Side Hair Style Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {hairStyles.map((style) => (
          <div
            key={style.id}
            className="bg-white border border-slate-200 rounded-3xl p-6 shadow-2xs"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 text-[11px] font-bold">
                {style.badge}
              </span>
              <Scissors className="w-4 h-4 text-slate-400" />
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              {style.title}
            </h3>
            <div className="mt-3 bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm text-slate-700">
              {style.checks[0]}
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{style.checks[1] || style.subtitle}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Soft Pink Prohibition Box */}
      <div className="bg-rose-50/70 border border-rose-200 rounded-3xl p-5 sm:p-6">
        <div className="flex items-center gap-2 text-rose-800 font-bold text-sm mb-3">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>
            ข้อห้ามเกี่ยวกับทรงผม{effectiveGender === 'male' ? 'นักเรียนชาย' : 'นักเรียนหญิง'} :
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-rose-900">
          {effectiveGender === 'male' ? (
            <>
              <div className="flex items-center gap-2">
                <Ban className="w-4 h-4 text-rose-600 shrink-0" />
                <span>ไม่ไว้จอน และหนวดเครา</span>
              </div>
              <div className="flex items-center gap-2">
                <Ban className="w-4 h-4 text-rose-600 shrink-0" />
                <span>ไม่ทำสีผม</span>
              </div>
              <div className="flex items-center gap-2">
                <Ban className="w-4 h-4 text-rose-600 shrink-0" />
                <span>ไม่ตกแต่งจัดทรงผมด้วยวัสดุต่าง ๆ (เจล มูส สเปรย์)</span>
              </div>
              <div className="flex items-center gap-2">
                <Ban className="w-4 h-4 text-rose-600 shrink-0" />
                <span>ไม่แต่งทรงผมในรูปแบบที่โรงเรียนไม่อนุญาต</span>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <Ban className="w-4 h-4 text-rose-600 shrink-0" />
                <span>ไม่ย้อมสีผม กัดสี หรือทำไฮไลท์</span>
              </div>
              <div className="flex items-center gap-2">
                <Ban className="w-4 h-4 text-rose-600 shrink-0" />
                <span>ไม่ดัดลอนหรือซอยสไลซ์ผิดระเบียบ</span>
              </div>
              <div className="flex items-center gap-2">
                <Ban className="w-4 h-4 text-rose-600 shrink-0" />
                <span>ไม่ปล่อยผมยาวรุงรัง (ต้องรวบผูกโบว์เรียบร้อย)</span>
              </div>
              <div className="flex items-center gap-2">
                <Ban className="w-4 h-4 text-rose-600 shrink-0" />
                <span>ไม่ใช้กิ๊บหรือโบว์สีฉูดฉาดผิดระเบียบ</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Amber Bordered Accessories Card (ข้อ ๑.๓) */}
      <div className="bg-white border-2 border-amber-400 rounded-3xl p-5 flex items-center gap-3.5 shadow-2xs">
        <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
          <Watch className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[11px] font-bold">
              ข้อ ๑.๓
            </span>
            <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
              ระเบียบเครื่องประดับ นาฬิกา แว่นตา และสร้อยพระ
            </h3>
          </div>
          <p className="text-xs text-slate-600 mt-0.5">
            ข้อกำหนดสิ่งที่อนุญาตและไม่อนุญาตนำมาสวมใส่
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <Watch className="w-5 h-5 text-slate-700" />
            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold">
              ระเบียบ ๑.๓.๑
            </span>
          </div>
          <h4 className="font-bold text-slate-900">นาฬิกาข้อมือ</h4>
          <p className="text-sm text-slate-600 mt-1.5">
            ใช้แบบเข็มหรือดิจิทัลพื้นฐานสีสุภาพ ห้ามสวมสมาร์ทวอทช์ที่เชื่อมต่อแอปหรือโทรได้ในห้องเรียน
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <Glasses className="w-5 h-5 text-sky-600" />
            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold">
              ระเบียบ ๑.๓.๒
            </span>
          </div>
          <h4 className="font-bold text-slate-900">แว่นตา &amp; คอนแทคเลนส์</h4>
          <p className="text-sm text-slate-600 mt-1.5">
            กรอบแว่นสายตาสีสุภาพ (ดำ น้ำตาล ทอง เงิน กรมท่า) คอนแทคเลนส์ต้องเป็นแบบใสไม่มีสีเท่านั้น
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <Sparkles className="w-5 h-5 text-amber-600" />
            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold">
              ระเบียบ ๑.๓.๓
            </span>
          </div>
          <h4 className="font-bold text-slate-900">เครื่องประดับ &amp; สร้อยคอ</h4>
          <p className="text-sm text-slate-600 mt-1.5">
            งดสวมต่างหู แหวน กำไล สร้อยข้อมือ อนุญาตเฉพาะสร้อยพระที่สวมซ่อนไว้ในเสื้ออย่างสุภาพ
          </p>
        </div>
      </div>
    </div>
  );
};

/* 4. ของใช้ & อุปกรณ์ (Prototype Screenshot 2 Left Layout) */
export const GearSection: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white border-2 border-amber-400 rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-2xs">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[11px] font-bold">
                หมวด ๒
              </span>
              <h2 className="font-display text-lg font-bold text-slate-900">
                อุปกรณ์การเรียนและของใช้ประจำตัว
              </h2>
            </div>
            <p className="text-xs text-slate-600 mt-0.5">
              ข้อกำหนดสำคัญสำหรับสิ่งของที่ต้องนำมา และสิ่งที่อนุญาตให้นำมาโรงเรียน
            </p>
          </div>
        </div>

        <span className="px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold shrink-0 self-start sm:self-center">
          เขตพระราชฐานเคร่งครัด
        </span>
      </div>

      {/* Prototype Dark Navy Student ID Card Hero */}
      <div className="bg-[#0F1E4A] text-white rounded-3xl p-6 sm:p-7 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-0.5 rounded-full bg-amber-400 text-slate-950 text-xs font-bold">
                กฎข้อ ๒.๑ · สำคัญที่สุด
              </span>
              <span className="text-xs text-sky-200">ต้องพกติดตัวตลอดเวลา</span>
            </div>
            <h3 className="font-display text-2xl font-bold">
              {REQUIRED_ITEMS[0].title}
            </h3>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              นักเรียนต้องมีบัตรประจำตัวนักเรียน โดยจะใช้เพื่อ{' '}
              <span className="text-amber-300 font-semibold">
                แสดงตนตลอดเวลาที่อยู่ในโรงเรียน และใช้เช็กเวลาเรียน
              </span>{' '}
              รวมทั้งใช้แสดงในการ{' '}
              <span className="text-amber-300 font-semibold">
                เข้าสอบกลางภาคและปลายภาคเรียน
              </span>
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white text-slate-900 rounded-2xl p-4 shadow-md">
              <div className="flex items-center justify-between text-xs font-bold border-b border-slate-100 pb-2 mb-3">
                <span className="text-blue-900">โรงเรียนจิตรลดา</span>
                <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px]">
                  STUDENT
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-14 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                  <CreditCard className="w-6 h-6 text-slate-500" />
                </div>
                <div>
                  <p className="font-bold text-sm">นักเรียนจิตรลดา</p>
                  <p className="text-xs text-slate-500 font-mono">
                    รหัสประจำตัว: CD-XXXX
                  </p>
                  <p className="text-[11px] font-semibold text-emerald-700 mt-0.5">
                    ✓ ยืนยันตัวตนนักเรียน
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5 pt-4 border-t border-white/10">
          <div className="px-4 py-2.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-xs font-semibold text-rose-200">
            ⊗ หากไม่มีบัตร จะไม่อนุญาตให้เข้าสอบ
          </div>
          <div className="px-4 py-2.5 rounded-xl bg-amber-950/50 border border-amber-400/40 text-xs font-semibold text-amber-200">
            ⚠ ห้ามใช้บัตรของผู้อื่นทุกกรณี
          </div>
        </div>
      </div>

      {/* 2x2 Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {REQUIRED_ITEMS.slice(1).map((item) => (
          <article
            key={item.id}
            className="bg-white border border-slate-200 rounded-3xl p-6 shadow-2xs"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 text-xs font-bold">
                {item.codeLabel}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[11px] font-semibold">
                {item.tag}
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              {item.title}
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              {item.description}
            </p>
            <p className="text-xs text-slate-500 mt-3 pt-3 border-t border-slate-100">
              {item.note}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
};

/* 5. ข้อห้ามสำคัญ (Prototype Screenshot 2 Middle Layout) */
export const ProhibitedItemsSection: React.FC<{
  firestoreRules: SchoolRuleRecord[];
}> = ({ firestoreRules }) => {
  const customMap = new Map(firestoreRules.map((r) => [r.id, r]));
  const extraProhibited = firestoreRules.filter(
    (r) =>
      r.category === 'prohibited' &&
      !REQUIRED_ITEMS.some((q) => q.id === r.id) &&
      !PROHIBITED_ITEMS.some((p) => p.id === r.id)
  );

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-rose-600 text-white rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-xs font-bold">
                หมวด ๓
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-bold">
                ข้อห้ามเด็ดขาด: สิ่งของที่ไม่สามารถนำเข้าเรียนได้
              </h2>
            </div>
            <p className="text-pink-100 text-xs sm:text-sm mt-1">
              ห้ามนำเครื่องดื่มมึนเมา อาวุธ สิ่งของมีคมทั้งหลาย และบุหรี่ไฟฟ้าเข้ามาในเขตโรงเรียนโดยเด็ดขาด
            </p>
          </div>
        </div>
        <span className="px-3.5 py-1.5 rounded-full bg-white/15 text-xs font-bold shrink-0 self-start sm:self-center">
          มีผลบังคับใช้ทุกระดับชั้น
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {PROHIBITED_ITEMS.map((item) => {
          const override = customMap.get(item.id);
          const title = override ? override.title : item.title;
          const desc = override ? override.summary : item.description;
          const tag = override ? override.badge : item.tag;
          const note =
            override && override.points[0] ? override.points[0] : item.note;

          return (
            <article
              key={item.id}
              className="bg-white border border-rose-200 rounded-3xl p-6 shadow-2xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="w-7 h-7 rounded-full bg-pink-100 text-pink-600 text-xs font-bold flex items-center justify-center">
                    {item.codeLabel}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold">
                    {tag}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {title}
                </h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {desc}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-rose-50 flex items-center gap-1.5 text-xs font-bold text-rose-600">
                <Ban className="w-3.5 h-3.5 shrink-0" />
                <span>{note}</span>
              </div>
            </article>
          );
        })}
      </div>

      {extraProhibited.length > 0 && (
        <CustomSyncedRulesBlock
          category="prohibited"
          firestoreRules={extraProhibited}
        />
      )}
    </div>
  );
};

/* 6. แต่งกายผู้ปกครอง */
export const ParentDressSection: React.FC<{ firestoreRules: SchoolRuleRecord[] }> = ({
  firestoreRules,
}) => {
  const customMap = new Map(firestoreRules.map((r) => [r.id, r]));
  const allowed = PARENT_DRESS_RULES.filter((r) => r.type === 'allowed');
  const prohibited = PARENT_DRESS_RULES.filter((r) => r.type === 'prohibited');
  const extraParentRules = firestoreRules.filter(
    (r) =>
      r.category === 'parent' &&
      !PARENT_DRESS_RULES.some((def) => def.id === r.id)
  );

  return (
    <div className="space-y-6">
      <div className="bg-white border-2 border-orange-300 rounded-3xl p-6 shadow-2xs">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2.5 py-0.5 rounded-full bg-orange-500 text-white text-xs font-bold">
            หมวดผู้ปกครอง
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            กฎการแต่งกายผู้ปกครอง (ผปค)
          </h2>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">
          <strong>ผู้ปกครองชาย:</strong> ใส่เสื้อสีสุภาพ + กางเกงขายาว (ห้ามยีนส์) + ห้ามใส่รองเท้าแตะ ·{' '}
          <strong>ผู้ปกครองหญิง:</strong> ใส่ชุดสีสุภาพ งดการใส่กางเกง ใส่กระโปรงแทน + ห้ามใส่รองเท้าแตะ
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
          <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4">
            <p className="text-xs font-bold text-sky-800">ผู้ปกครองชาย (ผช)</p>
            <p className="font-semibold text-sm text-slate-900 mt-1">
              เสื้อสีสุภาพ + กางเกงขายาว (ห้ามยีนส์) + ไม่ใส่รองเท้าแตะ
            </p>
          </div>
          <div className="bg-pink-50 border border-pink-200 rounded-2xl p-4">
            <p className="text-xs font-bold text-pink-800">ผู้ปกครองหญิง (ผญ)</p>
            <p className="font-semibold text-sm text-slate-900 mt-1">
              ชุดสีสุภาพ + สวมกระโปรงแทน (งดใส่กางเกง) + ไม่ใส่รองเท้าแตะ
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white border border-emerald-200 rounded-3xl p-6 space-y-4 shadow-2xs">
          <div className="flex items-center gap-2 text-emerald-800 font-bold">
            <CheckCircle2 className="w-5 h-5" />
            <span>แต่งกายสุภาพที่อนุญาต</span>
          </div>
          {allowed.map((rule) => {
            const override = customMap.get(rule.id);
            const title = override ? override.title : rule.title;
            const desc = override ? override.summary : rule.description;
            const examples = override ? override.points : rule.examples;

            return (
              <div key={rule.id} className="bg-emerald-50/60 rounded-2xl p-4">
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                  {rule.genderTarget}
                </span>
                <h4 className="font-bold text-slate-900 mt-2 text-sm">{title}</h4>
                <p className="text-xs text-slate-600 mt-1 mb-2.5">{desc}</p>
                <ul className="space-y-1.5">
                  {examples.map((ex, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="bg-white border border-rose-200 rounded-3xl p-6 space-y-4 shadow-2xs">
          <div className="flex items-center gap-2 text-rose-800 font-bold">
            <Ban className="w-5 h-5" />
            <span>ข้อห้ามและสิ่งที่งดเว้น</span>
          </div>
          {prohibited.map((rule) => {
            const override = customMap.get(rule.id);
            const title = override ? override.title : rule.title;
            const desc = override ? override.summary : rule.description;
            const examples = override ? override.points : rule.examples;

            return (
              <div key={rule.id} className="bg-rose-50/60 rounded-2xl p-4">
                <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[11px] font-bold">
                  {rule.genderTarget}
                </span>
                <h4 className="font-bold text-slate-900 mt-2 text-sm">{title}</h4>
                <p className="text-xs text-slate-600 mt-1 mb-2.5">{desc}</p>
                <ul className="space-y-1.5">
                  {examples.map((ex, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <Ban className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-2xs">
        <div className="flex items-center gap-2 mb-4 font-bold text-slate-900">
          <UserCheck className="w-5 h-5 text-orange-600" />
          <span>ขั้นตอนการติดต่อและเข้าพบในโรงเรียน</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PARENT_VISIT_PROTOCOLS.map((p) => (
            <div key={p.step} className="bg-amber-50/50 border border-amber-200 rounded-2xl p-4">
              <p className="text-xs font-bold text-orange-700">ขั้นตอนที่ {p.step}</p>
              <h4 className="font-bold text-slate-900 mt-1 text-sm">{p.title}</h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                {p.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {extraParentRules.length > 0 && (
        <CustomSyncedRulesBlock category="parent" firestoreRules={extraParentRules} />
      )}
    </div>
  );
};

/* 7. กฎการใช้โทรศัพท์ในห้องเรียน (ม.ต้น vs ม.ปลาย) */
export const MobilePolicySection: React.FC<{
  gradeLevel: GradeLevel;
  onGradeLevelChange: (g: GradeLevel) => void;
  firestoreRules: SchoolRuleRecord[];
}> = ({ gradeLevel, onGradeLevelChange, firestoreRules }) => {
  const extraMobile = firestoreRules.filter(
    (r) =>
      r.category === 'mobile' &&
      !MOBILE_COMPARISON_RULES.some((_, i) => `mob-row-${i + 1}` === r.id)
  );

  return (
    <div className="space-y-6">
      <div className="bg-white border-2 border-sky-300 rounded-3xl p-6 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="px-2.5 py-0.5 rounded-full bg-sky-600 text-white text-xs font-bold">
              กฎการใช้โทรศัพท์
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-2">
              กฎการใช้มือถือในห้องเรียน (ม.ต้น และ ม.ปลาย)
            </h2>
          </div>

          <div className="inline-flex items-center p-1 bg-slate-100 rounded-2xl self-start shrink-0">
            <button
              type="button"
              onClick={() => onGradeLevelChange('junior')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl cursor-pointer transition-colors ${
                gradeLevel === 'junior'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600'
              }`}
            >
              ม.ต้น
            </button>
            <button
              type="button"
              onClick={() => onGradeLevelChange('senior')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl cursor-pointer transition-colors ${
                gradeLevel === 'senior'
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-600'
              }`}
            >
              ม.ปลาย
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
          <div
            className={`rounded-2xl p-5 border ${
              gradeLevel === 'junior'
                ? 'bg-emerald-50 border-emerald-300'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display font-bold text-slate-900">
                ม.ต้น (เก็บก่อนเข้าแถว)
              </h3>
              <Smartphone className="w-5 h-5 text-emerald-700" />
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              เก็บโทรศัพท์ให้เรียบร้อย <strong>ก่อนเข้าแถว (ก่อน 07.45 น.)</strong> แล้วไม่สามารถนำมาใช้ในคาบเรียนได้ หากยังไม่ได้รับอนุญาตจากคุณครู
            </p>
          </div>

          <div
            className={`rounded-2xl p-5 border ${
              gradeLevel === 'senior'
                ? 'bg-sky-50 border-sky-300'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display font-bold text-slate-900">
                ม.ปลาย (ไม่ต้องเก็บ แต่ห้ามรบกวน)
              </h3>
              <Smartphone className="w-5 h-5 text-sky-700" />
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong>ไม่จำเป็นต้องเก็บโทรศัพท์</strong> แต่ในคาบเรียนห้ามใช้โทรศัพท์รบกวนผู้อื่น เช่น ห้ามถ่ายภาพผู้อื่นโดยไม่ได้รับอนุญาต และห้ามเปิดเสียงดังรบกวนนักเรียนรอบข้าง
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {MOBILE_COMPARISON_RULES.map((row, idx) => (
          <div
            key={idx}
            className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-2xs"
          >
            <h3 className="font-display font-bold text-slate-900 mb-3">
              {idx + 1}. {row.topic}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-4">
                <p className="text-xs font-bold text-emerald-900 mb-1">ม.ต้น</p>
                <p className="text-sm text-slate-700">{row.juniorRule}</p>
              </div>
              <div className="bg-sky-50/60 border border-sky-200 rounded-2xl p-4">
                <p className="text-xs font-bold text-sky-900 mb-1">ม.ปลาย</p>
                <p className="text-sm text-slate-700">{row.seniorRule}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {extraMobile.length > 0 && (
        <CustomSyncedRulesBlock category="mobile" firestoreRules={extraMobile} />
      )}

      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-2xs">
        <h3 className="font-bold text-slate-900 mb-4">
          แนวทางดำเนินการเมื่อฝ่าฝืน และช่องทางติดต่อกรณีฉุกเฉิน
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MOBILE_CONSEQUENCES.map((c) => (
            <div key={c.step} className="bg-amber-50/50 border border-amber-200 rounded-2xl p-4">
              <p className="text-xs font-bold text-orange-700">{c.step}</p>
              <h4 className="font-bold text-slate-900 mt-1 text-sm">{c.title}</h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-1.5">{c.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* Search Results View */
export const SearchResultsSection: React.FC<{
  query: string;
  results: SearchableRuleItem[];
  onJumpToCategory: (cat: CategoryId) => void;
  onClearSearch: () => void;
}> = ({ query, results, onJumpToCategory, onClearSearch }) => {
  return (
    <div className="space-y-5">
      <div className="bg-white border border-amber-200 rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-amber-700">ผลการค้นหากฎ</p>
          <h2 className="font-display text-xl font-bold text-slate-900 mt-1">
            พบ {results.length} รายการสำหรับ “{query}”
          </h2>
        </div>
        <button
          type="button"
          onClick={onClearSearch}
          className="px-4 py-2 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-full cursor-pointer self-start sm:self-auto"
        >
          กลับสู่หมวดหมู่ปกติ
        </button>
      </div>

      {results.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center">
          <p className="text-base font-bold text-slate-900">
            ไม่พบระเบียบที่ตรงกับ “{query}”
          </p>
          <p className="text-sm text-slate-600 mt-1.5">
            ลองคำสั้นๆ เช่น 07.45, เสื้อเชิ้ต, กระโปรง, ยีนส์, มือถือ, บุหรี่ไฟฟ้า หรือ อาวุธ
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {results.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-slate-200 rounded-3xl p-5 flex flex-col"
            >
              <span className="text-xs font-bold text-pink-600">
                {item.categoryLabel}
              </span>
              <h3 className="text-base font-bold text-slate-900 mt-1">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 mt-1.5">{item.summary}</p>
              {item.details.length > 0 && (
                <ul className="mt-3 space-y-1 text-xs sm:text-sm text-slate-700">
                  {item.details.slice(0, 3).map((d, idx) => (
                    <li key={idx}>• {d}</li>
                  ))}
                </ul>
              )}
              <div className="mt-auto pt-3">
                <button
                  type="button"
                  onClick={() => {
                    onClearSearch();
                    onJumpToCategory(item.category);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-sky-800 cursor-pointer"
                >
                  <span>เปิดหมวด {item.categoryLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
