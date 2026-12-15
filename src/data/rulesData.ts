export type AudienceRole = 'male' | 'female' | 'parent';
export type GradeLevel = 'junior' | 'senior';

export type CategoryId =
  | 'uniform'
  | 'hair'
  | 'gear'
  | 'prohibited'
  | 'assembly'
  | 'parent'
  | 'mobile'
  | 'checklist'
  | 'quiz';

export type RuleCategoryId = Exclude<CategoryId, 'checklist' | 'quiz' | 'hair' | 'gear'>;

export interface SchoolRuleRecord {
  id: string;
  category: 'assembly' | 'uniform' | 'parent' | 'prohibited' | 'mobile';
  title: string;
  summary: string;
  points: string[];
  badge: string;
  gender: 'male' | 'female' | 'both';
  level: 'junior' | 'senior' | 'both';
  statusTag: 'allowed' | 'prohibited' | 'required' | 'conditional';
  order: number;
  updatedBy?: string;
  updatedByName?: string;
  isDefault?: boolean;
}

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
  subtitle: string;
  description: string;
  accentColor: string;
}

export interface SearchableRuleItem {
  id: string;
  category: CategoryId;
  categoryLabel: string;
  title: string;
  summary: string;
  details: string[];
  appliesTo: ('male' | 'female' | 'parent' | 'junior' | 'senior')[];
  statusType?: 'allowed' | 'prohibited' | 'required' | 'caution';
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'assembly',
    label: 'การเข้าแถว & วินัย',
    shortLabel: 'การเข้าแถว',
    subtitle: 'ต่อแถวก่อน 07.45 น.',
    description: 'ระเบียบการเข้าแถวยามเช้าก่อนเวลา 07.45 น.',
    accentColor: 'pink',
  },
  {
    id: 'uniform',
    label: 'เครื่องแบบนักเรียน',
    shortLabel: 'เครื่องแบบนักเรียน',
    subtitle: 'ชาย/หญิง/พละ/รด.',
    description: 'เครื่องแบบพระราชทาน พลศึกษา และลูกเสือ/รด.',
    accentColor: 'pink',
  },
  {
    id: 'hair',
    label: 'ทรงผม & เครื่องประดับ',
    shortLabel: 'ทรงผม & เครื่องประดับ',
    subtitle: 'โมกรมทำ/นาฬิกา/แว่น',
    description: 'ระเบียบทรงผม นาฬิกา แว่นตา และสร้อยพระ',
    accentColor: 'emerald',
  },
  {
    id: 'gear',
    label: 'ของใช้ & อุปกรณ์',
    shortLabel: 'ของใช้ & อุปกรณ์',
    subtitle: 'บัตร/กระเป๋า/กระติกใส',
    description: 'บัตรประจำตัวนักเรียนและอุปกรณ์การเรียน',
    accentColor: 'amber',
  },
  {
    id: 'prohibited',
    label: 'ข้อห้ามสำคัญ',
    shortLabel: 'ข้อห้ามสำคัญ',
    subtitle: 'สุรา/อาวุธ/มีคม/บุหรี่ไฟฟ้า',
    description: 'สิ่งของต้องห้ามนำเข้าเขตโรงเรียน',
    accentColor: 'rose',
  },
  {
    id: 'parent',
    label: 'แต่งกายผู้ปกครอง',
    shortLabel: 'แต่งกายผู้ปกครอง',
    subtitle: 'ผช งดยีนส์ / ผญ กระโปรง',
    description: 'ข้อกำหนดเครื่องแต่งกายผู้ปกครองเมื่อเข้าเขตโรงเรียน',
    accentColor: 'orange',
  },
  {
    id: 'mobile',
    label: 'กฎการใช้โทรศัพท์',
    shortLabel: 'กฎการใช้มือถือ',
    subtitle: 'ม.ต้น & ม.ปลาย',
    description: 'กติกาการใช้โทรศัพท์มือถือในห้องเรียน ม.ต้น และ ม.ปลาย',
    accentColor: 'sky',
  },
  {
    id: 'checklist',
    label: 'ตรวจความพร้อม',
    shortLabel: 'ตรวจความพร้อม',
    subtitle: 'CD-Ready Check',
    description: 'เช็กลิสต์เตรียมความพร้อมก่อนเข้าโรงเรียน',
    accentColor: 'emerald',
  },
  {
    id: 'quiz',
    label: 'ควิซท้าทายกฎ',
    shortLabel: 'ควิซท้าทายกฎ',
    subtitle: 'ทดสอบความเข้าใจ',
    description: 'ทดสอบความเข้าใจระเบียบจิตรลดา',
    accentColor: 'violet',
  },
];

export interface AssemblyRule {
  id: string;
  time: string;
  title: string;
  summary: string;
  points: string[];
}

export const ASSEMBLY_RULES: AssemblyRule[] = [
  {
    id: 'asm-1',
    time: '06.30 – 07.40 น.',
    title: 'การเดินทางมาถึงโรงเรียนและการเตรียมตัว',
    summary: 'นักเรียนต้องเดินทางมาถึงโรงเรียนและต่อแถวเข้าพื้นที่ก่อนเวลา 07.45 น. อย่างพร้อมเพรียง',
    points: [
      'สแกนบัตรประจำตัวนักเรียนที่จุดคัดกรองหน้าประตูโรงเรียนทุกวัน',
      'ติดบัตรประจำตัวนักเรียนให้เห็นชัดเจนก่อนเดินเข้าสู่บริเวณอาคารเรียน',
      'นักเรียน ม.ต้น เก็บโทรศัพท์มือถือเข้าจุดจัดเก็บให้เรียบร้อยก่อนเข้าแถว',
      'ผู้ปกครองส่งบุตรหลานบริเวณจุดรับ-ส่งที่กำหนด',
    ],
  },
  {
    id: 'asm-2',
    time: 'ก่อน 07.45 น.',
    title: 'ต่อแถวเคารพธงชาติและสวดมนต์ยามเช้า',
    summary: 'นักเรียนทุกคนต้องต่อแถวให้เรียบร้อยก่อนเวลา 07.45 น. ยืนตรงด้วยความสำรวม',
    points: [
      'เข้าแถวตามลำดับห้องเรียนและเลขที่ให้เสร็จสิ้นก่อนเวลา 07.45 น.',
      'ยืนตรงเคารพธงชาติ ร้องเพลงชาติ สวดมนต์ และฟังโอวาทด้วยความตั้งใจ',
      'งดพูดคุย เล่นหยอกล้อ หรือรับประทานอาหารขณะเข้าแถว',
      'ห้ามนำโทรศัพท์มือถือหรือหูฟังขึ้นมาใช้งานระหว่างเข้าแถว',
    ],
  },
  {
    id: 'asm-3',
    time: '07.50 – 08.05 น.',
    title: 'การตรวจความเรียบร้อยและกิจกรรมโฮมรูม',
    summary: 'ครูประจำชั้นตรวจสอบเครื่องแต่งกาย ทรงผม บัตรนักเรียน และความเรียบร้อยก่อนขึ้นเรียน',
    points: [
      'ตรวจเช็กเครื่องแบบนักเรียน ความยาวผม เล็บ และรองเท้าให้ถูกต้องตามระเบียบ',
      'ตรวจสอบความเรียบร้อยในการเก็บโทรศัพท์มือถือสำหรับนักเรียน ม.ต้น',
      'เดินขึ้นอาคารเรียนอย่างเป็นระเบียบ ชิดขวา ไม่วิ่งหรือส่งเสียงดัง',
    ],
  },
  {
    id: 'asm-4',
    time: 'ตั้งแต่ 07.45 น. เป็นต้นไป',
    title: 'แนวทางปฏิบัติกรณีมาสายหลัง 07.45 น.',
    summary: 'นักเรียนที่มาหลังเวลา 07.45 น. ต้องรายงานตัวกับครูเวรประจำวันเพื่อบันทึกเวลา',
    points: [
      'ติดต่อจุดลงทะเบียนมาสายที่ประตูทางเข้าเพื่อรับบัตรบันทึกเวลาเข้าเรียน',
      'กรณีมีเหตุจำเป็นให้แจ้งครูประจำชั้นหรือแนบหลักฐานชี้แจง',
      'สะสมการมาสายเกินเกณฑ์จะแจ้งผู้ปกครองเพื่อร่วมกันปรับปรุงวินัย',
    ],
  },
];

export type UniformTabType = 'royal' | 'pe' | 'scout' | 'hair';

export interface UniformItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  badge: string;
  gender: 'male' | 'female' | 'both';
  level: 'junior' | 'senior' | 'both';
  checks: string[];
}

export const UNIFORM_ITEMS: Record<UniformTabType, UniformItem[]> = {
  royal: [
    {
      id: 'uni-m-1',
      number: '1',
      title: 'เสื้อเชิ้ต',
      subtitle: 'เสื้อเชิ้ตคอปกสีขาว ขนาดพอดีลำตัว ไม่ใหญ่หรือเล็กเกินไป สาบที่อกตลบออกด้านนอกต่อสาบด้านหลัง',
      badge: 'ระเบียบพระราชทาน',
      gender: 'male',
      level: 'both',
      checks: [
        'มีกระเป๋าด้านซ้าย',
        'ติดเข็มพระมหาพิชัยมงกุฎสีน้ำเงิน ที่ด้านขวาเหนือชื่อ-นามสกุล',
        'ปักชื่อ-นามสกุลด้วยด้ายสีน้ำเงินเข้ม ระดับเดียวกับปากกระเป๋า',
        'ติดกระดุมเสื้อให้ครบทุกเม็ด ยกเว้นกระดุมคอ',
      ],
    },
    {
      id: 'uni-m-2',
      number: '2',
      title: 'กางเกง',
      subtitle: 'กางเกงสีกรมท่า สวมระดับเอวทับชายเสื้อให้เรียบร้อย เปิดให้เห็นหัวเข็มขัด',
      badge: 'ระเบียบพระราชทาน',
      gender: 'male',
      level: 'both',
      checks: [
        'มีจีบด้านหน้าข้างละ ๒ จีบ',
        'กระเป๋าตรงด้านข้างทั้ง ๒ ข้าง',
        'กางเกงยาวระดับครึ่งเข่า ขาตรงไม่บาน',
        'ไม่มีกระเป๋าหลัง',
      ],
    },
    {
      id: 'uni-m-3',
      number: '3',
      title: 'เข็มขัด',
      subtitle: 'เข็มขัดหนังสีดำ หัวเข็มขัดมีตราสัญลักษณ์โรงเรียนจิตรลดา',
      badge: 'ระเบียบพระราชทาน',
      gender: 'male',
      level: 'both',
      checks: ['หัวเข็มขัดขัดเงาสะอาด สวมระดับเอวเต็มเข็มขัด'],
    },
    {
      id: 'uni-m-4',
      number: '4',
      title: 'ถุงเท้า',
      subtitle: 'ถุงเท้าสีขาว ไม่มีลวดลาย ชนิดยาวครึ่งน่อง',
      badge: 'ระเบียบพระราชทาน',
      gender: 'male',
      level: 'both',
      checks: [
        'ดึงถุงเท้าตึง สวมถุงเท้าไม่ต้องพับขอบ',
        'ไม่ใช้แบบลูกฟูกหนา และไม่บางแบบถุงน่อง',
        'ห้ามม้วนถุงเท้าโดยเด็ดขาด',
      ],
    },
    {
      id: 'uni-f-1',
      number: '1',
      title: 'เสื้อนักเรียนหญิง (ม.ต้น คอบัว / ม.ปลาย ปกแหลม)',
      subtitle: 'เสื้อสีขาวสะอาด ไม่บาง ไม่รัดรูป ปักอักษรย่อและชื่อ-นามสกุลสีน้ำเงินเข้ม',
      badge: 'ระเบียบพระราชทาน',
      gender: 'female',
      level: 'both',
      checks: [
        'ม.ต้น: เสื้อนักเรียนคอบัวผูกคอซองสีกรมท่า ติดเข็มเครื่องหมายโรงเรียน',
        'ม.ปลาย: เสื้อเชิ้ตนักเรียนหญิงปกแหลม ติดเข็มตราโรงเรียนที่อกซ้าย',
        'ปักชื่อ-นามสกุลด้วยด้ายสีน้ำเงินเข้มด้านขวา',
        'สวมเสื้อซับในสีขาวเรียบไม่มีลวดลายทุกวัน',
      ],
    },
    {
      id: 'uni-f-2',
      number: '2',
      title: 'กระโปรงและเข็มขัดนักเรียนหญิง',
      subtitle: 'กระโปรงสีกรมท่าจีบรอบตัว ความยาวคลุมเข่าอย่างสุภาพ',
      badge: 'ระเบียบพระราชทาน',
      gender: 'female',
      level: 'both',
      checks: [
        'กระโปรงสีกรมท่า จีบรอบตัวเรียบร้อย รีดกลีบคมชัด',
        'ความยาวกระโปรงคลุมเข่าพอดี (ห้ามตัดสั้นเหนือเข่า)',
        'ม.ปลาย สวมเข็มขัดหนังสีดำหัวตราโรงเรียนคาดทับขอบกระโปรง',
        'ไม่พับขอบกระโปรง',
      ],
    },
    {
      id: 'uni-f-3',
      number: '3',
      title: 'ถุงเท้าและรองเท้านักเรียนหญิง',
      subtitle: 'ถุงเท้าสีขาวล้วนพับขอบ และรองเท้านักเรียนหญิงหนังสีดำมีสายรัด',
      badge: 'ระเบียบพระราชทาน',
      gender: 'female',
      level: 'both',
      checks: [
        'ถุงเท้าสีขาวเรียบ พับขอบ ๑ ทบเหนือตาตุ่ม ห้ามม้วนถุงเท้า',
        'รองเท้านักเรียนหญิงหนังสีดำหุ้มส้นมีสายรัด สะอาด ไม่เหยียบส้น',
      ],
    },
  ],
  pe: [
    {
      id: 'pe-1',
      number: '1',
      title: 'เสื้อและกางเกงพลศึกษาโรงเรียนจิตรลดา',
      subtitle: 'สวมใส่เฉพาะวันที่มีตารางเรียนวิชาพลศึกษาหรือกิจกรรมกีฬาที่โรงเรียนกำหนด',
      badge: 'เครื่องแบบพลศึกษา',
      gender: 'both',
      level: 'both',
      checks: [
        'เสื้อพละคอปกสีประจำโรงเรียน พร้อมตราสัญลักษณ์โรงเรียนจิตรลดา',
        'กางเกงวอร์มขายาวสีกรมท่าของโรงเรียน ขอบเอวพอดี ไม่ตัดขากางเกง',
        'ติดบัตรประจำตัวนักเรียนให้มองเห็นชัดเจน',
      ],
    },
    {
      id: 'pe-2',
      number: '2',
      title: 'รองเท้ากีฬาและถุงเท้าสำหรับเรียนพละ',
      subtitle: 'รองเท้าผ้าใบกีฬาเพื่อความปลอดภัยในการเคลื่อนไหว',
      badge: 'เครื่องแบบพลศึกษา',
      gender: 'both',
      level: 'both',
      checks: [
        'รองเท้าผ้าใบกีฬาโทนสีสุภาพ (สีขาว/ดำ/กรมท่า)',
        'ถุงเท้ากีฬาสีขาวความยาวหุ้มข้อเท้าขึ้นไป',
        'ผูกเชือกรองเท้าให้แน่นกระชับก่อนเริ่มเรียน',
      ],
    },
  ],
  scout: [
    {
      id: 'sc-1',
      number: '1',
      title: 'เครื่องแบบลูกเสือ / เนตรนารี / ยุวกาชาด (ม.ต้น)',
      subtitle: 'สำหรับนักเรียนระดับชั้นมัธยมศึกษาตอนต้นในวันเรียนกิจกรรมพัฒนาผู้เรียน',
      badge: 'ม.ต้น',
      gender: 'both',
      level: 'junior',
      checks: [
        'แต่งเครื่องแบบครบชุดพร้อมหมวก ผ้าผูกคอ วอกเกิ้ล เข็มขัด และอินทรธนู',
        'ติดเครื่องหมายสังกัด ชื่อหมู่ และป้ายชื่อถูกต้องตามข้อบังคับ',
        'รองเท้าและถุงเท้าเป็นไปตามระเบียบลูกเสือ/ยุวกาชาด',
      ],
    },
    {
      id: 'sc-2',
      number: '2',
      title: 'เครื่องแบบนักศึกษาวิชาทหาร นศท. (รด.) (ม.ปลาย)',
      subtitle: 'สำหรับนักเรียนมัธยมศึกษาตอนปลายที่ลงทะเบียนเรียนวิชาทหาร',
      badge: 'ม.ปลาย',
      gender: 'both',
      level: 'senior',
      checks: [
        'เครื่องแบบฝึกชุดสีเขียวขี้ม้า รีดเรียบ ติดป้ายชื่อและเครื่องหมายชั้นปีครบ',
        'นักเรียนชายไว้ผมสั้นเกรียนตามระเบียบหน่วยฝึก รด.',
        'นักเรียนหญิงรวบผมเก็บในตาข่ายดำให้เรียบร้อย รองเท้าคอมแบตขัดมันสะอาด',
      ],
    },
  ],
  hair: [
    {
      id: 'hair-1',
      number: '1',
      title: 'แบบที่ ๑: รองทรงสูง',
      subtitle: 'บุคลิกภาพสุภาพ เรียบร้อย ตามแบบฉบับนักเรียนจิตรลดา',
      badge: 'แบบยอดนิยม · นร.ชาย',
      gender: 'male',
      level: 'both',
      checks: [
        'ผมด้านข้างไม่แทงใบหู และด้านบนไม่ยาวจนขัดต่อบุคลิกภาพของนักเรียนจิตรลดา',
        'ด้านข้างไม่แทงใบหู ดูแลตัดสม่ำเสมอ',
      ],
    },
    {
      id: 'hair-2',
      number: '2',
      title: 'แบบที่ ๒: สั้นเกรียน',
      subtitle: 'สำหรับนักเรียนที่เรียนวิชาทหาร นศท. (รด.)',
      badge: 'แบบ นศท. (รด.)',
      gender: 'male',
      level: 'both',
      checks: [
        'ทรงผมสั้นเกรียนตามแบบนักศึกษาวิชาทหาร',
        'ด้านข้างไม่แทงใบหู ดูแลตัดสม่ำเสมอ',
      ],
    },
    {
      id: 'hair-f-1',
      number: '1',
      title: 'แบบที่ ๑: ผมสั้นสุภาพ',
      subtitle: 'ระดับติ่งหูถึงไม่เกินปกเสื้อ เรียบร้อยเหมาะสมกับวัยเรียน',
      badge: 'ทรงผม นร.หญิง',
      gender: 'female',
      level: 'both',
      checks: [
        'ตัดตรงระดับติ่งหูถึงไม่เกินปกเสื้อ ติดกิ๊บดำเก็บหน้าม้าเรียบร้อย',
        'ไม่ย้อมสีผม กัดสี หรือซอยสไลซ์ผิดระเบียบ',
      ],
    },
    {
      id: 'hair-f-2',
      number: '2',
      title: 'แบบที่ ๒: ผมยาวรวบตึงผูกโบว์',
      subtitle: 'เปิดหน้าผากและใบหน้าชัดเจน ไม่ปล่อยผมรุงรัง',
      badge: 'ทรงผม นร.หญิง',
      gender: 'female',
      level: 'both',
      checks: [
        'รวบตึงเป็นหางม้าหรือถักเปียให้เรียบร้อยด้วยยางรัดผมสีดำ',
        'ผูกโบว์สีขาว / กรมท่า / ดำ ตามระเบียบโรงเรียน',
      ],
    },
  ],
};

export interface ParentDressRule {
  id: string;
  type: 'allowed' | 'prohibited';
  genderTarget: 'ผู้ปกครองชาย' | 'ผู้ปกครองหญิง';
  title: string;
  description: string;
  examples: string[];
}

export const PARENT_DRESS_RULES: ParentDressRule[] = [
  {
    id: 'par-male-allow',
    type: 'allowed',
    genderTarget: 'ผู้ปกครองชาย',
    title: 'ผู้ปกครองชาย: เสื้อสีสุภาพ + กางเกงขายาว (ห้ามยีนส์) + ไม่ใส่รองเท้าแตะ',
    description: 'แต่งกายสุภาพมิดชิดเมื่อเข้าเขตโรงเรียนและบริเวณอาคารเรียน',
    examples: [
      'ใส่เสื้อสีสุภาพมีแขน (เสื้อเชิ้ตหรือเสื้อโปโล)',
      'ใส่กางเกงขายาวทรงสุภาพ เช่น กางเกงสแล็ค (ห้ามใส่กางเกงยีนส์)',
      'สวมรองเท้าหุ้มส้นสุภาพ ห้ามใส่รองเท้าแตะทุกชนิด',
    ],
  },
  {
    id: 'par-female-allow',
    type: 'allowed',
    genderTarget: 'ผู้ปกครองหญิง',
    title: 'ผู้ปกครองหญิง: ชุดสีสุภาพ + สวมกระโปรงแทนกางเกง + ไม่ใส่รองเท้าแตะ',
    description: 'งดการใส่กางเกงทุกชนิด ขอความร่วมมือสวมกระโปรงหรือชุดกระโปรงสีสุภาพแทน',
    examples: [
      'ใส่ชุดสีสุภาพ มีแขน ไม่รัดรูป ไม่บางซีทรู',
      'งดการใส่กางเกง ให้สวมกระโปรงความยาวคลุมเข่าแทน',
      'สวมรองเท้าหุ้มส้นหรือรัดส้นสุภาพ ห้ามใส่รองเท้าแตะทุกชนิด',
    ],
  },
  {
    id: 'par-male-proh',
    type: 'prohibited',
    genderTarget: 'ผู้ปกครองชาย',
    title: 'สิ่งที่ห้ามสำหรับผู้ปกครองชาย',
    description: 'ไม่อนุญาตให้เข้าเขตโรงเรียนหากสวมเครื่องแต่งกายต่อไปนี้',
    examples: [
      'ห้ามใส่กางเกงยีนส์ทุกชนิด และกางเกงขาสั้น',
      'ห้ามใส่รองเท้าแตะ รองเท้าฟองน้ำ หรือหูหนีบ',
      'ห้ามใส่เสื้อกล้าม เสื้อแขนกุด หรือเสื้อสีฉูดฉาด',
    ],
  },
  {
    id: 'par-female-proh',
    type: 'prohibited',
    genderTarget: 'ผู้ปกครองหญิง',
    title: 'สิ่งที่ห้ามสำหรับผู้ปกครองหญิง',
    description: 'ไม่อนุญาตให้เข้าเขตโรงเรียนหากสวมเครื่องแต่งกายต่อไปนี้',
    examples: [
      'งดการใส่กางเกงทุกประเภท (ต้องสวมกระโปรงแทน)',
      'ห้ามใส่รองเท้าแตะ รองเท้าฟองน้ำ หรือหูหนีบ',
      'ห้ามใส่กระโปรงสั้นเหนือเข่า เสื้อสายเดี่ยว แขนกุด หรือเอวลอย',
    ],
  },
];

export const PARENT_VISIT_PROTOCOLS = [
  {
    step: '01',
    title: 'แสดงบัตรและแลกบัตรผู้มาติดต่อ',
    detail: 'เตรียมบัตรประชาชนหรือบัตรผู้ปกครองเพื่อแลกบัตรผู้มาติดต่อ ณ ประตูทางเข้า และคล้องบัตรตลอดเวลา',
  },
  {
    step: '02',
    title: 'ติดต่อผ่านห้องธุรการ',
    detail: 'กรณีพบครูที่ปรึกษาหรือรับบุตรหลานกลับก่อนเวลา ให้ติดต่อผ่านห้องธุรการก่อนเสมอ',
  },
  {
    step: '03',
    title: 'ปฏิบัติตามกฎแต่งกายทุกครั้ง',
    detail: 'ผช: เสื้อสีสุภาพ + กางเกงขายาว (งดยีนส์) · ผญ: ชุดสีสุภาพ + สวมกระโปรง (งดกางเกง) · ห้ามรองเท้าแตะทุกท่าน',
  },
];

export interface ItemRule {
  id: string;
  category: 'required' | 'prohibited';
  codeLabel: string;
  title: string;
  tag: string;
  description: string;
  note: string;
}

export const REQUIRED_ITEMS: ItemRule[] = [
  {
    id: 'req-1',
    category: 'required',
    codeLabel: 'กฎข้อ ๒.๑ · สำคัญที่สุด',
    title: 'บัตรประจำตัวนักเรียนโรงเรียนจิตรลดา',
    tag: 'ต้องพกติดตัวตลอดเวลา',
    description: 'นักเรียนต้องมีบัตรประจำตัวนักเรียน โดยจะใช้เพื่อ แสดงตนตลอดเวลาที่อยู่ในโรงเรียน และใช้เช็กเวลาเรียน รวมทั้งใช้แสดงในการ เข้าสอบกลางภาคและปลายภาคเรียน',
    note: 'หากไม่มีบัตร จะไม่อนุญาตให้เข้าสอบ · ห้ามใช้บัตรของผู้อื่นทุกกรณี',
  },
  {
    id: 'req-2',
    category: 'required',
    codeLabel: 'ข้อ ๒.๒',
    title: 'หนังสือและอุปกรณ์การเรียน',
    tag: 'ครบถ้วน & ปลอดภัย',
    description: 'ต้องมีหนังสือแบบเรียน สมุด อุปกรณ์การเรียนครบถ้วน ไม่หยิบยืมของผู้อื่น ไม่ใช้ของที่มีราคาแพง หรือของที่มีลักษณะเป็นอันตราย',
    note: 'จัดตารางสอนจากบ้านให้เรียบร้อยทุกวัน',
  },
  {
    id: 'req-3',
    category: 'required',
    codeLabel: 'ข้อ ๒.๓ & ๔',
    title: 'กระเป๋านักเรียนและกระเป๋าใส่อุปกรณ์',
    tag: 'แบบทางการ',
    description: 'ต้องนำกระเป๋าใส่หนังสือและอุปกรณ์การเรียนมาโรงเรียนทุกวัน อนุญาตให้ใช้เฉพาะกระเป๋าตามแบบที่โรงเรียนกำหนดและกระเป๋าใส่อุปกรณ์อื่น ๆ ให้ใช้กระเป๋าที่โรงเรียนอนุญาตเท่านั้น',
    note: 'ไม่ติดสติ๊กเกอร์หรือพวงกุญแจขนาดใหญ่เกินควร',
  },
  {
    id: 'req-4',
    category: 'required',
    codeLabel: 'ข้อ ๒.๕',
    title: 'ขวดน้ำ / กระติกน้ำส่วนตัว',
    tag: 'สุขอนามัยส่วนบุคคล',
    description: 'นักเรียนต้องนำขวดน้ำหรือกระติกน้ำส่วนตัว (ขวดใส มีฝาปิด) มาเติมน้ำที่โรงเรียน ไม่ใช้แก้วร่วมกับผู้อื่น',
    note: 'เขียนชื่อ-นามสกุลและห้องเรียนติดไว้ให้ชัดเจน',
  },
];

export const PROHIBITED_ITEMS: ItemRule[] = [
  {
    id: 'proh-1',
    category: 'prohibited',
    codeLabel: '๑',
    title: 'อาวุธ และสิ่งของมีคมทั้งหลาย',
    tag: 'ความปลอดภัย',
    description: 'ห้ามนำอาวุธทุกชนิด มีดพก คัตเตอร์ ใบมีด กรรไกรปลายแหลม สนับมือ หรือวัตถุอันตรายเข้ามาในโรงเรียนโดยเด็ดขาด',
    note: 'ห้ามกระทำโดยเด็ดขาด',
  },
  {
    id: 'proh-2',
    category: 'prohibited',
    codeLabel: '๒',
    title: 'บุหรี่ไฟฟ้า บุหรี่ และสารเสพติด',
    tag: 'กฎหมาย & วินัย',
    description: 'ห้ามนำบุหรี่ไฟฟ้า (Pod/Vape) น้ำยาบุหรี่ไฟฟ้า บุหรี่มวน และสารเสพติดทุกประเภทเข้ามาในเขตโรงเรียน',
    note: 'ห้ามกระทำโดยเด็ดขาด',
  },
  {
    id: 'proh-3',
    category: 'prohibited',
    codeLabel: '๓',
    title: 'เครื่องดื่มมึนเมาและแอลกอฮอล์',
    tag: 'ความเรียบร้อย',
    description: 'ห้ามนำสุรา เบียร์ ไวน์ และเครื่องดื่มมึนเมาที่มีแอลกอฮอล์ทุกชนิดเข้ามาภายในโรงเรียนโดยเด็ดขาด',
    note: 'ห้ามกระทำโดยเด็ดขาด',
  },
  {
    id: 'proh-4',
    category: 'prohibited',
    codeLabel: '๔',
    title: 'ห้ามขับรถมาโรงเรียน',
    tag: 'ความปลอดภัย',
    description: 'ห้ามขับรถมาโรงเรียนโดยเด็ดขาด ไม่ว่ากรณีใด ๆ ทั้งสิ้น',
    note: 'ห้ามกระทำโดยเด็ดขาด',
  },
  {
    id: 'proh-5',
    category: 'prohibited',
    codeLabel: '๕',
    title: 'ห้ามไว้เล็บยาว & ทาเล็บ',
    tag: 'สุขอนามัย & บุคลิกภาพ',
    description: 'ห้ามไว้เล็บยาว ทาเล็บหรือแต่งเล็บตามสมัยนิยม ตัดสั้นสะอาดเสมอ',
    note: 'ห้ามกระทำโดยเด็ดขาด',
  },
  {
    id: 'proh-6',
    category: 'prohibited',
    codeLabel: '๖',
    title: 'ห้ามสัก & สติ๊กเกอร์ / เครื่องประดับ',
    tag: 'ความเรียบร้อย',
    description: 'ห้ามสัก ห้ามติดสติ๊กเกอร์ หรือเขียนลวดลายตามร่างกาย และห้ามเจาะหูขนาดใหญ่หรือใส่ต่างหู',
    note: 'ห้ามกระทำโดยเด็ดขาด',
  },
];

export interface MobileRuleRow {
  topic: string;
  juniorRule: string;
  juniorStatus: 'strict' | 'conditional' | 'prohibited';
  seniorRule: string;
  seniorStatus: 'strict' | 'conditional' | 'prohibited';
}

export const MOBILE_COMPARISON_RULES: MobileRuleRow[] = [
  {
    topic: 'การจัดเก็บโทรศัพท์ก่อนเข้าแถว (ก่อน 07.45 น.)',
    juniorRule: 'ต้องเก็บโทรศัพท์มือถือให้เรียบร้อยก่อนเข้าแถว (ก่อนเวลา 07.45 น.) ทุกวัน',
    juniorStatus: 'strict',
    seniorRule: 'ไม่จำเป็นต้องเก็บโทรศัพท์กับครู สามารถเก็บไว้กับตัวได้โดยตั้งค่าปิดเสียงและปิดสั่น',
    seniorStatus: 'conditional',
  },
  {
    topic: 'การใช้งานในคาบเรียน',
    juniorRule: 'ไม่สามารถนำมาใช้ในคาบเรียนได้ หากยังไม่ได้รับอนุญาตจากคุณครู',
    juniorStatus: 'prohibited',
    seniorRule: 'ห้ามใช้โทรศัพท์รบกวนผู้อื่น หากใช้งานต้องไม่กระทบต่อการเรียนการสอนและเพื่อนรอบข้าง',
    seniorStatus: 'conditional',
  },
  {
    topic: 'การถ่ายภาพผู้อื่นและการเปิดเสียงดัง',
    juniorRule: 'ห้ามถ่ายภาพ บันทึกวิดีโอ หรือเปิดเสียงดังในห้องเรียนและโรงเรียนโดยไม่ได้รับอนุญาต',
    juniorStatus: 'prohibited',
    seniorRule: 'ห้ามถ่ายภาพผู้อื่นโดยไม่ได้รับอนุญาต และห้ามเปิดเสียงดังรบกวนนักเรียนรอบข้างเด็ดขาด',
    seniorStatus: 'prohibited',
  },
  {
    topic: 'ระหว่างการสอบ',
    juniorRule: 'ห้ามนำโทรศัพท์มือถือและสมาร์ทวอทช์เข้าห้องสอบเด็ดขาด',
    juniorStatus: 'prohibited',
    seniorRule: 'ห้ามนำโทรศัพท์มือถือ หูฟัง และสมาร์ทวอทช์เข้าห้องสอบเด็ดขาด',
    seniorStatus: 'prohibited',
  },
];

export const MOBILE_CONSEQUENCES = [
  {
    step: 'ครั้งที่ 1',
    title: 'ตักเตือนและฝากดูแลชั่วคราว',
    detail: 'ครูผู้สอนเชิญเก็บเครื่องส่งฝ่ายกิจการนักเรียน และให้นักเรียนรับคืนหลังเลิกเรียน',
  },
  {
    step: 'ครั้งที่ 2',
    title: 'หักคะแนนและผู้ปกครองรับคืน',
    detail: 'หากฝ่าฝืนซ้ำ (เช่น แอบใช้ในคาบ ม.ต้น หรือถ่ายภาพ/เปิดเสียงดังรบกวนใน ม.ปลาย) เชิญผู้ปกครองมารับคืน',
  },
  {
    step: 'กรณีฉุกเฉิน',
    title: 'ติดต่อผ่านห้องธุรการ',
    detail: 'ผู้ปกครองติดต่อประสานงานผ่านห้องธุรการหรือครูที่ปรึกษาได้ตลอดเวลาเรียน',
  },
];

export interface ChecklistItemData {
  id: string;
  label: string;
  detail: string;
  category: string;
  gender: 'male' | 'female' | 'both';
  level: 'junior' | 'senior' | 'both';
}

export const CHECKLIST_ITEMS: ChecklistItemData[] = [
  {
    id: 'chk-1',
    label: 'มีบัตรประจำตัวนักเรียนจิตรลดาติดตัว (ห้ามยืมของผู้อื่น)',
    detail: 'ข้อ ๒.๑ แสดงตนตลอดเวลา เช็กเวลาเรียน และเข้าสอบ',
    category: 'ของใช้',
    gender: 'both',
    level: 'both',
  },
  {
    id: 'chk-2',
    label: 'กระติกน้ำ/ขวดน้ำส่วนตัว (ขวดใส มีฝาปิด)',
    detail: 'ข้อ ๒.๕ พกมาทุกวัน ขวดใส มีฝาปิด ไม่ใช้ร่วมกับผู้อื่น',
    category: 'ของใช้',
    gender: 'both',
    level: 'both',
  },
  {
    id: 'chk-3',
    label: 'กระเป๋าใส่หนังสือตามแบบที่โรงเรียนกำหนด',
    detail: 'ข้อ ๒.๓ อนุญาตเฉพาะกระเป๋าตามแบบที่โรงเรียนกำหนด',
    category: 'ของใช้',
    gender: 'both',
    level: 'both',
  },
  {
    id: 'chk-4',
    label: 'ต่อแถวเข้าโรงเรียนก่อนเวลา 07.45 น.',
    detail: 'สแกนบัตรและเข้าแถวเคารพธงชาติให้เรียบร้อยก่อน 07.45 น.',
    category: 'การเข้าแถว',
    gender: 'both',
    level: 'both',
  },
  {
    id: 'chk-5',
    label: 'ม.ต้น: เก็บโทรศัพท์ก่อนเข้าแถว / ม.ปลาย: ปิดเสียงไม่รบกวนผู้อื่น',
    detail: 'ไม่ถ่ายภาพผู้อื่นโดยไม่ได้รับอนุญาต และไม่เปิดเสียงดัง',
    category: 'กฎมือถือ',
    gender: 'both',
    level: 'both',
  },
  {
    id: 'chk-6',
    label: 'ไม่พกสิ่งของต้องห้าม (อาวุธ ของมีคม บุหรี่ไฟฟ้า เครื่องดื่มมึนเมา)',
    detail: 'หมวด ๓ ข้อห้ามเด็ดขาด ตรวจเช็กกระเป๋าก่อนออกจากบ้าน',
    category: 'ข้อห้าม',
    gender: 'both',
    level: 'both',
  },
  {
    id: 'chk-7',
    label: 'เสื้อเชิ้ตขาวคอปก ติดเข็มมงกุฎน้ำเงิน ปักชื่อสีน้ำเงินด้านขวา ติดกระดุมครบ',
    detail: 'หน้า ๖๓ เครื่องแบบนักเรียนชาย',
    category: 'เสื้อผ้า',
    gender: 'male',
    level: 'both',
  },
  {
    id: 'chk-8',
    label: 'กางเกงสีกรมท่า สวมทับชายเสื้อเปิดเห็นหัวเข็มขัดตราโรงเรียน จีบหน้าข้างละ ๒ จีบ',
    detail: 'หน้า ๖๓ เข็มขัดหนังดำหัวตราโรงเรียน ชายเสื้อไม่หลุด',
    category: 'เสื้อผ้า',
    gender: 'male',
    level: 'both',
  },
  {
    id: 'chk-9',
    label: 'ถุงเท้ายาวครึ่งน่อง ดึงตึง ไม่พับขอบ ไม่ม้วน ไม่ใช้ลูกฟูกหนา',
    detail: 'ข้อ ๑.๑.๕ นักเรียนชายสวมถุงเท้าตึงไม่ต้องพับขอบ',
    category: 'รองเท้า',
    gender: 'male',
    level: 'both',
  },
  {
    id: 'chk-10',
    label: 'รองเท้าหนังสีดำหุ้มส้น ขัดมัน ไม่มีลวดลาย ผูกเชือกสีดำ ไม่เหยียบส้น',
    detail: 'ข้อ ๑.๑.๖ & ข้อ ๑.๔ รองเท้าหนังดำผูกเชือก',
    category: 'รองเท้า',
    gender: 'male',
    level: 'both',
  },
  {
    id: 'chk-11',
    label: 'เสื้อนักเรียนหญิงสะอาด + กระโปรงสีกรมท่าคลุมเข่า',
    detail: 'ม.ต้น คอบัวผูกคอซอง · ม.ปลาย ปกแหลมติดเข็มและคาดเข็มขัด',
    category: 'เสื้อผ้า',
    gender: 'female',
    level: 'both',
  },
  {
    id: 'chk-12',
    label: 'ถุงเท้าขาวพับขอบ ๑ ทบ + รองเท้านักเรียนหญิงหนังสีดำมีสายรัด',
    detail: 'รองเท้าสะอาด ไม่เหยียบส้น รวบผม/ผูกโบว์เรียบร้อย',
    category: 'รองเท้า',
    gender: 'female',
    level: 'both',
  },
];

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'นักเรียนโรงเรียนจิตรลดาต้องต่อแถวเข้าโรงเรียนก่อนเวลาใด?',
    options: [
      'ก่อนเวลา 07.30 น.',
      'ก่อนเวลา 07.45 น.',
      'ก่อนเวลา 08.00 น.',
      'ก่อนเวลา 08.15 น.',
    ],
    correctIndex: 1,
    explanation: 'กฎการเข้าแถวกำหนดให้นักเรียนต่อแถวเข้าโรงเรียนให้เรียบร้อยก่อนเวลา 07.45 น.',
  },
  {
    id: 'q2',
    question: 'ข้อใดคือการแต่งกายที่ถูกต้องสำหรับผู้ปกครองเมื่อเข้าเขตโรงเรียน?',
    options: [
      'ผู้ปกครองชายใส่กางเกงยีนส์และรองเท้าแตะได้',
      'ผู้ปกครองหญิงใส่กางเกงขายาวแฟชั่นและรองเท้าแตะ',
      'ผู้ปกครองชายใส่เสื้อสีสุภาพ+ขายาวงดยีนส์ / ผู้ปกครองหญิงใส่ชุดสีสุภาพ+กระโปรงแทนกางเกง และไม่ใส่รองเท้าแตะ',
      'ผู้ปกครองแต่งกายแบบใดก็ได้ตามความสะดวก',
    ],
    correctIndex: 2,
    explanation: 'ผู้ปกครองชายใส่เสื้อสีสุภาพ+กางเกงขายาว (ห้ามยีนส์) ผู้ปกครองหญิงใส่ชุดสีสุภาพงดกางเกงใส่กระโปรงแทน และทุกท่านห้ามใส่รองเท้าแตะ',
  },
  {
    id: 'q3',
    question: 'กฎการใช้โทรศัพท์มือถือในห้องเรียนระดับ ม.ต้น ข้อใดถูกต้อง?',
    options: [
      'เก็บโทรศัพท์ก่อนเข้าแถว และไม่สามารถนำมาใช้ในคาบเรียนได้หากยังไม่ได้รับอนุญาตจากคุณครู',
      'พกติดตัวไว้บนโต๊ะเรียนได้ตลอดเวลา',
      'นำออกมาใช้เล่นเกมช่วงเปลี่ยนคาบได้',
      'ถ่ายรูปเพื่อนในห้องเรียนได้โดยไม่ต้องขออนุญาต',
    ],
    correctIndex: 0,
    explanation: 'นักเรียน ม.ต้น ต้องเก็บโทรศัพท์ก่อนเข้าแถว และไม่สามารถนำมาใช้ในคาบเรียนได้หากยังไม่ได้รับอนุญาตจากคุณครู',
  },
  {
    id: 'q4',
    question: 'สำหรับนักเรียน ม.ปลาย ข้อใดเป็นข้อปฏิบัติที่ถูกต้องเกี่ยวกับโทรศัพท์มือถือ?',
    options: [
      'ต้องส่งเก็บทุกเช้าเหมือน ม.ต้น เสมอ',
      'ไม่จำเป็นต้องเก็บโทรศัพท์ แต่ในคาบเรียนห้ามใช้รบกวนผู้อื่น ห้ามถ่ายภาพผู้อื่นโดยไม่ได้รับอนุญาต และห้ามเปิดเสียงดัง',
      'เปิดเสียงเพลงหรือวิดีโอเบาๆ ในห้องเรียนได้',
      'แอบถ่ายรูปเพื่อนหรือครูลงโซเชียลได้',
    ],
    correctIndex: 1,
    explanation: 'ม.ปลาย ไม่จำเป็นต้องเก็บโทรศัพท์ แต่ห้ามใช้รบกวนผู้อื่น ห้ามถ่ายภาพผู้อื่นโดยไม่ได้รับอนุญาต และห้ามเปิดเสียงดังรบกวนนักเรียนรอบข้าง',
  },
  {
    id: 'q5',
    question: 'สิ่งของใดต่อไปนี้ห้ามนำเข้ามาในโรงเรียนโดยเด็ดขาด?',
    options: [
      'ขวดน้ำใสมีฝาปิดและบัตรนักเรียน',
      'เครื่องดื่มมึนเมา อาวุธ สิ่งของมีคม และบุหรี่ไฟฟ้า',
      'สมุดจดและเครื่องเขียนตามตารางสอน',
      'กระเป๋านักเรียนตามแบบโรงเรียนกำหนด',
    ],
    correctIndex: 1,
    explanation: 'เครื่องดื่มมึนเมา อาวุธ สิ่งของมีคมทั้งหลาย และบุหรี่ไฟฟ้า เป็นสิ่งของต้องห้ามนำเข้าโรงเรียนโดยเด็ดขาด',
  },
];

export function buildDefaultSeedRules(): SchoolRuleRecord[] {
  const list: SchoolRuleRecord[] = [];
  let orderCounter = 1;

  ASSEMBLY_RULES.forEach((r) => {
    list.push({
      id: r.id,
      category: 'assembly',
      title: r.title,
      summary: r.summary,
      points: r.points,
      badge: r.time,
      gender: 'both',
      level: 'both',
      statusTag: 'required',
      order: orderCounter++,
      isDefault: true,
    });
  });

  Object.entries(UNIFORM_ITEMS).forEach(([tab, items]) => {
    items.forEach((u) => {
      list.push({
        id: `${tab}-${u.id}`,
        category: 'uniform',
        title: u.title,
        summary: u.subtitle,
        points: u.checks,
        badge: u.badge,
        gender: u.gender,
        level: u.level,
        statusTag: 'required',
        order: orderCounter++,
        isDefault: true,
      });
    });
  });

  PARENT_DRESS_RULES.forEach((p) => {
    list.push({
      id: p.id,
      category: 'parent',
      title: p.title,
      summary: p.description,
      points: p.examples,
      badge: p.genderTarget,
      gender: 'both',
      level: 'both',
      statusTag: p.type === 'allowed' ? 'allowed' : 'prohibited',
      order: orderCounter++,
      isDefault: true,
    });
  });

  REQUIRED_ITEMS.forEach((r) => {
    list.push({
      id: r.id,
      category: 'prohibited',
      title: r.title,
      summary: r.description,
      points: [r.note],
      badge: r.tag,
      gender: 'both',
      level: 'both',
      statusTag: 'required',
      order: orderCounter++,
      isDefault: true,
    });
  });

  PROHIBITED_ITEMS.forEach((p) => {
    list.push({
      id: p.id,
      category: 'prohibited',
      title: p.title,
      summary: p.description,
      points: [p.note],
      badge: p.tag,
      gender: 'both',
      level: 'both',
      statusTag: 'prohibited',
      order: orderCounter++,
      isDefault: true,
    });
  });

  MOBILE_COMPARISON_RULES.forEach((m, idx) => {
    list.push({
      id: `mob-row-${idx + 1}`,
      category: 'mobile',
      title: m.topic,
      summary: `ม.ต้น: ${m.juniorRule}`,
      points: [`ม.ปลาย: ${m.seniorRule}`],
      badge: 'ม.ต้น vs ม.ปลาย',
      gender: 'both',
      level: 'both',
      statusTag: m.juniorStatus === 'prohibited' ? 'prohibited' : 'conditional',
      order: orderCounter++,
      isDefault: true,
    });
  });

  return list;
}

export function buildSearchIndex(
  customFirestoreRules: SchoolRuleRecord[] = []
): SearchableRuleItem[] {
  const items: SearchableRuleItem[] = [];
  const customIds = new Set(customFirestoreRules.map((r) => r.id));

  const categoryLabels: Record<SchoolRuleRecord['category'], string> = {
    assembly: 'การเข้าแถว & วินัย',
    uniform: 'เครื่องแบบนักเรียน',
    parent: 'แต่งกายผู้ปกครอง',
    prohibited: 'ข้อห้ามสำคัญ',
    mobile: 'กฎการใช้มือถือ',
  };

  customFirestoreRules.forEach((r) => {
    items.push({
      id: r.id,
      category: r.category,
      categoryLabel: categoryLabels[r.category],
      title: r.title,
      summary: r.summary,
      details: r.points,
      appliesTo: [
        ...(r.gender === 'both' ? (['male', 'female'] as const) : [r.gender]),
        ...(r.level === 'both' ? (['junior', 'senior'] as const) : [r.level]),
      ],
      statusType:
        r.statusTag === 'prohibited'
          ? 'prohibited'
          : r.statusTag === 'allowed'
            ? 'allowed'
            : r.statusTag === 'conditional'
              ? 'caution'
              : 'required',
    });
  });

  ASSEMBLY_RULES.forEach((r) => {
    if (customIds.has(r.id)) return;
    items.push({
      id: r.id,
      category: 'assembly',
      categoryLabel: 'การเข้าแถว & วินัย',
      title: `${r.time} — ${r.title}`,
      summary: r.summary,
      details: r.points,
      appliesTo: ['male', 'female', 'junior', 'senior'],
      statusType: 'required',
    });
  });

  Object.entries(UNIFORM_ITEMS).forEach(([key, list]) => {
    list.forEach((u) => {
      const fid = `${key}-${u.id}`;
      if (customIds.has(fid)) return;
      items.push({
        id: fid,
        category: key === 'hair' ? 'hair' : 'uniform',
        categoryLabel: key === 'hair' ? 'ทรงผม & เครื่องประดับ' : 'เครื่องแบบนักเรียน',
        title: u.title,
        summary: u.subtitle,
        details: u.checks,
        appliesTo: [
          ...(u.gender === 'both' ? (['male', 'female'] as const) : [u.gender]),
          ...(u.level === 'both' ? (['junior', 'senior'] as const) : [u.level]),
        ],
        statusType: 'required',
      });
    });
  });

  PARENT_DRESS_RULES.forEach((p) => {
    if (customIds.has(p.id)) return;
    items.push({
      id: p.id,
      category: 'parent',
      categoryLabel: 'แต่งกายผู้ปกครอง',
      title: p.title,
      summary: p.description,
      details: p.examples,
      appliesTo: ['parent'],
      statusType: p.type === 'allowed' ? 'allowed' : 'prohibited',
    });
  });

  REQUIRED_ITEMS.forEach((r) => {
    if (customIds.has(r.id)) return;
    items.push({
      id: r.id,
      category: 'gear',
      categoryLabel: 'ของใช้ & อุปกรณ์',
      title: r.title,
      summary: r.description,
      details: [r.note],
      appliesTo: ['male', 'female', 'junior', 'senior'],
      statusType: 'required',
    });
  });

  PROHIBITED_ITEMS.forEach((p) => {
    if (customIds.has(p.id)) return;
    items.push({
      id: p.id,
      category: 'prohibited',
      categoryLabel: 'ข้อห้ามสำคัญ',
      title: p.title,
      summary: p.description,
      details: [p.note],
      appliesTo: ['male', 'female', 'junior', 'senior'],
      statusType: 'prohibited',
    });
  });

  MOBILE_COMPARISON_RULES.forEach((m, idx) => {
    const fid = `mob-row-${idx + 1}`;
    if (customIds.has(fid)) return;
    items.push({
      id: fid,
      category: 'mobile',
      categoryLabel: 'กฎการใช้มือถือ',
      title: m.topic,
      summary: `ม.ต้น: ${m.juniorRule}`,
      details: [`ม.ปลาย: ${m.seniorRule}`],
      appliesTo: ['male', 'female', 'junior', 'senior'],
      statusType: m.juniorStatus === 'prohibited' ? 'prohibited' : 'caution',
    });
  });

  return items;
}
