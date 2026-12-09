/**
 * Launch splash. It is in the HTML (an element with id "splash") so it shows instantly; the game
 * is ready behind it. It leaves after a short moment or at the first tap or key press, whichever
 * comes first, and that first tap never reaches the game.
 */
export interface SplashOptions {
    /** How long the splash stays without a tap. */
    showMs?: number;
    /** The fade, matching the CSS transition on ".is-leaving" (skipped with reduced motion). */
    fadeMs?: number;
    id?: string;
}
export declare function dismissSplashSoon(onGone?: () => void, options?: SplashOptions): void;
