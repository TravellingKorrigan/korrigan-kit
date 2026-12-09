/**
 * UI strings, one JSON file per language in each game. Keys missing from a language fall back
 * to English, then to the key itself. A placeholder "{name}" is filled from the params.
 * A variant (the chosen character, e.g. "korriganez") makes "<key>@<variant>" replace "<key>"
 * when it exists: sentences about her or him.
 */
export declare const LANGUAGES: {
    readonly en: "English";
    readonly fr: "Français";
    readonly es: "Español";
};
export type Lang = keyof typeof LANGUAGES;
export type Strings = Record<string, string>;
export declare function isLang(value: unknown): value is Lang;
/** Picks the first supported language from the browser's preferences, else English. */
export declare function detectLang(preferred: readonly string[]): Lang;
export interface I18n {
    t(key: string, params?: Record<string, string | number>): string;
    setLang(lang: Lang): void;
    getLang(): Lang;
    setVariant(variant: string | null): void;
    readonly strings: Readonly<Record<Lang, Strings>>;
}
export declare function createI18n(strings: Record<Lang, Strings>): I18n;
/**
 * Puts the translated texts into the page: `data-i18n="key"` sets an element's text,
 * `data-i18n-label="key"` its accessible name and tooltip (for icon buttons). Call it again after
 * a language change.
 */
export declare function applyStrings(t: I18n['t'], root?: ParentNode): void;
