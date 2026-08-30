import { invoke } from "@tauri-apps/api/core";
import type { ThemeConfig } from "@/../src-tauri/bindings/ThemeConfig.ts";

const STYLE_TAG_ID = "theme-vars";

function cssFileFor(themeCfg: ThemeConfig): string {
    switch (themeCfg.type) {
        case "material": return "material.css";
        // case "fluent": return "fluent.css";
        // case "liquid-glass": return "liquidglass.css";
        default: return "material.css";
    }
}

export async function loadThemeCss(themeCfg: ThemeConfig): Promise<void> {
    const css = await invoke<string>("read_theme_css", { fileName: cssFileFor(themeCfg) });

    let tag = document.getElementById(STYLE_TAG_ID) as HTMLStyleElement | null;
    if (!tag) {
        tag = document.createElement("style");
        tag.id = STYLE_TAG_ID;
        document.head.appendChild(tag);
    }
    tag.textContent = css;
}