/** A store in localStorage, every key prefixed with the game's name (e.g. "pebble-tide:"). */
export function createLocalStore(prefix) {
    const storage = () => globalThis.localStorage;
    return {
        get(key) {
            try {
                const raw = storage().getItem(prefix + key);
                return raw === null ? null : JSON.parse(raw);
            }
            catch {
                return null;
            }
        },
        set(key, value) {
            try {
                storage().setItem(prefix + key, JSON.stringify(value));
            }
            catch {
                // Storage full or blocked: the game keeps working, it just won't resume.
            }
        },
        remove(key) {
            try {
                storage().removeItem(prefix + key);
            }
            catch {
                // ignore
            }
        },
    };
}
