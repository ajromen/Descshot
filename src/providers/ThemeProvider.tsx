import { createContext, useContext, useState, ReactNode } from "react";
import {UIKit} from "@/themes/themes.ts";
import MaterialUI from "@/themes/MaterialUI.tsx";

const themes: Record<string, UIKit> = {
    material: MaterialUI
};


interface UIContextValue {
    UI: UIKit;
    themeName: string;
    setThemeName: (name: string) => void;
}

const UIContext = createContext<UIContextValue>({
    UI: MaterialUI,
    themeName: "default",
    setThemeName: () => {},
});

export const useUI = () => useContext(UIContext).UI;
export function ThemeProvider({ children }: { children: ReactNode }) {
    const [themeName, setThemeName] = useState("material");
    const UI = themes[themeName];

    return (
        <UIContext.Provider value={{ UI, themeName, setThemeName }}>
            {children}
        </UIContext.Provider>
    );
}