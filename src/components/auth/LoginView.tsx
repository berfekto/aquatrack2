'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Waves,
  Lock,
  Phone,
  Eye,
  EyeOff,
  LogIn,
  AlertCircle,
  Smartphone,
} from 'lucide-react';
import { MobileConnectModal } from '@/components/ui/MobileConnectModal';

export function LoginView() {
  const { loginWithCredentials } = useApp();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isMobileModalOpen, setIsMobileModalOpen] = useState(false);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!identifier.trim()) {
      setErrorMsg('يرجى إدخال رقم الهاتف أو البريد الإلكتروني');
      return;
    }
    if (!password.trim()) {
      setErrorMsg('يرجى إدخال كلمة المرور');
      return;
    }

    setSubmitting(true);
    try {
      const result = await loginWithCredentials(identifier.trim(), password.trim());
      if (!result.success) {
        setErrorMsg(result.error || 'بيانات الدخول غير صحيحة');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-[#f5f7fa] text-slate-900 flex flex-col justify-between p-4 sm:p-6"
      dir="rtl"
    >
      {/* Top Bar */}
      <div className="w-full max-w-md mx-auto flex items-center justify-between py-2">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#0c4a6e] flex items-center justify-center text-white">
            <Waves className="w-[18px] h-[18px] stroke-[1.75]" />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900 leading-snug">
              أكاديمية مطروح للسباحة
            </div>
            <p className="text-[11px] text-slate-500">فندق السلام · النادي الاجتماعي</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileModalOpen(true)}
          className="hidden sm:flex items-center gap-1.5 text-xs bg-white hover:bg-slate-50 text-slate-700 px-3 py-1.5 rounded-xl border border-slate-200/80 transition-colors cursor-pointer"
        >
          <Smartphone className="w-4 h-4 stroke-[1.75] text-slate-500" />
          <span>فتح على الموبايل</span>
        </button>
      </div>

      {/* Main Card Container */}
      <div className="w-full max-w-md mx-auto my-auto py-6">
        <div className="mb-6 text-start">
          <h1 className="text-2xl font-semibold text-slate-900 leading-snug">
            تسجيل الدخول
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            بوابة الإدارة والمدربين لمتابعة اللاعبين والمهام.
          </p>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="mb-4 p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 stroke-[1.75]" />
            <span className="font-medium">{errorMsg}</span>
          </div>
        )}

        {/* Login Form */}
        <form
          onSubmit={handleLoginSubmit}
          className="bg-white border border-slate-200/80 p-5 sm:p-6 rounded-2xl space-y-4 shadow-xs"
        >
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              رقم الهاتف أو البريد الإلكتروني
            </label>
            <div className="relative">
              <input
                type="text"
                required
                autoComplete="username"
                dir="ltr"
                value={identifier}
                onChange={e => setIdentifier(e.target.value)}
                placeholder="01XXXXXXXXX"
                className="w-full ps-10 pe-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 text-end placeholder-slate-400 outline-none focus:bg-white focus:border-sky-700 focus:ring-2 focus:ring-sky-700/10 transition-colors"
              />
              <Phone className="w-4 h-4 text-slate-400 absolute start-3.5 top-3 stroke-[1.75]" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              كلمة المرور
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                dir="ltr"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full ps-10 pe-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 text-end placeholder-slate-400 outline-none focus:bg-white focus:border-sky-700 focus:ring-2 focus:ring-sky-700/10 transition-colors"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute start-3.5 top-3 stroke-[1.75]" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute end-3.5 top-3 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
              >
                {showPassword ? <EyeOff className="w-4 h-4 stroke-[1.75]" /> : <Eye className="w-4 h-4 stroke-[1.75]" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-[#0c4a6e] hover:bg-[#075985] active:scale-[0.99] text-white font-medium rounded-xl text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
          >
            {submitting ? (
              <div className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
            ) : (
              <>
                <LogIn className="w-4 h-4 stroke-[1.75]" />
                <span>دخول</span>
              </>
            )}
          </button>

          <p className="text-[11px] text-slate-500 text-center pt-1 leading-relaxed">
            إضافة حسابات المدربين أو المساعدين تتم من داخل النظام عبر المدير العام أو مسؤول الموارد البشرية.
          </p>
        </form>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-slate-400 py-2">
        أكاديمية مطروح للسباحة · 2026
      </div>

      <MobileConnectModal
        isOpen={isMobileModalOpen}
        onClose={() => setIsMobileModalOpen(false)}
      />
    </div>
  );
}
