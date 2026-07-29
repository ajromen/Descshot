import {createContext, useContext, useEffect, useState} from "react";
import {getCurrentWindow} from "@tauri-apps/api/window";

type Theme = "light" | "dark" | "system";

type ThemeContextType = {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    resolvedTheme: "light" | "dark";
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({children}: { children: React.ReactNode }) {
    const [theme, setThemeState] = useState<Theme>("system");
    const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("light");

    // Resolve theme (async now, since Tauri's theme() call is a promise)
    useEffect(() => {
        let cancelled = false;

        async function resolve() {
            if (theme === "system") {
                const osTheme = await getCurrentWindow().theme(); // 'light' | 'dark' | null
                if (!cancelled) setResolvedTheme(osTheme ?? "light");
            } else {
                setResolvedTheme(theme);
            }
        }

        resolve();
        return () => {
            cancelled = true;
        };
    }, [theme]);

    // Apply class to <html>
    useEffect(() => {
        document.documentElement.classList.toggle("dark", resolvedTheme === "dark");
    }, [resolvedTheme]);

    // Listen for OS theme changes only in "system" mode
    useEffect(() => {
        if (theme !== "system") return;

        let unlisten: (() => void) | undefined;

        getCurrentWindow().onThemeChanged(({payload}) => {
            setResolvedTheme(payload); // payload is 'light' | 'dark'
        }).then((fn) => {
            unlisten = fn;
        });

        return () => unlisten?.();
    }, [theme]);

    const setTheme = (newTheme: Theme) => setThemeState(newTheme);

    return (
        <ThemeContext.Provider value={{theme, setTheme, resolvedTheme}}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
    return ctx;
}