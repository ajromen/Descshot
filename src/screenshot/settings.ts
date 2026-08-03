import { Platform } from "../../src-tauri/bindings/Platform";
import { ButtonConfig } from "../../src-tauri/bindings/ButtonConfig";
import { Theme } from "../../src-tauri/bindings/Theme";
import { ColorMode } from "../../src-tauri/bindings/ColorMode";

export interface SettingsContextType {
    platform: Platform;
    buttons: ButtonConfig[];
    theme: Theme;
    color_mode: ColorMode;
    show_animations: boolean;
    border_radius: number;
    screenshot_tmp_location: string;
}

export let settings: SettingsContextType | null = null;

export function initializeSettings(settingsValue: SettingsContextType) {
    settings = settingsValue;
}

export function getScreenshotTmp(platform: Platform) {
    switch (platform) {
        case "windows":
            return "C:\\Windows\\Temp\\circle_search_capture.png";
        case "linux":
        case "macos":
            return "/tmp/circle_search_capture.png";
    }
}