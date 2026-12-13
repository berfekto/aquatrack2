'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Waves,
  Users,
  CalendarDays,
  GraduationCap,
  CreditCard,
  X,
  LogOut,
  BookOpen,
  CheckSquare,
  BellRing,
  Award,
  Camera,
  Sun,
  Moon,
  LayoutGrid,
  MapPin,
  Download,
} from 'lucide-react';
import { ProfileModal } from '@/components/profile/ProfileModal';

export function Sidebar() {
  const {
    currentUser,
    logout,
    setActiveTab,
    currentRole,
    mobileMenuOpen,
    setMobileMenuOpen,
  } = useApp();

  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isDarkMenu, setIsDarkMenu] = useState(false);

  const isCoachOrAsst = currentRole === 'coach' || currentRole === 'assistant';

  const handleNavigate = (tabId: string, sectionId?: string) => {
    setActiveTab(tabId);
    if (sectionId && typeof window !== 'undefined') {
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('aquatrack:navigate-section', { detail: sectionId }));
      }, 30);
    }
    setMobileMenuOpen(false);
  };

  const hrGridTiles = [
    { id: 'home_grid', tab: 'hr_dashboard', section: 'home_grid', label: 'الرئيسية', sub: 'كل الأقسام', icon: LayoutGrid },
    { id: 'swimmers', tab: 'hr_dashboard', section: 'swimmers_oversight', label: 'اللاعبون', sub: 'الصور والواتساب', icon: GraduationCap },
    { id: 'roll_call', tab: 'hr_dashboard', section: 'daily_roll_call', label: 'كراسة الغياب', sub: 'والتقييم الفني', icon: BookOpen },
    { id: 'subscriptions', tab: 'hr_dashboard', section: 'subscription_settings', label: 'الاشتراكات', sub: 'الباقات والأسعار', icon: CreditCard },
    { id: 'tasks', tab: 'hr_dashboard', section: 'tasks', label: 'المهام', sub: 'والكادر', icon: CheckSquare },
    { id: 'staff_logs', tab: 'hr_dashboard', section: 'attendance_penalties', label: 'سجل الكادر', sub: 'حضور ومكافآت', icon: Award },
    { id: 'coach_briefings', tab: 'coach_dashboard', section: 'roll_call', label: 'بوابة المدرب', sub: 'رسائل التمرين', icon: BellRing },
    { id: 'schedule', tab: 'schedule', label: 'المواعيد', sub: 'جدول التمرين', icon: CalendarDays },
    { id: 'profile', action: 'profile', label: 'حسابي', sub: 'الصورة والبيانات', icon: Camera },
  ];

  const coachGridTiles = [
    { id: 'coach_briefings', tab: 'coach_dashboard', section: 'roll_call', label: 'التحضير', sub: 'مستويات المجموعات', icon: BellRing },
    { id: 'my_tasks', tab: 'coach_dashboard', section: 'my_tasks', label: 'مهامي', sub: 'من الإدارة', icon: CheckSquare },
    { id: 'my_record', tab: 'coach_dashboard', section: 'my_record', label: 'سجلي', sub: 'حضور ومكافآت', icon: Award },
    { id: 'schedule', tab: 'schedule', label: 'المواعيد', sub: 'جدول التمرين', icon: CalendarDays },
    { id: 'students', tab: 'students', label: 'اللاعبون', sub: 'قائمة السباحين', icon: Users },
    { id: 'profile', action: 'profile', label: 'حسابي', sub: 'تعديل صورتي', icon: Camera },
  ];

  const tiles = isCoachOrAsst ? coachGridTiles : hrGridTiles;

  return (
    <>
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-950/50 z-50 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            onClick={e => e.stopPropagation()}
            className={`w-full max-w-md rounded-3xl p-5 sm:p-6 border transition-colors max-h-[92vh] overflow-y-auto shadow-xl ${
              isDarkMenu
                ? 'bg-slate-900 border-slate-800 text-slate-100'
                : 'bg-white border-slate-200/80 text-slate-900'
            }`}
            dir="rtl"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between mb-5">
              <button
                onClick={() => setMobileMenuOpen(false)}
                className={`p-2 rounded-xl transition-colors cursor-pointer ${
                  isDarkMenu ? 'bg-slate-800 hover:bg-slate-700 text-slate-200' : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
                }`}
                title="إغلاق"
              >
                <X className="w-[18px] h-[18px] stroke-[1.75]" />
              </button>

              <div className="text-center">
                <div className="text-sm font-semibold">القائمة</div>
                <div className={`text-xs ${isDarkMenu ? 'text-slate-400' : 'text-slate-500'}`}>
                  {currentUser?.name}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsDarkMenu(!isDarkMenu)}
                  className={`p-2 rounded-xl transition-colors cursor-pointer ${
                    isDarkMenu ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-700'
                  }`}
                  title="تبديل المظهر"
                >
                  {isDarkMenu ? <Sun className="w-4 h-4 stroke-[1.75]" /> : <Moon className="w-4 h-4 stroke-[1.75]" />}
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsProfileModalOpen(true);
                  }}
                  className="cursor-pointer"
                >
                  <img
                    src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                    alt={currentUser?.name}
                    className="w-9 h-9 rounded-full object-cover border border-slate-200"
                  />
                </button>
              </div>
            </div>

            {/* 2 Calm Branch Cards */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              <button
                onClick={() => handleNavigate(isCoachOrAsst ? 'coach_dashboard' : 'hr_dashboard', 'swimmers_oversight')}
                className="p-4 rounded-2xl bg-[#0c4a6e] hover:bg-[#075985] text-white text-start transition-colors cursor-pointer active:scale-[0.98]"
              >
                <div className="w-8 h-8 rounded-lg bg-white/12 flex items-center justify-center mb-2.5">
                  <Waves className="w-4 h-4 text-sky-100 stroke-[1.75]" />
                </div>
                <div className="font-semibold text-xs sm:text-sm truncate">فندق السلام</div>
                <div className="text-[11px] text-sky-100/80 mt-0.5">القوات المسلحة</div>
              </button>

              <button
                onClick={() => handleNavigate(isCoachOrAsst ? 'coach_dashboard' : 'hr_dashboard', 'swimmers_oversight')}
                className="p-4 rounded-2xl bg-[#0f766e] hover:bg-[#115e59] text-white text-start transition-colors cursor-pointer active:scale-[0.98]"
              >
                <div className="w-8 h-8 rounded-lg bg-white/12 flex items-center justify-center mb-2.5">
                  <MapPin className="w-4 h-4 text-teal-100 stroke-[1.75]" />
                </div>
                <div className="font-semibold text-xs sm:text-sm truncate">النادي الاجتماعي</div>
                <div className="text-[11px] text-teal-100/80 mt-0.5">مرسى مطروح</div>
              </button>
            </div>

            {/* Section Heading */}
            <div className={`text-xs font-medium mb-2.5 px-0.5 ${isDarkMenu ? 'text-slate-400' : 'text-slate-500'}`}>
              الأقسام
            </div>

            {/* 3-Column Calm Uniform Grid */}
            <div className="grid grid-cols-3 gap-2.5">
              {tiles.map(tile => {
                const Icon = tile.icon;
                return (
                  <button
                    key={tile.id}
                    onClick={() => {
                      if (tile.action === 'profile') {
                        setMobileMenuOpen(false);
                        setIsProfileModalOpen(true);
                      } else if (tile.tab) {
                        handleNavigate(tile.tab, tile.section);
                      }
                    }}
                    className={`p-3 rounded-2xl flex flex-col items-center text-center justify-center gap-2 transition-colors active:scale-[0.98] cursor-pointer border ${
                      isDarkMenu
                        ? 'bg-slate-800/70 border-slate-700/70 hover:bg-slate-800 text-slate-100'
                        : 'bg-slate-50/80 border-slate-200/70 hover:bg-slate-100 text-slate-900'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        isDarkMenu
                          ? 'bg-slate-700/80 text-sky-300'
                          : 'bg-white border border-slate-200/80 text-sky-700'
                      }`}
                    >
                      <Icon className="w-[18px] h-[18px] stroke-[1.75]" />
                    </div>
                    <div>
                      <div className="font-medium text-xs leading-snug">{tile.label}</div>
                      <div className={`text-[10px] mt-0.5 ${isDarkMenu ? 'text-slate-400' : 'text-slate-500'}`}>
                        {tile.sub}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Footer Actions */}
            <div className="mt-5 pt-4 border-t border-slate-200/70 space-y-2">
              <a
                href="/AquaTrack-Matrouh.apk"
                download="AquaTrack-Matrouh.apk"
                className={`w-full py-2.5 rounded-xl font-medium text-xs flex items-center justify-center gap-2 transition-colors border ${
                  isDarkMenu
                    ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-100'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                }`}
              >
                <Download className="w-4 h-4 stroke-[1.75]" />
                <span>تحميل تطبيق الأندرويد</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  logout();
                }}
                className={`w-full py-2.5 rounded-xl font-medium text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                  isDarkMenu
                    ? 'bg-rose-950/60 hover:bg-rose-900/60 text-rose-200 border border-rose-800/60'
                    : 'bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200/80'
                }`}
              >
                <LogOut className="w-4 h-4 stroke-[1.75]" />
                <span>تسجيل الخروج</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        defaultTab="profile"
      />
    </>
  );
}
