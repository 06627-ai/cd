import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { GradeLevel } from '../data/rulesData';

interface UniformDiagramProps {
  gender: 'male' | 'female';
  level: GradeLevel;
}

interface Hotspot {
  id: string;
  label: string;
  title: string;
  desc: string;
  yPercent: number;
  xPercent: number;
}

const MALE_HOTSPOTS: Hotspot[] = [
  {
    id: 'hair',
    label: 'ทรงผม',
    title: 'ทรงผมรองทรงสุภาพ',
    desc: 'ด้านข้างไม่แทงใบหู ด้านบนไม่ยาวปรกหน้าผาก งดไว้จอน หนวดเครา และไม่ทำสีผม',
    yPercent: 14,
    xPercent: 50,
  },
  {
    id: 'shirt',
    label: 'เข็ม & ชื่อ',
    title: 'เสื้อเชิ้ตขาวปักชื่อ & เข็มมงกุฎ',
    desc: 'ติดเข็มพระมหาพิชัยมงกุฎสีน้ำเงินด้านขวาเหนือชื่อ-นามสกุล ปักชื่อสีน้ำเงินเข้ม ติดกระดุมครบ',
    yPercent: 34,
    xPercent: 50,
  },
  {
    id: 'belt',
    label: 'เข็มขัด',
    title: 'เข็มขัดหนังดำหัวตราโรงเรียน',
    desc: 'สอดชายเสื้อเข้าในกางเกงให้เรียบร้อย ร้อยเข็มขัดผ่านหูกางเกงครบทุกหู เปิดให้เห็นหัวเข็มขัด',
    yPercent: 50,
    xPercent: 50,
  },
  {
    id: 'pants',
    label: 'กางเกง 2 จีบ',
    title: 'กางเกงสีกรมท่า จีบหน้า 2 จีบ',
    desc: 'สวมระดับเอว ความยาวระดับครึ่งเข่า ขาตรงไม่บาน มีกระเป๋าตรงด้านข้าง 2 ข้าง ไม่มีกระเป๋าหลัง',
    yPercent: 64,
    xPercent: 50,
  },
  {
    id: 'shoes',
    label: 'ถุงเท้าดึงตึง',
    title: 'ถุงเท้าขาวดึงตึง & รองเท้าหนังดำ',
    desc: 'ถุงเท้าสีขาวชนิดยาวครึ่งน่อง ดึงตึงไม่ต้องพับขอบ ห้ามม้วนถุงเท้า รองเท้าหนังดำขัดมันผูกเชือก',
    yPercent: 86,
    xPercent: 50,
  },
];

const getFemaleHotspots = (level: GradeLevel): Hotspot[] => [
  {
    id: 'hair',
    label: 'ทรงผม & โบว์',
    title: 'ทรงผมสั้นสุภาพ หรือรวบตึงผูกโบว์',
    desc: 'ผมสั้นระดับติ่งหูถึงไม่เกินปกเสื้อ หรือรวบผมยาวให้เรียบร้อยผูกโบว์สีขาว/กรมท่า/ดำ',
    yPercent: 14,
    xPercent: 50,
  },
  {
    id: 'shirt',
    label: level === 'junior' ? 'คอบัว & คอซอง' : 'ปกแหลม & เข็ม',
    title: level === 'junior' ? 'เสื้อคอบัวผูกคอซอง (ม.ต้น)' : 'เสื้อเชิ้ตปกแหลมติดเข็ม (ม.ปลาย)',
    desc:
      level === 'junior'
        ? 'เสื้อนักเรียนคอบัวผูกคอซองสีกรมท่า สวมเสื้อซับในขาว ปักชื่อสีน้ำเงินเข้ม'
        : 'เสื้อเชิ้ตปกแหลมสีขาว ติดเข็มโรงเรียนที่อกซ้าย สวมเสื้อซับในขาว ปักชื่อสีน้ำเงินเข้ม',
    yPercent: 34,
    xPercent: 50,
  },
  {
    id: 'skirt',
    label: 'กระโปรงคลุมเข่า',
    title: 'กระโปรงสีกรมท่าจีบรอบตัว',
    desc:
      level === 'junior'
        ? 'จีบรอบตัวรีดกลีบคมชัด ความยาวคลุมเข่าพอดี ไม่พับขอบกระโปรง'
        : 'จีบรอบตัวความยาวคลุมเข่า คาดเข็มขัดหนังสีดำหัวตราโรงเรียนทับขอบกระโปรง',
    yPercent: 59,
    xPercent: 50,
  },
  {
    id: 'shoes',
    label: 'ถุงเท้า & รองเท้า',
    title: 'ถุงเท้าขาวพับ & รองเท้าหนังดำมีสายรัด',
    desc: 'ถุงเท้าสีขาวเรียบพับขอบ 1 ทบเหนือตาตุ่ม รองเท้านักเรียนหญิงหนังดำหุ้มส้นมีสายรัด',
    yPercent: 86,
    xPercent: 50,
  },
];

export const UniformDiagram: React.FC<UniformDiagramProps> = ({
  gender,
  level,
}) => {
  const hotspots = gender === 'male' ? MALE_HOTSPOTS : getFemaleHotspots(level);
  const [selectedId, setSelectedId] = useState<string>(hotspots[1].id);
  const activeSpot = hotspots.find((h) => h.id === selectedId) ?? hotspots[0];

  return (
    <div className="bg-white border border-sky-200 rounded-3xl p-6 sm:p-7 shadow-2xs relative">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
        <div className="text-center sm:text-left mx-auto sm:mx-0">
          <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            {gender === 'male'
              ? 'เครื่องแบบนักเรียนชาย (ภาคผนวก หน้า ๖๓)'
              : `เครื่องแบบนักเรียนหญิง (${level === 'junior' ? 'ม.ต้น' : 'ม.ปลาย'})`}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            {gender === 'male'
              ? 'เสื้อเชิ้ตขาว · เข็มมงกุฎน้ำเงิน · กางเกงกรมท่าจีบหน้า · ถุงเท้าดึงตึง'
              : 'เสื้อนักเรียนขาว · กระโปรงกรมท่าคลุมเข่า · ถุงเท้าขาวพับ · รองเท้าหนังดำมีสายรัด'}
          </p>
        </div>

        <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold self-center shrink-0">
          ภาคผนวก หน้า ๖๓
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Prototype Dashed Pink Frame Illustration */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="relative w-full max-w-[300px] border-2 border-dashed border-pink-200 bg-gradient-to-b from-slate-50/70 to-pink-50/30 rounded-3xl p-5 flex items-center justify-center">
            {gender === 'male' ? (
              <svg
                viewBox="0 0 220 340"
                className="w-full h-auto max-h-[320px]"
                role="img"
                aria-label="แผนภาพเครื่องแบบนักเรียนชาย"
              >
                <circle cx="110" cy="48" r="24" fill="#FDE6C4" stroke="#1E293B" strokeWidth="2.5" />
                <path d="M86 42 C86 24, 134 24, 134 42 C128 33, 92 33, 86 42 Z" fill="#1E293B" />
                <circle cx="102" cy="48" r="2.2" fill="#1E293B" />
                <circle cx="118" cy="48" r="2.2" fill="#1E293B" />
                <path d="M104 56 Q110 60 116 56" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
                <rect x="102" y="71" width="16" height="12" fill="#FDE6C4" />
                <path
                  d="M66 86 L94 80 L110 92 L126 80 L154 86 L168 134 L148 140 L144 120 L144 176 L76 176 L76 120 L72 140 L52 134 Z"
                  fill="#FFFFFF"
                  stroke="#1E293B"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <polygon points="94,80 110,94 102,102 88,88" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2" />
                <polygon points="126,80 110,94 118,102 132,88" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2" />
                <rect x="118" y="114" width="18" height="20" rx="2" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
                <circle cx="92" cy="100" r="4" fill="#2563EB" />
                <line x1="82" y1="108" x2="103" y2="108" stroke="#1E3A8A" strokeWidth="2.5" strokeLinecap="round" />
                <rect x="122" y="124" width="14" height="18" rx="2" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
                <rect x="76" y="170" width="68" height="11" fill="#0F172A" />
                <rect x="103" y="169" width="14" height="13" rx="2" fill="#FACC15" stroke="#475569" strokeWidth="1.5" />
                <path
                  d="M76 181 L144 181 L149 242 L114 242 L110 212 L106 242 L71 242 Z"
                  fill="#1E293B"
                  stroke="#0F172A"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <line x1="90" y1="184" x2="88" y2="210" stroke="#475569" strokeWidth="1.5" />
                <line x1="130" y1="184" x2="132" y2="210" stroke="#475569" strokeWidth="1.5" />
                <rect x="81" y="242" width="18" height="26" fill="#FDE6C4" />
                <rect x="121" y="242" width="18" height="26" fill="#FDE6C4" />
                <rect x="81" y="268" width="18" height="30" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
                <rect x="121" y="268" width="18" height="30" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
                <path d="M74 298 L101 298 L103 312 L71 312 Q71 302 74 298 Z" fill="#0F172A" />
                <path d="M119 298 L146 298 Q149 302 149 312 L117 312 Z" fill="#0F172A" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 220 340"
                className="w-full h-auto max-h-[320px]"
                role="img"
                aria-label="แผนภาพเครื่องแบบนักเรียนหญิง"
              >
                <path d="M84 44 C78 60, 82 78, 90 82 L130 82 C138 78, 142 60, 136 44 Z" fill="#1E293B" />
                <path d="M98 24 L110 30 L122 24 L120 34 L100 34 Z" fill="#2563EB" />
                <circle cx="110" cy="48" r="23" fill="#FDE6C4" stroke="#1E293B" strokeWidth="2.5" />
                <path d="M87 42 C90 25, 130 25, 133 42 C124 34, 96 34, 87 42 Z" fill="#1E293B" />
                <circle cx="102" cy="49" r="2.2" fill="#1E293B" />
                <circle cx="118" cy="49" r="2.2" fill="#1E293B" />
                <path d="M104 57 Q110 61 116 57" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
                <rect x="102" y="70" width="16" height="12" fill="#FDE6C4" />
                <path
                  d="M68 86 L95 80 L110 92 L125 80 L152 86 L166 132 L147 138 L143 118 L142 172 L78 172 L77 118 L73 138 L54 132 Z"
                  fill="#FFFFFF"
                  stroke="#1E293B"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                {level === 'junior' ? (
                  <>
                    <path d="M94 80 Q100 94 110 92 Q120 94 126 80" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2" />
                    <polygon points="103,92 117,92 114,114 110,118 106,114" fill="#1E3A8A" />
                  </>
                ) : (
                  <>
                    <polygon points="94,80 110,94 102,102 88,88" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2" />
                    <polygon points="126,80 110,94 118,102 132,88" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2" />
                    <circle cx="127" cy="107" r="4" fill="#EC4899" />
                  </>
                )}
                <line x1="84" y1="108" x2="100" y2="108" stroke="#1E3A8A" strokeWidth="2.5" strokeLinecap="round" />
                <rect x="122" y="122" width="14" height="18" rx="2" fill="#FFF1F2" stroke="#EC4899" strokeWidth="1.5" />
                {level === 'senior' && (
                  <>
                    <rect x="78" y="166" width="64" height="9" fill="#0F172A" />
                    <rect x="104" y="165" width="12" height="11" rx="2" fill="#FACC15" stroke="#475569" strokeWidth="1.5" />
                  </>
                )}
                <path d="M78 174 L142 174 L156 258 L64 258 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
                <line x1="92" y1="176" x2="86" y2="256" stroke="#475569" strokeWidth="1.5" />
                <line x1="110" y1="176" x2="110" y2="256" stroke="#475569" strokeWidth="1.5" />
                <line x1="128" y1="176" x2="134" y2="256" stroke="#475569" strokeWidth="1.5" />
                <rect x="84" y="258" width="16" height="24" fill="#FDE6C4" />
                <rect x="120" y="258" width="16" height="24" fill="#FDE6C4" />
                <rect x="84" y="282" width="16" height="17" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
                <rect x="120" y="282" width="16" height="17" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
                <path d="M78 299 L102 299 L103 312 L75 312 Q75 303 78 299 Z" fill="#0F172A" />
                <path d="M118 299 L142 299 Q145 303 145 312 L117 312 Z" fill="#0F172A" />
              </svg>
            )}

            {hotspots.map((spot) => {
              const isSelected = activeSpot.id === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedId(spot.id)}
                  style={{ top: `${spot.yPercent}%`, left: `${spot.xPercent}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 text-[11px] font-bold rounded-full border transition-all cursor-pointer whitespace-nowrap shadow-xs ${
                    isSelected
                      ? gender === 'male'
                        ? 'bg-blue-600 text-white border-blue-700 scale-105'
                        : 'bg-pink-600 text-white border-pink-700 scale-105'
                      : 'bg-white/95 text-slate-800 border-slate-200 hover:border-pink-300'
                  }`}
                >
                  {spot.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Clickable Breakdown */}
        <div className="lg:col-span-6 space-y-3">
          <div className="bg-pink-50/70 border border-pink-200 rounded-2xl p-5">
            <p className="text-xs font-bold text-pink-600 mb-1">
              รายละเอียด · {activeSpot.label}
            </p>
            <h4 className="font-display text-base font-bold text-slate-900">
              {activeSpot.title}
            </h4>
            <p className="text-sm text-slate-700 mt-1 leading-relaxed">
              {activeSpot.desc}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {hotspots.map((spot) => {
              const isSelected = activeSpot.id === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedId(spot.id)}
                  className={`text-left p-3 rounded-2xl border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                    isSelected
                      ? 'bg-sky-50 border-sky-300 text-slate-900'
                      : 'bg-slate-50/70 border-slate-200 hover:bg-white text-slate-700'
                  }`}
                >
                  <span className="text-xs font-semibold truncate">
                    {spot.label}
                  </span>
                  {isSelected && (
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
