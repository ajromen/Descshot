import React, { ReactNode} from "react";
import MaterialUI from "@/screenshot/themes/MaterialUI/MaterialUI.tsx";


export interface ButtonProps {
    onClick?: () => void;
    children: ReactNode;
    disabled?: boolean;
}

export type HandleType = { "type": "circle" } | { "type": "handle" } | { "type": "none" };


export interface HandleProps {
    handleType: HandleType,
    allAxesResize?: boolean
}

export interface ButtonsContainerProps {
    vertical?: boolean
    children: ReactNode
}

export interface UIKit {
    Button: React.FC<ButtonProps>;
    Handle: React.FC<HandleProps>;
    // ButtonsContainer: React.FC<ButtonsContainerProps>
}


export const Themes: Record<string, UIKit> = {
    material: MaterialUI,
};

export function resolveTheme(themeName: string): UIKit {
    return Themes[themeName] ?? MaterialUI;
}