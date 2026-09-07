import {create} from "zustand";

interface KeyPressedStore {
    altPressed: boolean;
    ctrlPressed: boolean;

    setAltPressed: (pressed: boolean) => void;
    setCtrlPressed: (pressed: boolean) => void;
}

export const useKeyPressedStore = create<KeyPressedStore>((set) => ({
    altPressed: false,
    ctrlPressed: false,

    setAltPressed: (pressed) => set({altPressed: pressed}),
    setCtrlPressed: (pressed) => set({ctrlPressed: pressed}),
}));