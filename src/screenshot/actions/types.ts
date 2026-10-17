import {Action} from "../../../src-tauri/bindings/Action.ts";
import {ImageScale} from "@/screenshot/utils/imageScale.ts";

export interface ActionContext {
    id: string;
    imagePath: string;
    scale: ImageScale;
    x: number;
    y: number;
    width: number;
    height: number;
}

export type ActionHandler<T extends Action = Action> = (
    action: T,
    context: ActionContext
) => Promise<void>;