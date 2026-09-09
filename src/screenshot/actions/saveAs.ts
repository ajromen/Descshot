import {invoke} from "@tauri-apps/api/core";
import {ActionHandler} from "./types";

export const saveAsAction: ActionHandler<{ type: "save_as" }> =
    async (_, ctx) => {
        await invoke("save_as", {
            id: ctx.id,
            imagePath: ctx.imagePath,
            x: ctx.x,
            y: ctx.y,
            width: ctx.width,
            height: ctx.height,
        });
    };