/**
 * Small, non-critical saved state (settings and the game in progress).
 * Browser storage can be missing or wiped, so every call is guarded and the game
 * simply starts fresh if nothing comes back. The Capacitor build can swap this
 * for Capacitor Preferences behind the same interface.
 */
export interface KeyValueStore {
    get<T>(key: string): T | null;
    set(key: string, value: unknown): void;
    remove(key: string): void;
}
/** A store in localStorage, every key prefixed with the game's name (e.g. "pebble-tide:"). */
export declare function createLocalStore(prefix: string): KeyValueStore;
