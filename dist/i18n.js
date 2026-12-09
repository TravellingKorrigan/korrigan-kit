/**
 * UI strings, one JSON file per language in each game. Keys missing from a language fall back
 * to English, then to the key itself. A placeholder "{name}" is filled from the params.
 * A variant (the chosen character, e.g. "korriganez") makes "<key>@<variant>" replace "<key>"
 * when it exists: sentences about her or him.
 */
export const LANGUAGES = { en: 'English', fr: 'Français', es: 'Español' };
export function isLang(value) {
    return typeof value === 'string' && Object.hasOwn(LANGUAGES, value);
}
/** Picks the first supported language from the browser's preferences, else English. */
export function detectLang(preferred) {
    for (const tag of preferred) {
        const base = tag.toLowerCase().split('-')[0];
        if (isLang(base))
            return base;
    }
    return 'en';
}
export function createI18n(strings) {
    let current = 'en';
    let variant = null;
    const lookup = (lang, key) => strings[lang][key] || undefined;
    return {
        t(key, params = {}) {
            const special = variant ? `${key}@${variant}` : null;
            const template = (special && (lookup(current, special) ?? lookup('en', special))) || lookup(current, key) || lookup('en', key) || key;
            return template.replace(/\{(\w+)\}/g, (_, name) => String(params[name] ?? `{${name}}`));
        },
        setLang(lang) {
            current = lang;
        },
        getLang: () => current,
        setVariant(next) {
            variant = next;
        },
        strings,
    };
}
/**
 * Puts the translated texts into the page: `data-i18n="key"` sets an element's text,
 * `data-i18n-label="key"` its accessible name and tooltip (for icon buttons). Call it again after
 * a language change.
 */
export function applyStrings(t, root = document) {
    root.querySelectorAll('[data-i18n]').forEach((el) => (el.textContent = t(el.dataset.i18n)));
    root.querySelectorAll('[data-i18n-label]').forEach((el) => {
        const label = t(el.dataset.i18nLabel);
        el.setAttribute('aria-label', label);
        el.title = label;
    });
}
