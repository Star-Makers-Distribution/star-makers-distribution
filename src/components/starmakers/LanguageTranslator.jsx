import { useState, useEffect, useRef } from 'react';
import { Globe, Check } from 'lucide-react';

const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
  { code: 'pt', label: 'Português' },
  { code: 'de', label: 'Deutsch' },
  { code: 'it', label: 'Italiano' },
  { code: 'nl', label: 'Nederlands' },
  { code: 'ru', label: 'Русский' },
  { code: 'ar', label: 'العربية' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'zh-CN', label: '中文' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
  { code: 'tr', label: 'Türkçe' },
  { code: 'id', label: 'Indonesia' },
  { code: 'vi', label: 'Tiếng Việt' },
  { code: 'sw', label: 'Kiswahili' },
  { code: 'yo', label: 'Yorùbá' },
  { code: 'ig', label: 'Igbo' },
  { code: 'ha', label: 'Hausa' },
];

function currentLang() {
  const m = document.cookie.match(/googtrans=\/[^/]*\/([^;]+)/);
  if (m) return m[1];
  const base = (navigator.language || 'en').toLowerCase();
  return LANGS.find((l) => base.startsWith(l.code.toLowerCase()))?.code || 'en';
}

export default function LanguageTranslator({ className = '' }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('en');
  const ref = useRef(null);

  useEffect(() => {
    setActive(currentLang());
  }, []);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const choose = (code) => {
    setOpen(false);
    const domain = '.' + location.hostname.split('.').slice(-2).join('.');
    // Clear any existing cookie on both scopes first
    document.cookie = 'googtrans=; Max-Age=0; path=/';
    document.cookie = `googtrans=; Max-Age=0; path=/; domain=${domain}`;
    if (code !== 'en') {
      document.cookie = `googtrans=/en/${code}; path=/`;
      document.cookie = `googtrans=/en/${code}; path=/; domain=${domain}`;
    }
    location.reload();
  };

  const label = LANGS.find((l) => l.code === active)?.label || 'English';

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        aria-label="Translate site"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-2.5 py-2 text-[10px] font-bold uppercase tracking-widest text-white/80 transition hover:border-[#FFD400]/60 hover:text-white sm:px-3 sm:text-xs"
      >
        <Globe size={14} />
        <span className="max-w-[64px] truncate">{label}</span>
      </button>
      {open && (
        <div className="absolute right-0 z-[80] mt-2 max-h-72 w-44 overflow-y-auto rounded-2xl border border-white/15 bg-[#0A0A0A]/95 p-1.5 shadow-2xl backdrop-blur-xl">
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => choose(l.code)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold transition ${
                active === l.code ? 'bg-[#FFD400]/15 text-[#FFD400]' : 'text-white/75 hover:bg-white/5 hover:text-white'
              }`}
            >
              {l.label}
              {active === l.code && <Check size={14} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}