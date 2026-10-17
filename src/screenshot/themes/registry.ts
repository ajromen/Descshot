import "@/screenshot/themes/shared/fonts.css";
import type {ThemeConfig} from "@/../src-tauri/bindings/ThemeConfig.ts";
import {buildFluentTheme} from "@/screenshot/themes/FluentUI/FluentUI.tsx";
import {buildMaterialTheme} from "@/screenshot/themes/MaterialUI/MaterialUI.tsx";
import type {UIKit} from "@/screenshot/themes/UIKit.ts";
import {buildDescshotTheme} from "@/screenshot/themes/DescshotUI/DescshotUI.tsx";
import {buildUserDefinedTheme} from "@/screenshot/themes/UserDefinedUI/UserDefinedUI.tsx";

type ThemeType = ThemeConfig["type"];

type ThemeBuilders = {
    [T in ThemeType]: (config: Extract<ThemeConfig, { type: T }>) => UIKit;
};

const builders: ThemeBuilders = {
    material: buildMaterialTheme,
    fluent: buildFluentTheme,
    descshot: buildDescshotTheme,
    user_defined: buildUserDefinedTheme,
};

export function buildTheme(config: ThemeConfig): UIKit {
    const build = builders[config.type] as (config: ThemeConfig) => UIKit;
    return build(config);
}
