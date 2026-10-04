import {createContext, ReactNode, useContext, useEffect, useState} from "react";
import {loadTheme} from "@/screenshot/themes/loadTheme.ts";
import type {UIKit} from "@/screenshot/themes/UIKit.ts";

const ThemeContext = createContext<UIKit | null>(null);

export function ThemeProvider({children}: { children: ReactNode }) {
    const [theme, setTheme] = useState<UIKit | null>(null);

    useEffect(() => {
        loadTheme().then(setTheme).catch(console.error);
    }, []);

    return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useThemeOptional(): UIKit | null {
    return useContext(ThemeContext);
}

export function useThemeReady() {
    return useContext(ThemeContext) !== null;
}

export function useTheme(): UIKit {
    const theme = useContext(ThemeContext);
    if (!theme) throw new Error("useTheme must be used after the theme has loaded");
    return theme;
}
