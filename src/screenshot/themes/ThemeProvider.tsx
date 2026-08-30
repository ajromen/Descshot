import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import type { ThemeConfig } from "@/../src-tauri/bindings/ThemeConfig";
import { buildMaterialTheme } from "@/screenshot/themes/MaterialUI/MaterialUI.tsx";
import { UIKit } from "@/screenshot/themes/UIKit.ts";
import { invoke } from "@tauri-apps/api/core";

export function buildTheme(config: ThemeConfig): UIKit {
    switch (config.type) {
        case "material":
            return buildMaterialTheme(config);
    }
}

const ThemeContext = createContext<UIKit | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<UIKit | null>(null);
    useEffect(() => {
        invoke<ThemeConfig>("get_theme_config").then((cfg) => setTheme(buildTheme(cfg)));
    }, []);
    if (!theme) return null;
    return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}


export const useTheme = () => useContext(ThemeContext)!;