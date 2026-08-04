import {invoke} from "@tauri-apps/api/core";
import {ActionHandler} from "./types";

export const copyAction: ActionHandler<{ type: "save" }> =
    async (_, ctx) => {
        await invoke("save", {
            image_path: ctx.imagePath,
            x: ctx.x,
            y: ctx.y,
            width: ctx.width,
            height: ctx.height,
        });
    };