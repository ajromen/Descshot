import React, { ReactNode } from "react";
import { buildMaterialTheme } from "@/screenshot/themes/MaterialUI/MaterialUI.tsx";
import { Corner, resizeHandleStylesType } from "@/screenshot/themes/shared/handle.tsx";
import { Action } from "../../../src-tauri/bindings/Action.ts";
import type { MaterialThemeConfig } from "../../../src-tauri/bindings/MaterialThemeConfig.ts";

export interface ButtonProps {
    onAction: (action: Action, id: string) => void;
    id: string;
    action: Action;
    icon: string;
    isLast: boolean;
    title: string;
    position: number;
    menuVertical: boolean;
}
export interface ButtonsContainerProps {
    children?: ReactNode;
    menuVertical: boolean;
}
export interface HandleSettings {
    handleType: "circle" | "handle" | "pacman" | "none";
    r: number;
    w: number;
    handleSize: number;
    pillLength: number;
    pillThickness: number;
    resizeHandleStyles: resizeHandleStylesType;
    allAxesResize?: boolean;
}
export interface UIHandleProps {
    corner: Corner;
    show: boolean;
    handleSettings: HandleSettings;
}
export interface UIKit {
    handleSettings: HandleSettings;
    borderRadius: number;
    menuVertical: boolean;
    showGuides: boolean;
    Toast: React.FC;
    Button: React.FC<ButtonProps>;
    Handle: React.FC<UIHandleProps>;
    ButtonsContainer: React.FC<ButtonsContainerProps>;
    InnerContainer: React.FC<{
        children?: ReactNode;
        borderRadius: number;
        showGuides: boolean;
        handleType: HandleSettings["handleType"];
    }>;
    OcrBoxContainer: React.FC<{ children?: ReactNode }>;
}

const defaultMaterialConfig: MaterialThemeConfig = {
    accentColor: "#f2f2f2",
    wallpaperPath: "",
    wallpaperChanged: false,
    borderRadius: 20,
    handleWidth: 8,
    handleType: "handle",
    allAxesResize: false,
    menuVertical: false,
    showGuides: false,
    pillLength: 40,
    pillThickness: 8,
    showAnimations: true,
};

export const UIKIt: Record<string, UIKit> = {
    material: buildMaterialTheme(defaultMaterialConfig),
};
export function resolveTheme(themeName: string): UIKit {
    return UIKIt[themeName] ?? UIKIt.material;
}