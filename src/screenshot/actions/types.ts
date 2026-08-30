import {Action} from "../../../src-tauri/bindings/Action.ts";

export interface ActionContext {
    id: string;
    imagePath: string;
    x: number;
    y: number;
    width: number;
    height: number;
}

export type ActionHandler<T extends Action = Action> = (
    action: T,
    context: ActionContext
) => Promise<void>;