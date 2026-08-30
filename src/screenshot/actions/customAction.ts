import {invoke} from "@tauri-apps/api/core";
import {ActionHandler} from "./types";

export const customAction: ActionHandler<{ type: "custom_command", command: "" }> =
    async (_, ctx) => {
        await invoke("custom_command", {
            id: ctx.id,
            imagePath: ctx.imagePath,
            x: ctx.x,
            y: ctx.y,
            width: ctx.width,
            height: ctx.height,
        });
    };