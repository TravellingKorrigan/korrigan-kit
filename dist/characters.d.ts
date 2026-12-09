/**
 * The korrigan choice (the korrigan or the korriganez): a round portrait per character, acting as
 * one choice (radio buttons), in every `.character-choice` group of the page (the menu, an
 * end-of-level screen). Each `.character-field` around them is hidden while there is only one
 * character. The choice never changes the rules; the game decides what it changes.
 */
export interface CharacterOption {
    id: string;
    /** Its accessible name ("The korriganez"). */
    label: string;
    /** The portrait: a picture of the head, or a square crop of a bigger frame. */
    portrait?: {
        url: string;
        crop?: {
            x: number;
            y: number;
            side: number;
            width: number;
            height: number;
        };
    };
}
export interface CharacterChoiceOptions {
    characters: readonly CharacterOption[];
    current: string;
    onChoose: (id: string) => void;
    root?: ParentNode;
}
/** Fills (or refreshes) every character choice of the page. */
export declare function renderCharacterChoice({ characters, current, onChoose, root }: CharacterChoiceOptions): void;
