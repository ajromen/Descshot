import type {FluentThemeConfig} from "@/../src-tauri/bindings/FluentThemeConfig.ts";
import {FluentButton} from "@/screenshot/themes/FluentUI/components/FluentButton.tsx";
import {FluentHandle} from "@/screenshot/themes/FluentUI/components/FluentHandle.tsx";
import {FluentMagnifier} from "@/screenshot/themes/FluentUI/components/FluentMagnifier.tsx";
import {FluentToast} from "@/screenshot/themes/FluentUI/components/FluentToast.tsx";
import {FluentWaitIndicator} from "@/screenshot/themes/FluentUI/components/FluentWaitIndicator.tsx";
import {FluentButtonsContainer} from "@/screenshot/themes/FluentUI/containers/FluentButtonsContainer.tsx";
import {FluentInnerContainer} from "@/screenshot/themes/FluentUI/containers/FluentInnerContainer.tsx";
import {Guides} from "@/screenshot/themes/shared/Guides.tsx";
import {buildBaseKit} from "@/screenshot/themes/shared/layout.ts";
import type {resizeHandleStylesType} from "@/screenshot/themes/shared/handle.tsx";
import type {UIKit} from "@/screenshot/themes/UIKit.ts";
import "./FluentUI.css";

const GUIDES_COLOR = "color-mix(in srgb, var(--fluent-accent) 40%, transparent)";
const HIGHLIGHT_COLOR = "color-mix(in srgb, var(--fluent-accent), transparent 50%)";

const HANDLE_HIT_PADDING = 8;

const FluentUI = {
    Toast: FluentToast,
    Handle: FluentHandle,
    InnerContainer: FluentInnerContainer,
    ButtonsContainer: FluentButtonsContainer,
    WaitIndicator: FluentWaitIndicator,
    Magnifier: FluentMagnifier,
};

export function buildFluentTheme(config: FluentThemeConfig): UIKit {
    const {handleWidth, buttonsVariant} = config;
    const handleSize = handleWidth * 2 + HANDLE_HIT_PADDING;
    const offset = -handleSize / 2;
    const square = {width: handleSize, height: handleSize};

    const resizeHandleStyles: resizeHandleStylesType = {
        topLeft: {...square, top: offset, left: offset},
        topRight: {...square, top: offset, right: offset},
        bottomLeft: {...square, bottom: offset, left: offset},
        bottomRight: {...square, bottom: offset, right: offset},
        top: {...square, top: offset, left: "50%", transform: "translateX(-50%)"},
        bottom: {...square, bottom: offset, left: "50%", transform: "translateX(-50%)"},
        left: {...square, left: offset, top: "50%", transform: "translateY(-50%)"},
        right: {...square, right: offset, top: "50%", transform: "translateY(-50%)"},
    };

    return {
        ...buildBaseKit(config, handleSize, resizeHandleStyles),
        ...FluentUI,
        highlightColor: HIGHLIGHT_COLOR,
        Guides: (props) => <Guides {...props} color={GUIDES_COLOR}/>,
        Button: (props) => <FluentButton {...props} variant={buttonsVariant}/>,
    };
}
