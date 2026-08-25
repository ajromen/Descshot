import {Action} from "../../../src-tauri/bindings/Action.ts";
import {copyAction} from "@/screenshot/actions/copy.ts";
import { saveAction } from "./save.ts";


const handlers = {
    copy: copyAction,
    save: saveAction,
    ocr: async () => {
        throw new Error("OCR not implemented");
    },

    web_search: async () => {
        throw new Error("Web search not implemented");
    },

    custom_command: async () => {
        throw new Error("Custom command not implemented");
    },
};

export function executeAction(
    action: Action,
    context: Parameters<typeof copyAction>[1]
) {
    const handler = handlers[action.type];

    if (!handler) {
        throw new Error(`No handler for ${action.type}`);
    }

    return handler(action as never, context);
}