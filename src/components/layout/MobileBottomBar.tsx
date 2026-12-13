'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import {
  LayoutDashboard,
  CalendarDays,
  ClockCheck,
  GraduationCap,
  Bell,
  Sparkles,
  Menu,
  Receipt,
  BookOpen,
  CheckSquare
} from 'lucide-react';

export function MobileBottomBar() {
  const { activeTab, setActiveTab, notifications, currentRole, setMobileMenuOpen } = useApp();

  const unreadCount = notifications.filter(n => n.is_read === 0).length;

  const isCoachOrAsst = currentRole === 'coach' || currentRole === 'assistant';

  const mobileTabs = [
    ...(isCoachOrAsst ? [
      {
        id: 'coach_dashboard',
        label: 'تحضير التمرين',
        icon: BookOpen,
      },
      {
        id: 'schedule',
        label: 'جدولي',
        icon: CalendarDays,
      },
    ] : [
      {
        id: 'hr_dashboard',
        label: 'الإدارة',
        icon: CheckSquare,
      },
      {
        id: 'dashboard',
        label: 'ملخص',
        icon: LayoutDashboard,
      },
      {
        id: 'attendance',
        label: 'الحضور',
        icon: ClockCheck,
      },
    ]),
    {
      id: 'students',
      label: 'اللاعبون',
      icon: GraduationCap,
    },
    {
      id: 'notifications',
      label: 'التنبيهات',
      icon: Bell,
      badgeCount: unreadCount,
    },
  ];

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/80 pt-2 pb-1.5 px-2 lg:hidden"
      style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 6px)' }}
      dir="rtl"
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        {mobileTabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-colors cursor-pointer active:scale-[0.97] ${
                isActive
                  ? 'text-sky-700 bg-sky-50 font-semibold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <div className="relative">
                <Icon className="w-[18px] h-[18px] stroke-[1.75]" />
                {tab.badgeCount !== undefined && tab.badgeCount > 0 && (
                  <span className="absolute -top-1.5 -end-2 bg-rose-600 text-white text-[9px] font-medium tabular-nums min-w-4 h-4 px-1 rounded-full flex items-center justify-center">
                    {tab.badgeCount}
                  </span>
                )}
              </div>
              <span className="text-[11px] mt-1 leading-none whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}

        {/* Menu drawer button */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="relative flex flex-col items-center justify-center py-1.5 px-3 rounded-xl text-slate-500 hover:text-slate-800 transition-colors cursor-pointer active:scale-[0.97]"
        >
          <Menu className="w-[18px] h-[18px] stroke-[1.75]" />
          <span className="text-[11px] mt-1 leading-none whitespace-nowrap">القائمة</span>
        </button>
      </div>
    </nav>
  );
}
