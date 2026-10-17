import {invoke} from "@tauri-apps/api/core";
import {ActionHandler} from "./types";
import {OcrResult} from "../../../src-tauri/bindings/OcrResult.ts";
import {useActionsStore} from "@/screenshot/stores/ActionsStore.ts";
import {toViewportOcrResult} from "@/screenshot/utils/imageScale.ts";

export const ocrAction: ActionHandler<{ type: "ocr" }> =
    async (_, ctx) => {
        const results = await invoke<OcrResult[]>("ocr", {
            id: ctx.id,
            imagePath: ctx.imagePath,
            x: ctx.x,
            y: ctx.y,
            width: ctx.width,
            height: ctx.height,
        });
        useActionsStore.getState().setOcrResults(results.map(result => toViewportOcrResult(result, ctx.scale)));
    };