import React, {ReactNode} from "react";
import MaterialUI from "@/screenshot/themes/MaterialUI/MaterialUI.tsx";
import {Corner, resizeHandleStylesType} from "@/screenshot/themes/shared/handle.tsx";


export interface ButtonProps {
    onClick?: () => void;
    children: ReactNode;
    disabled?: boolean;
    position: number;
}

export type HandleType = { "type": "circle" } | { "type": "handle" } | { "type": "none" };


export interface ButtonsContainerProps {
    vertical?: boolean
    children?: ReactNode
}

export interface HandleSettings {
    handleType: HandleType,
    handleWidth: number,
    handleSize: number,
    resizeHandleStyles: resizeHandleStylesType,
    allAxesResize?: boolean
}

export interface UIKit {
    handleSettings: HandleSettings
    borderRadius: number;
    Button: React.FC<ButtonProps>;
    Handle: React.FC<{ corner: Corner, show: boolean }>;
    ButtonsContainer: React.FC<ButtonsContainerProps>
}


export const UIKIt: Record<string, UIKit> = {
    material: MaterialUI,
};

export function resolveTheme(themeName: string): UIKit {
    return UIKIt[themeName] ?? MaterialUI;
}