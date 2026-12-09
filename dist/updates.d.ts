/** The shape of `registerSW` from vite-plugin-pwa's "virtual:pwa-register", which the game passes in. */
export type RegisterSW = (options: {
    immediate?: boolean;
    onRegisteredSW?: (url: string, registration: ServiceWorkerRegistration | undefined) => void;
    onNeedRefresh?: () => void;
}) => (reloadPage?: boolean) => Promise<void>;
export interface UpdateOptions {
    registerSW: RegisterSW;
    /** The menu button shown when an update is waiting. */
    buttonId?: string;
    /** Taps on this element (the splash) don't count as playing. */
    splashId?: string;
    /** Coming back to the game checks for a new version, at most this often. */
    recheckMs?: number;
}
export declare function setupUpdates(options: UpdateOptions): void;
