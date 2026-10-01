import {createContext, useContext, useEffect, useState} from "react";
import {getCurrentWindow} from "@tauri-apps/api/window";

type ColorMode = "light" | "dark" | "system";

type ColorModeContextType = {
    colorMode: ColorMode;
    setColorMode: (colorMode: ColorMode) => void;
    resolvedColorMode: "light" | "dark";
};

const ColorModeContext = createContext<ColorModeContextType | undefined>(undefined);

export function ColorModeProvider({children}: { children: React.ReactNode }) {
    const [colorMode, setColorModeState] = useState<ColorMode>("system");
    const [resolvedColorMode, setResolvedColorMode] = useState<"light" | "dark">("dark");

    useEffect(() => {
        let cancelled = false;

        async function resolve() {
            if (colorMode === "system") {
                const osTheme = await getCurrentWindow().theme(); // 'light' | 'dark' | null
                if (!cancelled) setResolvedColorMode(osTheme ?? "light");
            } else {
                setResolvedColorMode(colorMode);
            }
        }

        resolve();
        return () => {
            cancelled = true;
        };
    }, [colorMode]);

    // Apply class to <html>
    useEffect(() => {
        document.documentElement.classList.toggle("dark", resolvedColorMode === "dark");
        document.documentElement.classList.toggle("light", resolvedColorMode === "light");
    }, [resolvedColorMode]);

    useEffect(() => {
        if (colorMode !== "system") return;

        let unlisten: (() => void) | undefined;

        getCurrentWindow().onThemeChanged(({payload}) => {
            setResolvedColorMode(payload); // payload is 'light' | 'dark'
        }).then((fn) => {
            unlisten = fn;
        });

        return () => unlisten?.();
    }, [colorMode]);

    const setColorMode = (newColorMode: ColorMode) => setColorModeState(newColorMode);

    return (
        <ColorModeContext.Provider value={{colorMode, setColorMode, resolvedColorMode}}>
            {children}
        </ColorModeContext.Provider>
    );
}

export function useColorMode() {
    const ctx = useContext(ColorModeContext);
    if (!ctx) throw new Error("useTheme must be used within a ColorModeProvider");
    return ctx;
}