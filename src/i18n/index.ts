import en from './en.json';
import fr from './fr.json';
import zh from './zh.json';

export const ui = { en, fr, zh };
export type Lang = keyof typeof ui;
export const langs = Object.keys(ui) as Lang[];

export const t = (lang: Lang) => (key: keyof typeof en) => ui[lang][key];

/** Labels of the language switcher, each in its own language. */
export const langLabels: Record<Lang, { short: string; name: string }> = {
  en: { short: 'EN', name: 'English' },
  fr: { short: 'FR', name: 'Français' },
  zh: { short: '中文', name: '中文' },
};

export const switchPath = (path: string, to: Lang) => path.replace(/^\/(en|fr|zh)(?=\/|$)/, `/${to}`);

export const langPaths = () => langs.map((lang) => ({ params: { lang } }));
