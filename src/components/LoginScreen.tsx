import React, { useState } from 'react';
import { motion } from 'motion/react';
import { DESIGN_ASSETS } from '../data/seedData';
import { LANGUAGE_LABELS, TRANSLATIONS } from '../i18n';
import { useMadrasa } from '../context/MadrasaContext';
import { LanguageCode, PortalRole } from '../types';
import { ResilientImage } from './ResilientImage';

export const LoginScreen: React.FC = () => {
  const { preferences, signInLocal, signInGoogle, setLanguage, setTheme, showToast } = useMadrasa();
  const [role, setRole] = useState<PortalRole>(preferences.portalRole);
  const [lang, setLang] = useState<LanguageCode>(preferences.language);
  const [identifier, setIdentifier] = useState<string>(
    role === 'teacher' ? 'amina.yusuf@madrasa.edu' : 'ibrahim.hassan@madrasa.edu'
  );
  const [password, setPassword] = useState<string>('madrasa-2025');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [submittingGoogle, setSubmittingGoogle] = useState<boolean>(false);

  const t = TRANSLATIONS[lang];

  const handleLanguagePick = (nextLang: LanguageCode) => {
    setLang(nextLang);
    setLanguage(nextLang);
  };

  const handleRolePick = (nextRole: PortalRole) => {
    setRole(nextRole);
    setIdentifier(nextRole === 'teacher' ? 'amina.yusuf@madrasa.edu' : 'ibrahim.hassan@madrasa.edu');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signInLocal(identifier || (role === 'teacher' ? 'amina.yusuf@madrasa.edu' : 'ibrahim.hassan@madrasa.edu'), role, lang);
  };

  const handleGoogleLogin = async () => {
    setSubmittingGoogle(true);
    try {
      await signInGoogle(role, lang);
    } finally {
      setSubmittingGoogle(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col lg:flex-row relative overflow-hidden">
      {/* Ambient radial lighting */}
      <div
        className="pointer-events-none fixed inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 18% 20%, rgba(212, 165, 55, 0.14), transparent 45%), radial-gradient(circle at 85% 80%, rgba(43, 69, 122, 0.25), transparent 50%)',
        }}
      />

      {/* Left Architectural Hero Panel */}
      <div className="relative lg:w-7/12 min-h-[320px] lg:min-h-screen flex flex-col justify-between p-8 md:p-12 lg:p-16 overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={DESIGN_ASSETS.loginBuilding}
            alt={t.brandName}
            className="w-full h-full object-cover"
            fallbackIcon="account_balance"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#021231] via-[#021231]/75 to-[#021231]/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#021231]/80 via-transparent to-[#021231]/90" />
        </div>

        {/* Top Brand Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative z-10 flex items-center justify-between"
        >
          <div className="flex items-center gap-3.5">
            <ResilientImage
              src={DESIGN_ASSETS.adminCrest}
              alt={t.brandName}
              className="w-12 h-12 object-cover rounded-2xl"
              fallbackIcon="school"
              enable3D
              liteMode={preferences.liteMode}
            />
            <div>
              <span className="font-display font-extrabold text-2xl tracking-tight text-white">
                {t.brandName}
              </span>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#f2c050] font-bold">
                {t.adminSubtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setTheme(preferences.theme === 'dark' ? 'light' : 'dark')}
            className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold flex items-center gap-1.5 backdrop-blur-md transition-colors cursor-pointer"
            title={t.themeMode}
          >
            <span className="material-symbols-outlined text-base">
              {preferences.theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
            <span className="hidden sm:inline">{preferences.theme === 'dark' ? t.light : t.dark}</span>
          </button>
        </motion.div>

        {/* Hero Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative z-10 max-w-xl my-10 lg:my-0 space-y-5"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f2c050]/15 border border-[#f2c050]/35 text-[#f2c050] text-xs font-bold tracking-wider uppercase">
            <span className="material-symbols-outlined text-sm">verified</span>
            {t.loginPortalBadge}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight">
            {t.loginTagline}
          </h1>
          <p className="text-base sm:text-lg text-[#d9e2ff]/85 leading-relaxed">
            {t.loginDescription}
          </p>
        </motion.div>

        {/* Bottom Institutional Summary Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="relative z-10 hidden sm:grid grid-cols-3 gap-4 max-w-lg pt-6 border-t border-white/15"
        >
          <div>
            <p className="text-xs uppercase tracking-wider text-[#b4c6f7] font-semibold">
              {t.loginEnrollmentLabel}
            </p>
            <p className="font-display text-xl font-bold text-white tabular-nums mt-0.5">
              {t.loginEnrollmentVal}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[#b4c6f7] font-semibold">
              {t.loginScopeLabel}
            </p>
            <p className="font-display text-xl font-bold text-white tabular-nums mt-0.5">
              {t.loginScopeVal}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[#b4c6f7] font-semibold">
              {t.loginFleetLabel}
            </p>
            <p className="font-display text-xl font-bold text-[#f2c050] tabular-nums mt-0.5">
              {t.loginFleetVal}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Right Sign-In Panel */}
      <div className="relative z-10 lg:w-5/12 flex items-center justify-center p-6 sm:p-10 lg:p-14">
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card rounded-3xl w-full max-w-md p-7 sm:p-9 space-y-7"
        >
          {/* Language Switcher */}
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center p-1 rounded-full bg-surface-container-lowest/70 border border-outline-variant/40 w-full justify-between">
              {(['en', 'so', 'am'] as LanguageCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleLanguagePick(code)}
                  className={`flex-1 py-1.5 px-3 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    lang === code
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {LANGUAGE_LABELS[code]}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
              {t.loginWelcome}
            </h2>
            <p className="text-sm text-on-surface-variant">{t.loginSubtitle}</p>
          </div>

          {/* Role Selector */}
          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-surface-container-lowest/70 border border-outline-variant/40">
            <button
              type="button"
              onClick={() => handleRolePick('admin')}
              className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                role === 'admin'
                  ? 'active-nav-pill text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-base">admin_panel_settings</span>
              <span>{t.roleAdmin}</span>
            </button>
            <button
              type="button"
              onClick={() => handleRolePick('teacher')}
              className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                role === 'teacher'
                  ? 'active-nav-pill text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-base">cast_for_education</span>
              <span>{t.roleTeacher}</span>
            </button>
          </div>

          {/* Credentials Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant block">
                {t.emailOrPhone}
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
                  person
                </span>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary transition-colors"
                  placeholder="name@madrasa.edu"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  {t.password}
                </label>
                <button
                  type="button"
                  onClick={() => showToast(t.passwordResetTitle, t.passwordResetDesc, 'info')}
                  className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                >
                  {t.forgotPassword}
                </button>
              </div>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
                  lock
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-11 py-3 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  <span className="material-symbols-outlined text-lg">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2.5 text-xs font-medium text-on-surface-variant cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded accent-[#d4a537]"
              />
              <span>{t.rememberMe}</span>
            </label>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="gold-glow-btn w-full py-3.5 rounded-full text-sm font-extrabold tracking-wide flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>{t.signIn}</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </motion.button>
          </form>

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-outline-variant/40" />
            <span className="px-3 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">
              {t.orDivider}
            </span>
            <div className="flex-grow border-t border-outline-variant/40" />
          </div>

          <button
            type="button"
            disabled={submittingGoogle}
            onClick={() => void handleGoogleLogin()}
            className="w-full py-3 px-4 rounded-full bg-surface-container-high/80 hover:bg-surface-container-highest border border-outline-variant/40 text-sm font-bold text-on-surface flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:opacity-60"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#EA4335"
                d="M12 10.2v3.9h5.4c-.2 1.2-1.4 3.6-5.4 3.6-3.2 0-5.9-2.7-5.9-6s2.7-6 5.9-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.1 14.6 2.2 12 2.2 6.6 2.2 2.2 6.6 2.2 12s4.4 9.8 9.8 9.8c5.7 0 9.4-4 9.4-9.6 0-.6-.1-1.1-.2-1.6H12z"
              />
            </svg>
            <span>{submittingGoogle ? t.connecting : t.signInGoogle}</span>
          </button>

          <div className="pt-2 flex items-center justify-center gap-2 text-[11px] text-on-surface-variant">
            <span className="material-symbols-outlined text-sm text-primary">verified_user</span>
            <span>{t.securityNote}</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
