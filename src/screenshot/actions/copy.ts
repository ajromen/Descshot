import {invoke} from "@tauri-apps/api/core";
import {ActionHandler} from "./types";

export const copyAction: ActionHandler<{ type: "copy" }> =
    async (_, ctx) => {
        await invoke("copy", {
            id: ctx.id,
            imagePath: ctx.imagePath,
            x: ctx.x,
            y: ctx.y,
            width: ctx.width,
            height: ctx.height,
        });
    };