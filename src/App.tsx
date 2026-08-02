import {resolveTheme} from "@/screenshot/themes/themes.ts";
import {Platform} from "../src-tauri/bindings/Platform.ts";
import {ButtonConfig} from "../src-tauri/bindings/ButtonConfig.ts";
import {Theme} from "../src-tauri/bindings/Theme.ts";
import {ColorMode} from "../src-tauri/bindings/ColorMode.ts";
import {createContext, useEffect, useState} from "react";
import {ScreenshotApp} from "@/screenshot/ScreenshotApp.tsx";
import {invoke} from "@tauri-apps/api/core";
import {Config} from "../src-tauri/bindings/Config.ts";

export const UI = resolveTheme("material");

export interface ConfigContextType {
    platform: Platform,
    buttons: Array<ButtonConfig>,
    theme: Theme,
    color_mode: ColorMode,
    show_animations: boolean,
    border_radius: number,
}

const defaultSettings: ConfigContextType = {
    platform: "linux",
    buttons: [],
    theme: "material",
    color_mode: {type: "dark"},
    show_animations: true,
    border_radius: 20,
};
export const ConfigContext = createContext<ConfigContextType>(defaultSettings);


export default function App() {
    const [config, setConfig] = useState<ConfigContextType | null>(null);

    useEffect(() => {
        invoke<Config>("get_config").then((cfg) => {
            setConfig({
                platform: cfg.platform,
                buttons: cfg.buttons,
                theme: cfg.theme,
                color_mode: cfg.color_mode,
                show_animations: cfg.show_animations,
                border_radius: cfg.border_radius,
            });
        });
    }, []);

    // if you want to show overlay only when ready
    // useEffect(() => {
    //     if (config) {
    //         invoke("show_overlay");
    //     }
    // }, [config]);

    if (!config) {
        return null;//<div className="h-screen w-screen cursor-wait"/>;
    }


    return <ScreenshotApp onComplete={() => {
    }}/>

}
