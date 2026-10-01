import {UIKit} from "@/screenshot/themes/UIKit.ts";
import {MaterialButton} from "@/screenshot/themes/MaterialUI/components/buttons/MaterialButton.tsx";
import {MaterialButtonsContainer} from "@/screenshot/themes/MaterialUI/containers/MaterialButtonsContainer.tsx";
import {MaterialHandle} from "@/screenshot/themes/MaterialUI/components/MaterialHandle.tsx";
import {MaterialInnerContainer} from "@/screenshot/themes/MaterialUI/containers/MaterialInnerContainer.tsx";
import {MaterialToast} from "@/screenshot/themes/MaterialUI/components/MaterialToast.tsx";
import {MaterialThemeConfig} from "@/../src-tauri/bindings/MaterialThemeConfig.ts";
import {MaterialWaitIndicator} from "@/screenshot/themes/MaterialUI/components/MaterialLoadingIndicator.tsx";
import {MaterialMagnifier} from "@/screenshot/themes/MaterialUI/components/MaterialMagnifier.tsx";
import {Guides} from "@/screenshot/themes/shared/Guides.tsx";
import {buildBaseKit} from "@/screenshot/themes/shared/layout.ts";
import "./MaterialUI.css"

const HIGHLIGHT_COLOR = "color-mix(in srgb, var(--md-sys-color-primary), transparent 50%)";
const GUIDES_COLOR = "color-mix(in srgb, var(--md-sys-color-secondary) 20%, transparent)";

const MaterialUI = {
    Toast: MaterialToast,
    Handle: MaterialHandle,
    InnerContainer: MaterialInnerContainer,
    WaitIndicator: MaterialWaitIndicator,
    Magnifier: MaterialMagnifier,
};

export function buildMaterialTheme(config: MaterialThemeConfig): UIKit {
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
        ...MaterialUI,
        highlightColor: HIGHLIGHT_COLOR,
        Guides: (props) => <Guides {...props} color={GUIDES_COLOR}/>,
        Button: (props) => <MaterialButton {...props} variant={buttonsVariant}/>,
        ButtonsContainer: (props) => <MaterialButtonsContainer {...props} variant={buttonsVariant}/>,
    };
}
