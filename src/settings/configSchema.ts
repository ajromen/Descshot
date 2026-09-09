import type {RJSFSchema, UiSchema} from "@rjsf/utils";

export interface Config {
    platform: string;
    onboarding_complete: boolean;
    single_instance_mode: boolean;
    screenshot_save_path: string;
    ocr_model: string;
    color_mode: string;
    theme: string;
    buttons: unknown[];
}

export type EditableConfig = Omit<Config, "buttons" | "onboarding_complete">;

export const configSchema: RJSFSchema = {
    title: "Config",
    type: "object",
    properties: {
        platform: {type: "string", title: "Platform", enum: ["Windows", "Macos", "Linux"]},
        single_instance_mode: {
            type: "boolean",
            title: "Single instance mode",
            description: "Only allow one running instance of Descshot at a time",
        },
        screenshot_save_path: {type: "string", title: "Screenshot save location"},
        ocr_model: {type: "string", title: "OCR model", enum: ["Small", "Large"]},
        color_mode: {type: "string", title: "Color mode", enum: ["Light", "Dark", "System"]},
        theme: {type: "string", title: "Theme", enum: ["Material", "LiquidGlass", "Fluent"]},
    },
    required: ["platform", "single_instance_mode", "screenshot_save_path", "ocr_model", "color_mode", "theme"],
};

export const configUiSchema: UiSchema<EditableConfig> = {
    platform: {"ui:disabled": true, "ui:help": "Detected automatically - not user-editable"},
};