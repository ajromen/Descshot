import React, {ReactNode} from "react";
import MaterialUI from "@/screenshot/themes/MaterialUI/MaterialUI.tsx";
import {Corner, resizeHandleStylesType} from "@/screenshot/themes/shared/handle.tsx";
import {Action} from "../../../src-tauri/bindings/Action.ts";


export interface ButtonProps {
    onAction: (action: Action) => void;
    action: Action,
    icon: string;
    isLast: boolean;
    title: string;
    position: number;
}


export interface ButtonsContainerProps {
    children?: ReactNode
}

export interface HandleSettings {
    handleType: "circle" | "handle" | "pacman" | "none",
    handleWidth: number,
    handleSize: number,
    resizeHandleStyles: resizeHandleStylesType,
    allAxesResize?: boolean
}

export interface UIKit {
    handleSettings: HandleSettings
    borderRadius: number;
    menuVertical: boolean;

    Toast: React.FC;
    Button: React.FC<ButtonProps>;
    Handle: React.FC<{ corner: Corner, show: boolean }>;
    ButtonsContainer: React.FC<ButtonsContainerProps>;
    InnerContainer: React.FC<{ children?: ReactNode }>;
    OcrBoxContainer:  React.FC<{ children?: ReactNode }>;
}


export const UIKIt: Record<string, UIKit> = {
    material: MaterialUI,
};

export function resolveTheme(themeName: string): UIKit {
    return UIKIt[themeName] ?? MaterialUI;
}