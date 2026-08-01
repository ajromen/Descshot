import React, { ReactNode } from "react";
import MaterialUI from "@/themes/MaterialUI.tsx";

export interface ButtonProps {
    onClick?: () => void;
    children: ReactNode;
    disabled?: boolean;
}

export interface HandleProps {
}

export interface UIKit {
    Button: React.FC<ButtonProps>;
    Handle: React.FC<HandleProps>;
}


export const Themes: Record<string, UIKit> = {
    material: MaterialUI,
};

export function resolveTheme(themeName: string): UIKit {
    return Themes[themeName] ?? MaterialUI;
}