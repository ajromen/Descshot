import {UIKit} from "@/screenshot/themes/UIKit.ts";
import {MaterialHandle} from "@/screenshot/themes/MaterialUI/components/MaterialHandle.tsx";
import {MaterialToast} from "@/screenshot/themes/MaterialUI/components/MaterialToast.tsx";
import {MaterialWaitIndicator} from "@/screenshot/themes/MaterialUI/components/MaterialLoadingIndicator.tsx";
import {MaterialMagnifier} from "@/screenshot/themes/MaterialUI/components/MaterialMagnifier.tsx";
import {Guides} from "@/screenshot/themes/shared/Guides.tsx";
import {buildBaseKit} from "@/screenshot/themes/shared/layout.ts";
import "./DescshotUI.css"
import {DescshotThemeConfig} from "../../../../src-tauri/bindings/DescshotThemeConfig.ts";
import {FluentButton} from "@/screenshot/themes/FluentUI/components/FluentButton.tsx";
import {DescshotInnerContainer} from "@/screenshot/themes/DescshotUI/containers/DescshotInnerContainer.tsx";
import {DescshotButtonsContainer} from "@/screenshot/themes/DescshotUI/containers/DescshotButtonsContainer.tsx";

const HIGHLIGHT_COLOR = "color-mix(in srgb, var(--md-sys-color-primary), transparent 50%)";
const GUIDES_COLOR = "color-mix(in srgb, var(--md-sys-color-secondary) 20%, transparent)";

const DescshotUI = {
    Toast: MaterialToast,
    Handle: MaterialHandle,
    InnerContainer: DescshotInnerContainer,
    WaitIndicator: MaterialWaitIndicator,
    Magnifier: MaterialMagnifier,
};

export function buildDescshotTheme(config: DescshotThemeConfig): UIKit {
    const {borderRadius: r, handleWidth: w, pillLength, pillThickness, handleType, buttonsVariant} = config;
    const w2 = w / 2;
    const r2 = r / 2;
    const handleSize = r + w + 4;
    const baseHandleStyle = {width: `${handleSize}px`, height: `${handleSize}px`};

    const pillHandleStyle = {
        top: {
            position: "absolute" as const,
            width: `${pillLength}px`,
            height: `${pillThickness}px`,
            left: "50%",
            top: `${-pillThickness + 2}px`,
            transform: "translateX(-50%)"
        },
        bottom: {
            position: "absolute" as const,
            width: `${pillLength}px`,
            height: `${pillThickness}px`,
            left: "50%",
            bottom: `${-pillThickness + 2}px`,
            transform: "translateX(-50%)"
        },
        left: {
            position: "absolute" as const,
            width: `${pillThickness}px`,
            height: `${pillLength}px`,
            top: "50%",
            left: `${-pillThickness + 2}px`,
            transform: "translateY(-50%)"
        },
        right: {
            position: "absolute" as const,
            width: `${pillThickness}px`,
            height: `${pillLength}px`,
            top: "50%",
            right: `${-pillThickness + 2}px`,
            transform: "translateY(-50%)"
        },
    };

    const pillResizeHandleStyles = {
        topLeft: {...baseHandleStyle, transform: `translate(${w2}px, ${w2}px)`},
        topRight: {...baseHandleStyle, transform: `translate(-${w2}px, ${w2}px)`},
        bottomLeft: {...baseHandleStyle, transform: `translate(${w2}px, -${w2}px)`},
        bottomRight: {...baseHandleStyle, transform: `translate(-${w2}px, -${w2}px)`},
        ...pillHandleStyle,
    };

    const circleResizeHandleStyles = {
        topLeft: {...baseHandleStyle, transform: `translate(${r2 - 5}px, ${r2 - 5}px)`},
        topRight: {...baseHandleStyle, transform: `translate(0px, ${r2 - 5}px)`},
        bottomLeft: {...baseHandleStyle, transform: `translate(${r2 - 5}px, 0px)`},
        bottomRight: {...baseHandleStyle, transform: `translate(0px, 0px)`},
        ...pillHandleStyle,
    };

    const resizeHandleStyles = handleType === "circle" ? circleResizeHandleStyles : pillResizeHandleStyles;

    return {
        ...buildBaseKit(config, handleSize, resizeHandleStyles),
        ...DescshotUI,
        highlightColor: HIGHLIGHT_COLOR,
        Guides: (props) => <Guides {...props} color={GUIDES_COLOR}/>,
        Button: (props) => <FluentButton {...props} variant={buttonsVariant}/>,
        ButtonsContainer: (props) => <DescshotButtonsContainer {...props} variant={buttonsVariant}/>,
    };
}
