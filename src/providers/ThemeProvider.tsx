import {createContext, useContext, useEffect, useState} from "react";

type Theme = "light" | "dark" | "system";

type ThemeContextType = {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    resolvedTheme: "light" | "dark";
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function getSystemTheme(): "light" | "dark" {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setThemeState] = useState<Theme>("system");

    const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">(
        theme === "system" ? getSystemTheme() : theme
    );

    // Apply the class to <html>
    useEffect(() => {
        const root = document.documentElement;
        root.classList.toggle("dark", resolvedTheme === "dark");
    }, [resolvedTheme]);

    useEffect(() => {
        if (theme === "system") {
            setResolvedTheme(getSystemTheme());
        } else {
            setResolvedTheme(theme);
        }
    }, [theme]);

    // listen if system theme
    useEffect(() => {
        if (theme !== "system") return;

        const mql = window.matchMedia("(prefers-color-scheme: dark)");
        const handler = () => setResolvedTheme(getSystemTheme());

        mql.addEventListener("change", handler);
        return () => mql.removeEventListener("change", handler);
    }, [theme]);

    const setTheme = (newTheme: Theme) => {
        setThemeState(newTheme);
    };

    return (
        <ThemeContext.Provider value={{ theme, setTheme, resolvedTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
    return ctx;
}