/**
 * Checks for the games' tests: the label's principles, written once.
 * Each game feeds its own files in (e.g. with import.meta.glob(..., { query: '?raw' })).
 */
/** Network APIs the shipped code must never use. */
export declare const FORBIDDEN_APIS: readonly RegExp[];
/**
 * URLs allowed in shipped code. SVG namespace identifiers look like URLs but are never fetched.
 * The label's website is a plain link in the menu, opened in the browser only if the player
 * taps it; nothing is ever loaded from it (the CSP still blocks every connection).
 */
export declare const ALLOWED_URLS: readonly string[];
export interface NetworkUse {
    file: string;
    found: string;
}
/** Every network API or remote URL in the given files (path -> text). Empty means clean. */
export declare function findNetworkUse(files: Record<string, string>, allowedUrls?: readonly string[]): NetworkUse[];
export interface KeyGaps {
    /** Keys English has and this language lacks. */
    missing: string[];
    /** Keys this language has and English doesn't. */
    extra: string[];
}
/** For each language other than English, the keys that differ from English. Empty means complete. */
export declare function translationGaps(strings: Record<string, Record<string, string>>, reference?: string): Record<string, KeyGaps>;
