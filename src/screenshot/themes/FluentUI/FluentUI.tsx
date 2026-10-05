import type {FluentThemeConfig} from "@/../src-tauri/bindings/FluentThemeConfig.ts";
import {FluentButton} from "@/screenshot/themes/FluentUI/components/FluentButton.tsx";
import {FluentMagnifier} from "@/screenshot/themes/FluentUI/components/FluentMagnifier.tsx";
import {FluentToast} from "@/screenshot/themes/FluentUI/components/FluentToast.tsx";
import {FluentWaitIndicator} from "@/screenshot/themes/FluentUI/components/FluentWaitIndicator.tsx";
import {FluentButtonsContainer} from "@/screenshot/themes/FluentUI/containers/FluentButtonsContainer.tsx";
import {FluentInnerContainer} from "@/screenshot/themes/FluentUI/containers/FluentInnerContainer.tsx";
import {Guides} from "@/screenshot/themes/shared/Guides.tsx";
import {buildBaseKit} from "@/screenshot/themes/shared/layout.ts";
import {SharedHandle} from "@/screenshot/themes/shared/handles/SharedHandle.tsx";
import type {UIKit} from "@/screenshot/themes/UIKit.ts";
import "./FluentUI.css";
import {buildHandleLayout} from "@/screenshot/themes/shared/handles/layout.tsx";

const GUIDES_COLOR = "color-mix(in srgb, var(--fluent-accent) 40%, transparent)";
const HIGHLIGHT_COLOR = "color-mix(in srgb, var(--fluent-accent), transparent 50%)";
const HANDLE_COLOR =  "var(--fluent-handle-fill)"

const FluentUI = {
    Toast: FluentToast,
    InnerContainer: FluentInnerContainer,
    ButtonsContainer: FluentButtonsContainer,
    WaitIndicator: FluentWaitIndicator,
    Magnifier: FluentMagnifier,
};

export function buildFluentTheme(config: FluentThemeConfig): UIKit {
    const {buttonsVariant} = config;
    const {handleSize, resizeHandleStyles} = buildHandleLayout(config);

    return {
        ...buildBaseKit(config, handleSize, resizeHandleStyles),
        ...FluentUI,
        highlightColor: HIGHLIGHT_COLOR,
        Guides: (props) => <Guides {...props} color={GUIDES_COLOR}/>,
        Button: (props) => <FluentButton {...props} variant={buttonsVariant}/>,
        Handle: (props) => <SharedHandle {...props} color={HANDLE_COLOR}/>,
    };
}