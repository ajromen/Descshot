import {invoke} from "@tauri-apps/api/core";
import {ActionHandler} from "./types";

export const ocrAction: ActionHandler<{ type: "ocr" }> =
    async (_, ctx) => {
        await invoke("ocr", {
            imagePath: ctx.imagePath,
            x: ctx.x,
            y: ctx.y,
            width: ctx.width,
            height: ctx.height,
        });
    };