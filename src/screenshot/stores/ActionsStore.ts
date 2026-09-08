import {create} from "zustand";
import {OcrResult} from "../../../src-tauri/bindings/OcrResult.ts";


interface ActionsStore {
    ocrResults: OcrResult[];
    setOcrResults: (results: OcrResult[]) => void;
    waitingForAction: boolean;
    setWaitingForAction: (waiting: boolean) => void;
}

export const useActionsStore = create<ActionsStore>((set) => ({
    ocrResults: [],
    setOcrResults: (ocrResults) => set({ocrResults}),
    waitingForAction: false,
    setWaitingForAction: (waiting: boolean) => set({waitingForAction: waiting})
}));