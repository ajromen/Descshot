import {invoke} from "@tauri-apps/api/core";
import {ActionHandler} from "./types";

export const webSearchAction: ActionHandler<{ type: "web_search", search_engine: "google_lens" }> =
    async (_, ctx) => {
        await invoke("web_search", {
            id: ctx.id,
            imagePath: ctx.imagePath,
            x: ctx.x,
            y: ctx.y,
            width: ctx.width,
            height: ctx.height,
        });
    };

