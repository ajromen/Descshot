import React, {ReactNode} from "react";
import {buildMaterialTheme} from "@/screenshot/themes/MaterialUI/MaterialUI.tsx";
import {Corner, resizeHandleStylesType} from "@/screenshot/themes/shared/handle.tsx";
import {Action} from "../../../src-tauri/bindings/Action.ts";
import type {MaterialThemeConfig} from "../../../src-tauri/bindings/MaterialThemeConfig.ts";
import {ButtonConfig} from "../../../src-tauri/bindings/ButtonConfig.ts";
import {ButtonsVariant} from "../../../src-tauri/bindings/ButtonsVariant.ts";
import {MaterialVariant} from "../../../src-tauri/bindings/MaterialVariant.ts";

export interface ButtonProps {
    onAction: (action: Action, buttonConfig: ButtonConfig) => void;
    buttonConfig: ButtonConfig;
    isLast: boolean;
    position: number;
    menuVertical: boolean;
    buttonsVariant: "text" | "filled" | "elevated" | "tonal" | "outlined";
}

export interface ButtonsContainerProps {
    children?: ReactNode;
    menuVertical: boolean;
    buttonsVariant: "text" | "filled" | "elevated" | "tonal" | "outlined";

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
export interface MagnifierProps {
    imageSrc: string;
    size?: number;
    zoom?: number;
    gap?: number;
}

export interface UIKit {
    highlightColor: string;
    handleSettings: HandleSettings;
    borderRadius: number;
    menuVertical: boolean;
    showGuides: boolean;
    variant: MaterialVariant;
    buttonsVariant: ButtonsVariant;
    Toast: React.FC;
    Guides: React.FC<{ showGuides: boolean }>;
    Button: React.FC<ButtonProps>;
    Handle: React.FC<UIHandleProps>;
    WaitIndicator: React.FC<{ waiting: boolean }>;
    ButtonsContainer: React.FC<ButtonsContainerProps>;
    InnerContainer: React.FC<{
        children?: ReactNode;
        borderRadius: number;
        handleType: HandleSettings["handleType"];
    }>;
    Magnifier: React.FC<MagnifierProps>;
}

const defaultMaterialConfig: MaterialThemeConfig = {
    borderRadius: 20,
    handleWidth: 8,
    handleType: "handle",
    allAxesResize: false,
    menuVertical: false,
    showGuides: false,
    pillLength: 40,
    pillThickness: 8,
    showAnimations: true,
    variant: "tonal_spot",
    buttonsVariant: "elevated"
};

export const UIKIt: Record<string, UIKit> = {
    material: buildMaterialTheme(defaultMaterialConfig),
};

export function resolveTheme(themeName: string): UIKit {
    return UIKIt[themeName] ?? UIKIt.material;
}