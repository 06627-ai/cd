import React, { useEffect, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  CheckCircle2,
  Database,
  Edit3,
  KeyRound,
  Lock,
  Plus,
  Shield,
  ShieldAlert,
  Trash2,
  Unlock,
  UserCheck,
  UserCog,
  Users,
  X,
} from 'lucide-react';
import {
  auth,
  db,
  handleFirestoreError,
  hashPasscode,
  OperationType,
} from '../lib/firebase';
import {
  buildDefaultSeedRules,
  CATEGORIES,
  type RuleCategoryId,
  type SchoolRuleRecord,
} from '../data/rulesData';

export interface UserProfileRecord {
  uid: string;
  email: string;
  displayName: string;
  role: 'student' | 'parent' | 'teacher' | 'admin';
  status: 'active' | 'suspended';
  audienceType: 'male' | 'female' | 'parent';
  gradeLevel: 'junior' | 'senior';
}

interface AdminPasscodeRecord {
  uid: string;
  passcodeHash: string;
  hint: string;
}

interface AdminStudioProps {
  currentUser: UserProfileRecord;
  firestoreRules: SchoolRuleRecord[];
  isUnlocked: boolean;
  onUnlock: () => void;
  onLock: () => void;
  onExitToStudentFeed: () => void;
}

type AdminTab = 'rules' | 'accounts' | 'passcode';

export const AdminStudio: React.FC<AdminStudioProps> = ({
  currentUser,
  firestoreRules,
  isUnlocked,
  onUnlock,
  onLock,
  onExitToStudentFeed,
}) => {
  const [passcodeRecord, setPasscodeRecord] = useState<AdminPasscodeRecord | null>(null);
  const [passcodeLoading, setPasscodeLoading] = useState(true);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeConfirm, setPasscodeConfirm] = useState('');
  const [passcodeHintInput, setPasscodeHintInput] = useState('');
  const [passcodeError, setPasscodeError] = useState('');
  const [passcodeBusy, setPasscodeBusy] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('rules');
  const [selectedRuleCategory, setSelectedRuleCategory] = useState<RuleCategoryId | 'all'>('all');

  // Rule Editor State
  const [editingRule, setEditingRule] = useState<SchoolRuleRecord | null>(null);
  const [isCreatingRule, setIsCreatingRule] = useState(false);
  const [formTitle, setFormTitle] = useState('');
  const [formSummary, setFormSummary] = useState('');
  const [formBadge, setFormBadge] = useState('');
  const [formCategory, setFormCategory] = useState<RuleCategoryId>('assembly');
  const [formGender, setFormGender] = useState<'male' | 'female' | 'both'>('both');
  const [formLevel, setFormLevel] = useState<'junior' | 'senior' | 'both'>('both');
  const [formStatusTag, setFormStatusTag] = useState<'allowed' | 'prohibited' | 'required' | 'conditional'>('required');
  const [formPointsText, setFormPointsText] = useState('');
  const [ruleBusy, setRuleBusy] = useState(false);
  const [ruleFeedback, setRuleFeedback] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Account Management State
  const [accounts, setAccounts] = useState<UserProfileRecord[]>([]);
  const [accountsLoading, setAccountsLoading] = useState(false);
  const [accountSearch, setAccountSearch] = useState('');
  const [accountFeedback, setAccountFeedback] = useState('');
  const [passcodeTargetUser, setPasscodeTargetUser] = useState<UserProfileRecord | null>(null);
  const [targetUserNewPasscode, setTargetUserNewPasscode] = useState('');
  const [targetUserHint, setTargetUserHint] = useState('');

  // Load current admin's personal passcode record
  useEffect(() => {
    let active = true;
    const loadPasscode = async () => {
      setPasscodeLoading(true);
      const path = `adminPasscodes/${currentUser.uid}`;
      try {
        const snap = await getDoc(doc(db, 'adminPasscodes', currentUser.uid));
        if (!active) return;
        if (snap.exists()) {
          setPasscodeRecord(snap.data() as AdminPasscodeRecord);
        } else {
          setPasscodeRecord(null);
        }
      } catch (err) {
        if (active) handleFirestoreError(err, OperationType.GET, path);
      } finally {
        if (active) setPasscodeLoading(false);
      }
    };
    loadPasscode();
    return () => {
      active = false;
    };
  }, [currentUser.uid]);

  // Load all user accounts when Accounts tab is opened
  const loadAccounts = async () => {
    setAccountsLoading(true);
    const path = 'users';
    try {
      const q = query(collection(db, 'users'), orderBy('displayName'), limit(100));
      const snap = await getDocs(q);
      const rows: UserProfileRecord[] = [];
      snap.forEach((d) => {
        rows.push(d.data() as UserProfileRecord);
      });
      setAccounts(rows);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, path);
    } finally {
      setAccountsLoading(false);
    }
  };

  useEffect(() => {
    if (isUnlocked && activeTab === 'accounts') {
      loadAccounts();
    }
  }, [isUnlocked, activeTab]);

  // Handle Passcode Creation (First Time)
  const handleCreatePersonalPasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasscodeError('');
    if (passcodeInput.trim().length < 4) {
      setPasscodeError('กรุณาตั้งรหัสส่วนตัวแอดมินอย่างน้อย 4 ตัวอักษรหรือตัวเลข');
      return;
    }
    if (passcodeInput !== passcodeConfirm) {
      setPasscodeError('รหัสส่วนตัวทั้งสองช่องไม่ตรงกัน');
      return;
    }
    setPasscodeBusy(true);
    const path = `adminPasscodes/${currentUser.uid}`;
    try {
      const digest = await hashPasscode(passcodeInput);
      const payload = {
        uid: currentUser.uid,
        passcodeHash: digest,
        hint: passcodeHintInput.trim().slice(0, 120),
        updatedBy: auth.currentUser?.uid || currentUser.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'adminPasscodes', currentUser.uid), payload);
      setPasscodeRecord({
        uid: currentUser.uid,
        passcodeHash: digest,
        hint: passcodeHintInput.trim(),
      });
      setPasscodeInput('');
      setPasscodeConfirm('');
      setPasscodeHintInput('');
      onUnlock();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    } finally {
      setPasscodeBusy(false);
    }
  };

  // Handle Passcode Verification
  const handleVerifyPersonalPasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasscodeError('');
    if (!passcodeRecord) return;
    setPasscodeBusy(true);
    try {
      const digest = await hashPasscode(passcodeInput);
      if (digest === passcodeRecord.passcodeHash) {
        setPasscodeInput('');
        onUnlock();
      } else {
        setPasscodeError('รหัสส่วนตัวไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง');
      }
    } finally {
      setPasscodeBusy(false);
    }
  };

  // Update My Own Passcode
  const handleUpdateMyPasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasscodeError('');
    if (passcodeInput.trim().length < 4) {
      setPasscodeError('รหัสส่วนตัวใหม่ต้องมีอย่างน้อย 4 ตัวอักษรหรือตัวเลข');
      return;
    }
    if (passcodeInput !== passcodeConfirm) {
      setPasscodeError('รหัสส่วนตัวใหม่ทั้งสองช่องไม่ตรงกัน');
      return;
    }
    setPasscodeBusy(true);
    const path = `adminPasscodes/${currentUser.uid}`;
    try {
      const digest = await hashPasscode(passcodeInput);
      await updateDoc(doc(db, 'adminPasscodes', currentUser.uid), {
        passcodeHash: digest,
        hint: passcodeHintInput.trim().slice(0, 120),
        updatedBy: auth.currentUser?.uid || currentUser.uid,
        updatedAt: serverTimestamp(),
      });
      setPasscodeRecord({
        uid: currentUser.uid,
        passcodeHash: digest,
        hint: passcodeHintInput.trim(),
      });
      setPasscodeInput('');
      setPasscodeConfirm('');
      setPasscodeHintInput('');
      setRuleFeedback('อัปเดตรหัสส่วนตัวแอดมินของคุณเรียบร้อยแล้ว');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    } finally {
      setPasscodeBusy(false);
    }
  };

  // Seed Default Rules to Firestore
  const handleSeedDefaultRules = async () => {
    setRuleBusy(true);
    setRuleFeedback('');
    const defaults = buildDefaultSeedRules();
    const existingIds = new Set(firestoreRules.map((r) => r.id));
    const missing = defaults.filter((d) => !existingIds.has(d.id));
    if (missing.length === 0) {
      setRuleFeedback('กฎมาตรฐานทั้งหมดถูกนำเข้าสู่ฐานข้อมูลเรียบร้อยแล้ว');
      setRuleBusy(false);
      return;
    }
    try {
      const batch = writeBatch(db);
      missing.forEach((rule) => {
        const ref = doc(db, 'rules', rule.id);
        batch.set(ref, {
          id: rule.id,
          category: rule.category,
          title: rule.title,
          summary: rule.summary,
          points: rule.points,
          badge: rule.badge,
          gender: rule.gender,
          level: rule.level,
          statusTag: rule.statusTag,
          order: rule.order,
          updatedBy: currentUser.uid,
          updatedByName: currentUser.displayName,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });
      await batch.commit();
      setRuleFeedback(`นำเข้ากฎมาตรฐาน ${missing.length} ข้อเข้าฐานข้อมูลสำเร็จ`);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'rules');
    } finally {
      setRuleBusy(false);
    }
  };

  const openCreateRuleModal = () => {
    setEditingRule(null);
    setIsCreatingRule(true);
    setFormTitle('');
    setFormSummary('');
    setFormBadge('ประกาศใหม่');
    setFormCategory(selectedRuleCategory === 'all' ? 'assembly' : selectedRuleCategory);
    setFormGender('both');
    setFormLevel('both');
    setFormStatusTag('required');
    setFormPointsText('');
  };

  const openEditRuleModal = (rule: SchoolRuleRecord) => {
    setIsCreatingRule(false);
    setEditingRule(rule);
    setFormTitle(rule.title);
    setFormSummary(rule.summary);
    setFormBadge(rule.badge);
    setFormCategory(rule.category);
    setFormGender(rule.gender);
    setFormLevel(rule.level);
    setFormStatusTag(rule.statusTag);
    setFormPointsText(rule.points.join('\n'));
  };

  const handleSaveRule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formSummary.trim()) return;
    setRuleBusy(true);
    setRuleFeedback('');
    const pointsArray = formPointsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 20);

    try {
      if (editingRule) {
        const ref = doc(db, 'rules', editingRule.id);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          await updateDoc(ref, {
            category: formCategory,
            title: formTitle.trim().slice(0, 200),
            summary: formSummary.trim().slice(0, 600),
            points: pointsArray,
            badge: (formBadge.trim() || 'ระเบียบทั่วไป').slice(0, 80),
            gender: formGender,
            level: formLevel,
            statusTag: formStatusTag,
            order: editingRule.order,
            updatedBy: currentUser.uid,
            updatedByName: currentUser.displayName.slice(0, 120),
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(ref, {
            id: editingRule.id,
            category: formCategory,
            title: formTitle.trim().slice(0, 200),
            summary: formSummary.trim().slice(0, 600),
            points: pointsArray,
            badge: (formBadge.trim() || 'ระเบียบทั่วไป').slice(0, 80),
            gender: formGender,
            level: formLevel,
            statusTag: formStatusTag,
            order: editingRule.order,
            updatedBy: currentUser.uid,
            updatedByName: currentUser.displayName.slice(0, 120),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
        setRuleFeedback(`บันทึกการแก้ไข "${formTitle.trim()}" เรียบร้อยแล้ว`);
      } else {
        const newId = `rule_${Date.now()}`;
        await setDoc(doc(db, 'rules', newId), {
          id: newId,
          category: formCategory,
          title: formTitle.trim().slice(0, 200),
          summary: formSummary.trim().slice(0, 600),
          points: pointsArray,
          badge: (formBadge.trim() || 'ประกาศใหม่').slice(0, 80),
          gender: formGender,
          level: formLevel,
          statusTag: formStatusTag,
          order: firestoreRules.length + 100,
          updatedBy: currentUser.uid,
          updatedByName: currentUser.displayName.slice(0, 120),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setRuleFeedback(`เพิ่มกฎใหม่ "${formTitle.trim()}" เข้าฟีดนักเรียนเรียบร้อยแล้ว`);
      }
      setEditingRule(null);
      setIsCreatingRule(false);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'rules');
    } finally {
      setRuleBusy(false);
    }
  };

  const handleDeleteRule = async (id: string) => {
    setRuleBusy(true);
    const path = `rules/${id}`;
    try {
      await deleteDoc(doc(db, 'rules', id));
      setConfirmDeleteId(null);
      setRuleFeedback('ลบรายการกฎออกจากฐานข้อมูลแล้ว');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    } finally {
      setRuleBusy(false);
    }
  };

  const handleUpdateUserAccount = async (
    target: UserProfileRecord,
    updates: Partial<Pick<UserProfileRecord, 'role' | 'status' | 'gradeLevel'>>
  ) => {
    setAccountFeedback('');
    const path = `users/${target.uid}`;
    try {
      await updateDoc(doc(db, 'users', target.uid), {
        ...updates,
        updatedAt: serverTimestamp(),
      });
      setAccounts((prev) =>
        prev.map((acc) => (acc.uid === target.uid ? { ...acc, ...updates } : acc))
      );
      setAccountFeedback(`อัปเดตบัญชีของ ${target.displayName} เรียบร้อยแล้ว`);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  const handleSetTargetUserPasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcodeTargetUser || targetUserNewPasscode.trim().length < 4) return;
    const path = `adminPasscodes/${passcodeTargetUser.uid}`;
    try {
      const digest = await hashPasscode(targetUserNewPasscode);
      const ref = doc(db, 'adminPasscodes', passcodeTargetUser.uid);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        await updateDoc(ref, {
          passcodeHash: digest,
          hint: targetUserHint.trim().slice(0, 120),
          updatedBy: currentUser.uid,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(ref, {
          uid: passcodeTargetUser.uid,
          passcodeHash: digest,
          hint: targetUserHint.trim().slice(0, 120),
          updatedBy: currentUser.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      setAccountFeedback(`ตั้งรหัสส่วนตัวให้ ${passcodeTargetUser.displayName} เรียบร้อยแล้ว`);
      setPasscodeTargetUser(null);
      setTargetUserNewPasscode('');
      setTargetUserHint('');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  // Locked Screen: Require Personal Admin Passcode Always
  if (!isUnlocked) {
    return (
      <div className="max-w-lg mx-auto py-8">
        <div className="bg-white border border-pink-200 rounded-3xl p-7 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-pink-500 via-orange-400 to-amber-400 text-white flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-pink-600">
                พื้นที่เฉพาะคุณครูและผู้ดูแลระบบ
              </p>
              <h2 className="font-display text-xl font-bold text-slate-900">
                ยืนยันรหัสส่วนตัวแอดมิน
              </h2>
            </div>
          </div>

          <p className="text-sm text-slate-600 mb-6 leading-relaxed">
            บัญชีที่เข้าสู่ระบบ: <strong className="text-slate-900">{currentUser.displayName}</strong> ({currentUser.email})
          </p>

          {passcodeLoading ? (
            <div className="py-8 text-center text-sm text-slate-500">
              กำลังตรวจสอบรหัสส่วนตัวแอดมิน...
            </div>
          ) : passcodeRecord ? (
            <form onSubmit={handleVerifyPersonalPasscode} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  รหัสส่วนตัวของคุณ
                </label>
                <input
                  type="password"
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="กรอกรหัสส่วนตัวแอดมิน"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-pink-500 focus:outline-none text-slate-900"
                />
                {passcodeRecord.hint && (
                  <p className="text-xs text-slate-500 mt-1.5">
                    คำใบ้รหัสส่วนตัว: {passcodeRecord.hint}
                  </p>
                )}
              </div>

              {passcodeError && (
                <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
                  {passcodeError}
                </p>
              )}

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={passcodeBusy}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-pink-600 to-orange-500 hover:from-pink-700 hover:to-orange-600 text-white font-semibold rounded-xl transition-all cursor-pointer disabled:opacity-60"
                >
                  <Unlock className="w-4 h-4" />
                  <span>{passcodeBusy ? 'กำลังตรวจสอบ...' : 'เข้าสู่ฟีดแอดมิน'}</span>
                </button>
                <button
                  type="button"
                  onClick={onExitToStudentFeed}
                  className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors cursor-pointer"
                >
                  กลับฟีดนักเรียน
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleCreatePersonalPasscode} className="space-y-4">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900">
                คุณยังไม่ได้ตั้งรหัสส่วนตัวแอดมิน กรุณาตั้งรหัสส่วนตัวครั้งแรกเพื่อป้องกันการแก้ไขกฎโดยไม่ได้รับอนุญาต
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  ตั้งรหัสส่วนตัวแอดมิน (อย่างน้อย 4 ตัวอักษร/ตัวเลข)
                </label>
                <input
                  type="password"
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="เช่น รหัส PIN 6 หลักหรือรหัสผ่านส่วนตัว"
                  required
                  minLength={4}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-pink-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  ยืนยันรหัสส่วนตัวอีกครั้ง
                </label>
                <input
                  type="password"
                  value={passcodeConfirm}
                  onChange={(e) => setPasscodeConfirm(e.target.value)}
                  placeholder="กรอกรหัสส่วนตัวซ้ำอีกครั้ง"
                  required
                  minLength={4}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-pink-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  คำใบ้ช่วยจำ (ไม่บังคับ)
                </label>
                <input
                  type="text"
                  value={passcodeHintInput}
                  onChange={(e) => setPasscodeHintInput(e.target.value)}
                  placeholder="เช่น เลขห้องพักครู หรือวันเกิดย่อ"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-pink-500 focus:outline-none"
                />
              </div>

              {passcodeError && (
                <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
                  {passcodeError}
                </p>
              )}

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={passcodeBusy}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-pink-600 to-orange-500 text-white font-semibold rounded-xl cursor-pointer disabled:opacity-60"
                >
                  <KeyRound className="w-4 h-4" />
                  <span>{passcodeBusy ? 'กำลังบันทึก...' : 'บันทึกรหัสและเข้าสู่ฟีดแอดมิน'}</span>
                </button>
                <button
                  type="button"
                  onClick={onExitToStudentFeed}
                  className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl cursor-pointer"
                >
                  ยกเลิก
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  }

  // Merge default rules with Firestore rules so Admin can edit any rule cleanly
  const mergedRulesMap = new Map<string, SchoolRuleRecord>();
  buildDefaultSeedRules().forEach((r) => mergedRulesMap.set(r.id, r));
  firestoreRules.forEach((r) => mergedRulesMap.set(r.id, { ...r, isDefault: false }));
  const allEditableRules = Array.from(mergedRulesMap.values()).sort(
    (a, b) => a.order - b.order
  );

  const visibleRules =
    selectedRuleCategory === 'all'
      ? allEditableRules
      : allEditableRules.filter((r) => r.category === selectedRuleCategory);

  const filteredAccounts = accounts.filter((acc) => {
    const q = accountSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      acc.displayName.toLowerCase().includes(q) ||
      acc.email.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Admin Studio Header Banner (Distinct from Student Feed) */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300 mb-2">
              <Shield className="w-4 h-4" />
              <span>ฟีดแอดมิน · คุณครูและผู้ดูแลระบบ ({currentUser.displayName})</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              ศูนย์จัดการกฎระเบียบและดูแลบัญชีผู้ใช้งาน
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-1.5">
              การแก้ไขกฎในหน้านี้จะซิงก์ไปยังฟีดของนักเรียนและผู้ปกครองทันที · นักเรียนไม่สามารถเข้าถึงหน้านี้ได้
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onLock}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-100 text-sm font-medium rounded-xl transition-colors cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>ล็อกรหัสแอดมิน</span>
            </button>
            <button
              type="button"
              onClick={onExitToStudentFeed}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-slate-900 hover:bg-slate-100 text-sm font-semibold rounded-xl transition-colors cursor-pointer"
            >
              <span>ดูฟีดฝั่งนักเรียน</span>
            </button>
          </div>
        </div>

        {/* Admin Sub-Navigation */}
        <div className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('rules')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'rules'
                ? 'bg-gradient-to-r from-pink-500 to-orange-500 text-white'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <Edit3 className="w-4 h-4" />
            <span>แก้ไข/เพิ่มกฎระเบียบ ({allEditableRules.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('accounts')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'accounts'
                ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>ดูแลบัญชีผู้ใช้งาน</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setRuleFeedback('');
              setPasscodeError('');
              setActiveTab('passcode');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'passcode'
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <KeyRound className="w-4 h-4" />
            <span>เปลี่ยนรหัสส่วนตัวของฉัน</span>
          </button>
        </div>
      </div>

      {/* TAB 1: RULES MANAGEMENT */}
      {activeTab === 'rules' && (
        <div className="space-y-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedRuleCategory('all')}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium cursor-pointer ${
                  selectedRuleCategory === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                ทั้งหมด
              </button>
              {CATEGORIES.filter((c) =>
                ['assembly', 'uniform', 'parent', 'prohibited', 'mobile'].includes(c.id)
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedRuleCategory(cat.id as RuleCategoryId)}
                  className={`px-3.5 py-2 rounded-xl text-sm font-medium cursor-pointer ${
                    selectedRuleCategory === cat.id
                      ? 'bg-pink-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat.shortLabel}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleSeedDefaultRules}
                disabled={ruleBusy}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-amber-50 border border-amber-200 text-amber-900 hover:bg-amber-100 text-sm font-medium rounded-xl cursor-pointer disabled:opacity-50"
              >
                <Database className="w-4 h-4" />
                <span>ซิงก์กฎมาตรฐานเข้าฐานข้อมูล ({firestoreRules.length} ข้อออนไลน์)</span>
              </button>

              <button
                type="button"
                onClick={openCreateRuleModal}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white text-sm font-semibold rounded-xl cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>เพิ่มกฎใหม่</span>
              </button>
            </div>
          </div>

          {ruleFeedback && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 px-5 py-3.5 rounded-xl text-sm flex items-center justify-between gap-3">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                {ruleFeedback}
              </span>
              <button
                type="button"
                onClick={() => setRuleFeedback('')}
                className="text-emerald-700 hover:text-emerald-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Rules List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleRules.map((rule) => {
              const isSynced = !rule.isDefault;
              return (
                <div
                  key={rule.id}
                  className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                      <span>
                        {CATEGORIES.find((c) => c.id === rule.category)?.shortLabel} · {rule.badge}
                      </span>
                      <span
                        className={`font-semibold ${
                          isSynced ? 'text-emerald-700' : 'text-amber-700'
                        }`}
                      >
                        {isSynced ? 'แก้ไข/ออนไลน์แล้ว' : 'กฎตั้งต้น'}
                      </span>
                    </div>
                    <h3 className="font-semibold text-slate-900 text-base">
                      {rule.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1 line-clamp-2">
                      {rule.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
                    <span className="text-xs text-slate-500">
                      {rule.updatedByName ? `อัปเดตโดย ${rule.updatedByName}` : 'พร้อมแก้ไข'}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditRuleModal(rule)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-semibold rounded-lg cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>แก้ไข</span>
                      </button>

                      {isSynced &&
                        (confirmDeleteId === rule.id ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleDeleteRule(rule.id)}
                              className="px-2.5 py-1.5 bg-red-600 text-white text-xs font-semibold rounded-lg cursor-pointer"
                            >
                              ยืนยันลบ
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2.5 py-1.5 bg-slate-100 text-slate-700 text-xs rounded-lg cursor-pointer"
                            >
                              ยกเลิก
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(rule.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>ลบ</span>
                          </button>
                        ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: USER ACCOUNTS MANAGEMENT */}
      {activeTab === 'accounts' && (
        <div className="space-y-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                ระบบดูแลบัญชีผู้ใช้งาน ({accounts.length} บัญชี)
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                กำหนดสิทธิ์คุณครู/แอดมิน ระงับบัญชี และตั้งรหัสส่วนตัวให้ครูผู้ดูแลกฎแต่ละคน
              </p>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="search"
                value={accountSearch}
                onChange={(e) => setAccountSearch(e.target.value)}
                placeholder="ค้นหาชื่อหรืออีเมล..."
                className="px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-sky-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={loadAccounts}
                className="px-4 py-2.5 text-sm font-medium bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer"
              >
                รีเฟรช
              </button>
            </div>
          </div>

          {accountFeedback && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 px-5 py-3.5 rounded-xl text-sm flex items-center justify-between">
              <span>{accountFeedback}</span>
              <button
                type="button"
                onClick={() => setAccountFeedback('')}
                className="cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {accountsLoading ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-slate-500">
              กำลังโหลดรายชื่อบัญชีผู้ใช้งาน...
            </div>
          ) : (
            <div className="space-y-3">
              {filteredAccounts.map((acc) => {
                const isSelf = acc.uid === currentUser.uid;
                const isAdminRole = acc.role === 'admin' || acc.role === 'teacher';
                return (
                  <div
                    key={acc.uid}
                    className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          acc.status === 'suspended'
                            ? 'bg-red-100 text-red-700'
                            : isAdminRole
                              ? 'bg-pink-100 text-pink-700'
                              : 'bg-sky-100 text-sky-700'
                        }`}
                      >
                        {isAdminRole ? (
                          <UserCog className="w-5 h-5" />
                        ) : (
                          <UserCheck className="w-5 h-5" />
                        )}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-semibold text-slate-900">
                            {acc.displayName} {isSelf ? '(คุณ)' : ''}
                          </h4>
                          <span
                            className={`text-xs font-semibold ${
                              acc.status === 'suspended'
                                ? 'text-red-700'
                                : 'text-emerald-700'
                            }`}
                          >
                            · {acc.status === 'suspended' ? 'ถูกระงับการใช้งาน' : 'ใช้งานปกติ'}
                          </span>
                        </div>
                        <p className="text-sm text-slate-500">{acc.email}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <select
                        aria-label={`บทบาทของ ${acc.displayName}`}
                        value={acc.role}
                        onChange={(e) =>
                          handleUpdateUserAccount(acc, {
                            role: e.target.value as UserProfileRecord['role'],
                          })
                        }
                        className="px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-800 cursor-pointer"
                      >
                        <option value="student">นักเรียน (Student)</option>
                        <option value="parent">ผู้ปกครอง (Parent)</option>
                        <option value="teacher">คุณครู (Teacher/Admin)</option>
                        <option value="admin">ผู้ดูแลระบบ (Admin)</option>
                      </select>

                      <select
                        aria-label={`ระดับชั้นของ ${acc.displayName}`}
                        value={acc.gradeLevel}
                        onChange={(e) =>
                          handleUpdateUserAccount(acc, {
                            gradeLevel: e.target.value as 'junior' | 'senior',
                          })
                        }
                        className="px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 cursor-pointer"
                      >
                        <option value="junior">ม.ต้น</option>
                        <option value="senior">ม.ปลาย</option>
                      </select>

                      {isAdminRole && (
                        <button
                          type="button"
                          onClick={() => {
                            setPasscodeTargetUser(acc);
                            setTargetUserNewPasscode('');
                            setTargetUserHint('');
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-2 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-semibold rounded-xl border border-amber-200 cursor-pointer"
                        >
                          <KeyRound className="w-3.5 h-3.5" />
                          <span>ตั้งรหัสส่วนตัว</span>
                        </button>
                      )}

                      {!isSelf && (
                        <button
                          type="button"
                          onClick={() =>
                            handleUpdateUserAccount(acc, {
                              status: acc.status === 'active' ? 'suspended' : 'active',
                            })
                          }
                          className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border cursor-pointer ${
                            acc.status === 'active'
                              ? 'bg-red-50 hover:bg-red-100 text-red-700 border-red-200'
                              : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200'
                          }`}
                        >
                          <ShieldAlert className="w-3.5 h-3.5" />
                          <span>{acc.status === 'active' ? 'ระงับบัญชี' : 'ปลดระงับ'}</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: MY PERSONAL PASSCODE */}
      {activeTab === 'passcode' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 max-w-xl">
          <h3 className="font-display text-xl font-bold text-slate-900 mb-2">
            เปลี่ยนรหัสส่วนตัวแอดมินของคุณ
          </h3>
          <p className="text-sm text-slate-600 mb-5">
            รหัสส่วนตัวนี้ใช้ยืนยันตัวตนทุกครั้งก่อนเข้าแก้ไขกฎหรือจัดการบัญชีผู้อื่น
          </p>
          <form onSubmit={handleUpdateMyPasscode} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                รหัสส่วนตัวใหม่
              </label>
              <input
                type="password"
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                required
                minLength={4}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-amber-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                ยืนยันรหัสส่วนตัวใหม่
              </label>
              <input
                type="password"
                value={passcodeConfirm}
                onChange={(e) => setPasscodeConfirm(e.target.value)}
                required
                minLength={4}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-amber-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                คำใบ้ใหม่ (ไม่บังคับ)
              </label>
              <input
                type="text"
                value={passcodeHintInput}
                onChange={(e) => setPasscodeHintInput(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-amber-500 focus:outline-none"
              />
            </div>

            {passcodeError && (
              <p className="text-sm text-red-700 bg-red-50 rounded-xl px-4 py-2.5">
                {passcodeError}
              </p>
            )}
            {ruleFeedback && (
              <p className="text-sm text-emerald-700 bg-emerald-50 rounded-xl px-4 py-2.5">
                {ruleFeedback}
              </p>
            )}

            <button
              type="submit"
              disabled={passcodeBusy}
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-xl cursor-pointer"
            >
              {passcodeBusy ? 'กำลังบันทึก...' : 'บันทึกรหัสส่วนตัวใหม่'}
            </button>
          </form>
        </div>
      )}

      {/* Modal: Create / Edit Rule */}
      {(isCreatingRule || editingRule) && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-xl">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <h3 className="font-display text-xl font-bold text-slate-900">
                {editingRule ? 'แก้ไขกฎระเบียบ' : 'เพิ่มกฎระเบียบใหม่'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setEditingRule(null);
                  setIsCreatingRule(false);
                }}
                className="p-2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveRule} className="space-y-4 mt-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    หมวดหมู่
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as RuleCategoryId)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                  >
                    {CATEGORIES.filter((c) =>
                      ['assembly', 'uniform', 'parent', 'prohibited', 'mobile'].includes(c.id)
                    ).map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    ป้ายกำกับเวลา / กลุ่มเป้าหมาย
                  </label>
                  <input
                    type="text"
                    value={formBadge}
                    onChange={(e) => setFormBadge(e.target.value)}
                    placeholder="เช่น ก่อน 07.45 น., ผู้ปกครองชาย, ม.ต้น"
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  หัวข้อกฎ
                </label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  required
                  maxLength={200}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  สรุปใจความสำคัญ
                </label>
                <textarea
                  value={formSummary}
                  onChange={(e) => setFormSummary(e.target.value)}
                  required
                  rows={2}
                  maxLength={600}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    เพศ
                  </label>
                  <select
                    value={formGender}
                    onChange={(e) => setFormGender(e.target.value as 'male' | 'female' | 'both')}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm"
                  >
                    <option value="both">ชายและหญิง</option>
                    <option value="male">เฉพาะชาย</option>
                    <option value="female">เฉพาะหญิง</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    ระดับชั้น
                  </label>
                  <select
                    value={formLevel}
                    onChange={(e) => setFormLevel(e.target.value as 'junior' | 'senior' | 'both')}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm"
                  >
                    <option value="both">ทั้ง ม.ต้น และ ม.ปลาย</option>
                    <option value="junior">เฉพาะ ม.ต้น</option>
                    <option value="senior">เฉพาะ ม.ปลาย</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    สถานะกฎ
                  </label>
                  <select
                    value={formStatusTag}
                    onChange={(e) =>
                      setFormStatusTag(
                        e.target.value as 'allowed' | 'prohibited' | 'required' | 'conditional'
                      )
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm"
                  >
                    <option value="required">ข้อปฏิบัติบังคับ</option>
                    <option value="allowed">อนุญาต</option>
                    <option value="conditional">ตามเงื่อนไข / ขออนุญาต</option>
                    <option value="prohibited">ข้อห้ามเด็ดขาด</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  รายละเอียดข้อปฏิบัติย่อย (บรรทัดละ 1 ข้อ)
                </label>
                <textarea
                  value={formPointsText}
                  onChange={(e) => setFormPointsText(e.target.value)}
                  rows={4}
                  placeholder="พิมพ์รายละเอียดทีละบรรทัด..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setEditingRule(null);
                    setIsCreatingRule(false);
                  }}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={ruleBusy}
                  className="px-5 py-2.5 bg-gradient-to-r from-pink-600 to-orange-500 text-white font-semibold rounded-xl cursor-pointer disabled:opacity-60"
                >
                  {ruleBusy ? 'กำลังบันทึก...' : 'บันทึกกฎระเบียบ'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Set Target Admin/Teacher Personal Passcode */}
      {passcodeTargetUser && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-display text-lg font-bold text-slate-900">
                ตั้งรหัสส่วนตัวให้ {passcodeTargetUser.displayName}
              </h3>
              <button
                type="button"
                onClick={() => setPasscodeTargetUser(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSetTargetUserPasscode} className="space-y-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  รหัสส่วนตัวใหม่ (อย่างน้อย 4 ตัว)
                </label>
                <input
                  type="password"
                  value={targetUserNewPasscode}
                  onChange={(e) => setTargetUserNewPasscode(e.target.value)}
                  required
                  minLength={4}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  คำใบ้สำหรับคุณครู/แอดมินท่านนี้
                </label>
                <input
                  type="text"
                  value={targetUserHint}
                  onChange={(e) => setTargetUserHint(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>
              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setPasscodeTargetUser(null)}
                  className="px-4 py-2 bg-slate-100 rounded-xl text-sm font-medium cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-sm font-semibold cursor-pointer"
                >
                  บันทึกรหัสส่วนตัว
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
