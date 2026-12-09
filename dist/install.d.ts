import type { KeyValueStore } from './storage';
export interface InstallOfferIds {
    /** The install button in the menu. */
    menuButton?: string;
    /** The discreet offer on the end-of-level screen. */
    endOffer?: string;
    /** Its "Don't show again" button. */
    dismiss?: string;
}
export declare class InstallOffer {
    private readonly store;
    private prompt;
    private readonly ids;
    constructor(store: KeyValueStore, ids?: InstallOfferIds);
    /** Whether the game can be offered for install on this device right now. */
    get available(): boolean;
    private install;
    render(): void;
}
