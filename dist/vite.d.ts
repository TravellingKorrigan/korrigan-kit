/** Build-time helpers for the games' vite.config.ts. Nothing here ships to the player. */
import type { Plugin } from 'vite';
/**
 * The page's Content-Security-Policy: no network connection at all, and no resource that isn't
 * shipped with the game. The "no network requests" principle is then enforced by the browser,
 * not only by code review.
 */
export declare const CONTENT_SECURITY_POLICY: string;
/**
 * Adds the policy to the built page, right after `<meta charset="UTF-8" />` (which index.html
 * must contain). Dev mode is left without it because Vite's hot reload uses a websocket.
 */
export declare function contentSecurityPolicy(): Plugin;
/**
 * Values for Vite's `define`: the game's version and build time (UTC, "YYYY-MM-DD HH:MM"),
 * shown in the menu so a player can tell whether an update has arrived.
 * Declare them in the game: `declare const __APP_VERSION__: string; declare const __BUILD_TIME__: string;`
 */
export declare function buildInfo(version: string, now?: Date): Record<string, string>;
