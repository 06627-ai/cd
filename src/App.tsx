/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Component, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { CheckSquare, Shield, Sparkles } from 'lucide-react';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
  testConnection,
} from './lib/firebase';
import {
  buildSearchIndex,
  type AudienceRole,
  type CategoryId,
  type GradeLevel,
  type SchoolRuleRecord,
} from './data/rulesData';
import { HeaderAndFilters } from './components/HeaderAndFilters';
import {
  AssemblySection,
  GearSection,
  HairAndAccessoriesSection,
  MobilePolicySection,
  ParentDressSection,
  ProhibitedItemsSection,
  SearchResultsSection,
  UniformSection,
} from './components/RuleSections';
import { ChecklistSection } from './components/ChecklistSection';
import { QuizSection } from './components/QuizSection';
import { AdminStudio, type UserProfileRecord } from './components/AdminStudio';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
          <div className="bg-white border border-rose-200 rounded-3xl p-6 max-w-md w-full text-center">
            <h2 className="font-display text-lg font-bold text-slate-900">
              เกิดข้อผิดพลาดในการเชื่อมต่อข้อมูล
            </h2>
            <p className="text-sm text-slate-600 mt-2 break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 bg-pink-600 text-white text-sm font-semibold rounded-xl cursor-pointer"
            >
              โหลดหน้าใหม่
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function MainApp() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('uniform');
  const [audience, setAudience] = useState<AudienceRole>('male');
  const [gradeLevel, setGradeLevel] = useState<GradeLevel>('junior');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserProfileRecord | null>(null);
  const [isAdminView, setIsAdminView] = useState(false);
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [authError, setAuthError] = useState('');

  const [firestoreRules, setFirestoreRules] = useState<SchoolRuleRecord[]>([]);

  useEffect(() => {
    testConnection();
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) {
        setCurrentUser(null);
        setIsAdminView(false);
        setIsAdminUnlocked(false);
        setAuthReady(true);
        return;
      }

      const userPath = `users/${fbUser.uid}`;
      try {
        const userRef = doc(db, 'users', fbUser.uid);
        const snap = await getDoc(userRef);

        if (snap.exists()) {
          const data = snap.data() as UserProfileRecord;
          setCurrentUser(data);
        } else {
          const isBootstrapped =
            fbUser.emailVerified && fbUser.email === '06627@cds.ac.th';
          const newProfile: UserProfileRecord = {
            uid: fbUser.uid,
            email: fbUser.email || 'unknown@cds.ac.th',
            displayName: fbUser.displayName || 'ผู้ใช้งาน จิตรลดากฎ',
            role: isBootstrapped ? 'admin' : 'student',
            status: 'active',
            audienceType: 'male',
            gradeLevel: 'junior',
          };
          await setDoc(userRef, {
            ...newProfile,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          setCurrentUser(newProfile);
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, userPath);
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const rulesQuery = query(
      collection(db, 'rules'),
      orderBy('order'),
      limit(100)
    );
    const unsubscribe = onSnapshot(
      rulesQuery,
      (snapshot) => {
        const list: SchoolRuleRecord[] = [];
        snapshot.forEach((docSnap) => {
          list.push(docSnap.data() as SchoolRuleRecord);
        });
        setFirestoreRules(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'rules');
      }
    );
    return () => unsubscribe();
  }, []);

  const canAccessAdmin =
    Boolean(currentUser) &&
    currentUser?.status === 'active' &&
    (currentUser?.role === 'admin' || currentUser?.role === 'teacher');

  const handleSignIn = async () => {
    setAuthError('');
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'ไม่สามารถเข้าสู่ระบบได้ในขณะนี้'
      );
    }
  };

  const handleSignOut = async () => {
    setIsAdminView(false);
    setIsAdminUnlocked(false);
    await signOutUser();
  };

  const searchIndex = useMemo(
    () => buildSearchIndex(firestoreRules),
    [firestoreRules]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return searchIndex.filter((item) => {
      const haystack = [
        item.categoryLabel,
        item.title,
        item.summary,
        ...item.details,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchIndex, searchQuery]);

  const handleSelectCategory = (id: CategoryId) => {
    setActiveCategory(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <HeaderAndFilters
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        audience={audience}
        onAudienceChange={setAudience}
        gradeLevel={gradeLevel}
        onGradeLevelChange={setGradeLevel}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        currentUser={currentUser}
        authLoading={!authReady}
        isAdminView={isAdminView && canAccessAdmin}
        canAccessAdmin={canAccessAdmin}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
        onToggleAdminView={() => {
          if (canAccessAdmin) {
            setIsAdminView((prev) => !prev);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
      />

      {authError && (
        <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 pt-4">
          <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl px-4 py-3 text-sm">
            {authError}
          </div>
        </div>
      )}

      {currentUser?.status === 'suspended' && (
        <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 pt-4">
          <div className="bg-rose-100 border border-rose-300 text-rose-900 rounded-2xl px-5 py-3.5 text-sm font-medium">
            บัญชีของคุณถูกระงับสิทธิ์ชั่วคราวโดยผู้ดูแลระบบ กรุณาติดต่อคุณครูหรือผู้ดูแลระบบ
          </div>
        </div>
      )}

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {isAdminView && canAccessAdmin && currentUser ? (
          <AdminStudio
            currentUser={currentUser}
            firestoreRules={firestoreRules}
            isUnlocked={isAdminUnlocked}
            onUnlock={() => setIsAdminUnlocked(true)}
            onLock={() => setIsAdminUnlocked(false)}
            onExitToStudentFeed={() => setIsAdminView(false)}
          />
        ) : searchQuery.trim() ? (
          <SearchResultsSection
            query={searchQuery.trim()}
            results={searchResults}
            onJumpToCategory={handleSelectCategory}
            onClearSearch={() => setSearchQuery('')}
          />
        ) : (
          <>
            {activeCategory === 'assembly' && (
              <AssemblySection firestoreRules={firestoreRules} />
            )}
            {activeCategory === 'uniform' && (
              <UniformSection
                audience={audience}
                gradeLevel={gradeLevel}
                onAudienceChange={setAudience}
                firestoreRules={firestoreRules}
              />
            )}
            {activeCategory === 'hair' && (
              <HairAndAccessoriesSection
                audience={audience}
                onAudienceChange={setAudience}
              />
            )}
            {activeCategory === 'gear' && <GearSection />}
            {activeCategory === 'prohibited' && (
              <ProhibitedItemsSection firestoreRules={firestoreRules} />
            )}
            {activeCategory === 'parent' && (
              <ParentDressSection firestoreRules={firestoreRules} />
            )}
            {activeCategory === 'mobile' && (
              <MobilePolicySection
                gradeLevel={gradeLevel}
                onGradeLevelChange={setGradeLevel}
                firestoreRules={firestoreRules}
              />
            )}
            {activeCategory === 'checklist' && (
              <ChecklistSection audience={audience} gradeLevel={gradeLevel} />
            )}
            {activeCategory === 'quiz' && <QuizSection />}
          </>
        )}
      </main>

      {/* Prototype Footer Bar */}
      <footer className="bg-white border-t border-slate-200 mt-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center shrink-0">
              <span className="text-sm font-bold text-rose-600">จ.ด.</span>
            </div>
            <div>
              <p className="font-display font-bold text-sm text-slate-900">
                โรงเรียนจิตรลดา · จิตรลดากฎ.cds
              </p>
              <p className="text-[11px] text-slate-500">
                คู่มือระเบียบปฏิบัตินักเรียน ฉบับประยุกต์ใช้ออนไลน์ · สไตล์ Whimsy ทันสมัย
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setIsAdminView(false);
                setSearchQuery('');
                handleSelectCategory('checklist');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 text-xs font-bold cursor-pointer"
            >
              <CheckSquare className="w-3.5 h-3.5" />
              <span>ตรวจความพร้อม</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsAdminView(false);
                setSearchQuery('');
                handleSelectCategory('quiz');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-700 text-xs font-bold cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>ทดสอบกฎ</span>
            </button>
            {canAccessAdmin && (
              <button
                type="button"
                onClick={() => {
                  setIsAdminView(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-700 text-xs font-bold cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>ฟีดแอดมิน</span>
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <MainApp />
    </AppErrorBoundary>
  );
}
