import {invoke} from "@tauri-apps/api/core";
import {ActionHandler} from "./types";
import {OcrResult} from "../../../src-tauri/bindings/OcrResult.ts";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";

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
        useResizableBounds.getState().setOcrResults(results);
    };