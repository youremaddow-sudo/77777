import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { DESIGN_ASSETS } from '../../data/seedData';
import { LANGUAGE_LABELS } from '../../i18n';
import { useMadrasa } from '../../context/MadrasaContext';
import { LanguageCode } from '../../types';
import { ResilientImage } from '../../components/ResilientImage';
import { Scene3DEmblem } from '../../components/Scene3DEmblem';

export const SettingsPage: React.FC = () => {
  const {
    t,
    workspace,
    preferences,
    authMode,
    firebaseUser,
    setLanguage,
    setTheme,
    setLiteMode,
    updateProfilePreferences,
    signInGoogle,
    logout,
    showToast,
  } = useMadrasa();

  const [displayName, setDisplayName] = useState(preferences.displayName);
  const [email, setEmail] = useState(preferences.email);
  const [phone, setPhone] = useState(preferences.phone);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setDisplayName(preferences.displayName);
    setEmail(preferences.email);
    setPhone(preferences.phone);
  }, [preferences.displayName, preferences.email, preferences.phone]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfilePreferences({ displayName, email, phone });
      showToast(t.toastSettingsSavedTitle, displayName, 'success');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header Banner */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-3xl p-6 flex items-center gap-4"
      >
        <Scene3DEmblem kind="settings" className="w-16 h-16" liteMode={preferences.liteMode} />
        <div>
          <h1 className="font-display text-2xl font-extrabold text-on-surface">
            {t.adminSettingsTitle}
          </h1>
          <p className="text-sm text-on-surface-variant mt-0.5">{t.adminSettingsSubtitle}</p>
        </div>
      </motion.section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Preferences */}
        <section className="lg:col-span-5 glass-card rounded-3xl p-6 space-y-6">
          <h2 className="font-display text-lg font-bold text-on-surface">{t.preferences}</h2>

          {/* Language Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant block">
              {t.languageSelector}
            </label>
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-surface-container-lowest/70 border border-outline-variant/40">
              {(['en', 'so', 'am'] as LanguageCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLanguage(code)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    preferences.language === code
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {LANGUAGE_LABELS[code]}
                </button>
              ))}
            </div>
          </div>

          {/* Theme Mode */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant block">
              {t.themeMode}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 cursor-pointer ${
                  preferences.theme === 'light'
                    ? 'active-nav-pill text-primary border-primary/50'
                    : 'bg-surface-container-lowest/50 border-outline-variant/30 text-on-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined text-base">light_mode</span>
                <span>{t.light}</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 cursor-pointer ${
                  preferences.theme === 'dark'
                    ? 'active-nav-pill text-primary border-primary/50'
                    : 'bg-surface-container-lowest/50 border-outline-variant/30 text-on-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined text-base">dark_mode</span>
                <span>{t.dark}</span>
              </button>
            </div>
          </div>

          {/* Lite Mode Toggle */}
          <div className="p-4 rounded-2xl bg-surface-container-high/50 border border-outline-variant/30 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-on-surface">{t.liteMode}</p>
              <p className="text-xs text-on-surface-variant mt-0.5">{t.liteModeDesc}</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={preferences.liteMode}
              onClick={() => setLiteMode(!preferences.liteMode)}
              className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 cursor-pointer ${
                preferences.liteMode ? 'bg-primary' : 'bg-surface-container-highest'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                  preferences.liteMode ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Cloud Sync Box */}
          <div className="p-4 rounded-2xl bg-surface-container-lowest/60 border border-outline-variant/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                {t.cloudPersistence}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                  authMode === 'firebase'
                    ? 'bg-emerald-500/15 text-emerald-400'
                    : 'bg-primary/15 text-primary'
                }`}
              >
                {authMode === 'firebase' ? t.firestoreSynced : t.localDevice}
              </span>
            </div>
            {authMode === 'firebase' && firebaseUser ? (
              <p className="text-xs text-on-surface-variant">
                {t.signedInGoogleAs}{' '}
                <span className="font-bold text-on-surface">{firebaseUser.email}</span>.
              </p>
            ) : (
              <button
                type="button"
                onClick={() => void signInGoogle('admin', preferences.language)}
                className="w-full py-2 px-3 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-xs font-bold text-on-surface flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-base text-primary">cloud_sync</span>
                <span>{t.connectGoogleSync}</span>
              </button>
            )}
          </div>
        </section>

        {/* Right: Admin Profile Form */}
        <section className="lg:col-span-7 glass-card rounded-3xl p-6 space-y-6">
          <div className="flex items-center gap-4 pb-4 border-b border-outline-variant/25">
            <ResilientImage
              src={DESIGN_ASSETS.adminAvatar}
              alt={displayName}
              className="w-16 h-16 rounded-2xl object-cover border border-primary/40"
              fallbackText={displayName}
            />
            <div>
              <h2 className="font-display text-lg font-bold text-on-surface">{displayName}</h2>
              <p className="text-xs text-primary font-bold">
                {t.principalRoleTitle} · {workspace.name}
              </p>
            </div>
          </div>

          <form onSubmit={(e) => void handleSave(e)} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                {t.fullNameLabel}
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  {t.institutionalEmailLabel}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  {t.phoneNumberLabel}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant/25">
              <button
                type="button"
                onClick={() => void logout()}
                className="px-5 py-2.5 rounded-full bg-error/15 hover:bg-error/25 text-xs font-bold text-error flex items-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">logout</span>
                <span>{t.logOut}</span>
              </button>

              <button
                type="submit"
                disabled={saving}
                className="gold-glow-btn px-6 py-2.5 rounded-full text-xs sm:text-sm font-extrabold cursor-pointer disabled:opacity-60"
              >
                {saving ? t.saving : t.saveChanges}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
};
