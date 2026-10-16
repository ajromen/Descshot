import React, {ReactNode} from "react";
import type {Action} from "@/../src-tauri/bindings/Action.ts";
import type {ButtonConfig} from "@/../src-tauri/bindings/ButtonConfig.ts";
import type {HandleType} from "@/../src-tauri/bindings/HandleType.ts";
import type {Corner, resizeHandleStylesType} from "@/screenshot/themes/shared/components/handles/handle.tsx";
import {SizeIndicatorProps} from "@/screenshot/themes/shared/components/SizeIndicator.tsx";
import { SizeIndicatorPosition } from "src-tauri/bindings/SizeIndicatorPosition";

export interface ButtonProps {
    onAction: (action: Action, buttonConfig: ButtonConfig) => void;
    buttonConfig: ButtonConfig;
    isLast: boolean;
    position: number;
    menuVertical: boolean;
    showButtonTitles: boolean;
}

export interface ButtonsContainerProps {
    children?: ReactNode;
    menuVertical: boolean;
}

export interface HandleSettings {
    handleType: HandleType;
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

export interface InnerContainerProps {
    children?: ReactNode;
    borderRadius: number;
    handleType: HandleType;
}

export interface WebSearchTopBarProps {
    onExit: () => void;
}

export interface UIKit {
    highlightColor: string;
    handleSettings: HandleSettings;
    borderRadius: number;
    menuVertical: boolean;
    showGuides: boolean;
    showBlurred: boolean;
    showButtonTitles: boolean;
    sizeIndicatorPosition: SizeIndicatorPosition;
    showSizeIndicator: boolean;
    Toast: React.FC;
    Guides: React.FC<{ showGuides: boolean }>;
    Button: React.FC<ButtonProps>;
    Handle: React.FC<UIHandleProps>;
    WaitIndicator: React.FC<{ waiting: boolean }>;
    ButtonsContainer: React.FC<ButtonsContainerProps>;
    InnerContainer: React.FC<InnerContainerProps>;
    Magnifier: React.FC;
    SizeIndicator: React.FC<SizeIndicatorProps>;
    WebSearchTopBar: React.FC<WebSearchTopBarProps>;
}
