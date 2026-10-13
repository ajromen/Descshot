import {invoke} from "@tauri-apps/api/core";
import type {ThemeConfig} from "@/../src-tauri/bindings/ThemeConfig.ts";
import {buildTheme} from "@/screenshot/themes/registry.ts";
import type {UIKit} from "@/screenshot/themes/UIKit.ts";

const STYLE_TAG_ID = "theme-vars";

function applyThemeCss(css: string) {
    let tag = document.getElementById(STYLE_TAG_ID) as HTMLStyleElement | null;
    if (!tag) {
        tag = document.createElement("style");
        tag.id = STYLE_TAG_ID;
        document.head.appendChild(tag);
    }
    tag.textContent = css;
}

export async function loadTheme(): Promise<UIKit> {
    const config = await invoke<ThemeConfig>("get_current_theme_config");
    applyThemeCss(await invoke<string>("read_theme_css"));
    document.documentElement.dataset.theme = config.type;
    return buildTheme(config);
}
