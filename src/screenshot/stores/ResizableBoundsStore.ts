import {create} from "zustand";
import {OcrResult} from "../../../src-tauri/bindings/OcrResult.ts";

interface ResizableBoundsStore {
    x: number;
    y: number;
    width: number;
    height: number;
    setPosition: (x: number, y: number) => void;
    setSize: (width: number, height: number) => void;
    hidden: boolean;
    setHidden: (hidden: boolean) => void;
    showMenu: boolean
    setMenuVisibility: (showMenu: boolean) => void;
    ocrResults: OcrResult[];
    setOcrResults: (results: OcrResult[]) => void;
    altPressed: boolean;
    setAltPressed: (ctrlPressed: boolean) => void;
    waitingForAction: boolean;
    setWaitingForAction: (waiting: boolean) => void;

}

export const useResizableBounds = create<ResizableBoundsStore>((set) => ({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    setPosition: (x, y) => set({x, y}),
    setSize: (width, height) => set({width, height}),
    hidden: true,
    setHidden: (hidden) => set({hidden}),
    showMenu: false,
    setMenuVisibility: (showMenu) => set({showMenu}),
    ocrResults: [],
    setOcrResults: (ocrResults) => set({ocrResults}),
    altPressed: false,
    setAltPressed: (ctrlPressed: boolean) => set({altPressed: ctrlPressed}),
    waitingForAction: false,
    setWaitingForAction: (waiting: boolean) => set({waitingForAction: waiting})
}));