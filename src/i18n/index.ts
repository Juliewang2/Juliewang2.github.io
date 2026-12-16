import en from './en.json';
import fr from './fr.json';

export const ui = { en, fr };
export type Lang = keyof typeof ui;
export const langs = Object.keys(ui) as Lang[];

export const t = (lang: Lang) => (key: keyof typeof en) => ui[lang][key];

export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'fr' : 'en');

export const switchPath = (path: string, to: Lang) => path.replace(/^\/(en|fr)(?=\/|$)/, `/${to}`);

export const langPaths = () => langs.map((lang) => ({ params: { lang } }));
