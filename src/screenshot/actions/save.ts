import {invoke} from "@tauri-apps/api/core";
import {ActionHandler} from "./types";

export const saveAction: ActionHandler<{ type: "save" }> =
    async (_, ctx) => {
        await invoke("save", {
            id: ctx.id,
            imagePath: ctx.imagePath,
            x: ctx.x,
            y: ctx.y,
            width: ctx.width,
            height: ctx.height,
        });
    };