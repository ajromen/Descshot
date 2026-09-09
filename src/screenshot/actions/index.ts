import {Action} from "../../../src-tauri/bindings/Action.ts";
import {copyAction} from "@/screenshot/actions/copy.ts";
import {saveAction} from "./save.ts";
import {ocrAction} from "@/screenshot/actions/ocr.ts";
import {webSearchAction} from "@/screenshot/actions/webSearch.ts";
import {customAction} from "@/screenshot/actions/customAction.ts";
import {saveAsAction} from "@/screenshot/actions/saveAs.ts";


const handlers = {
    copy: copyAction,
    save: saveAction,
    save_as: saveAsAction,
    ocr: ocrAction,
    web_search: webSearchAction,
    custom_command: customAction,
};

export async function executeAction(
    action: Action,
    context: Parameters<typeof copyAction>[1]
) {
    const handler = handlers[action.type];

    if (!handler) {
        throw new Error(`No handler for ${action.type}`);
    }

    return handler(action as never, context);
}