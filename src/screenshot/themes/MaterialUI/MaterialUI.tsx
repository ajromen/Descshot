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
import {anchorCorners} from "@/screenshot/themes/shared/handle.tsx";

const HIGHLIGHT_COLOR = "color-mix(in srgb, var(--md-sys-color-primary), transparent 50%)";
const GUIDES_COLOR = "color-mix(in srgb, var(--md-sys-color-secondary) 20%, transparent)";

const MaterialUI = {
    Toast: MaterialToast,
    Handle: MaterialHandle,
    InnerContainer: MaterialInnerContainer,
    WaitIndicator: MaterialWaitIndicator,
    Magnifier: MaterialMagnifier,
};

const OFF = 12;
const RND_HANDLE_OVERHANG = 10;

export function buildMaterialTheme(config: MaterialThemeConfig): UIKit {
    const {borderRadius: r, handleWidth: w, pillLength, pillThickness, handleType, buttonsVariant} = config;
    const handleSize = r + w + 4;
    const pillOffset = OFF - w - RND_HANDLE_OVERHANG;

    const arcCenterInset = w / 2 + 4;
    const circleOffset = r - (handleSize - arcCenterInset);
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


    const resizeHandleStyles = {
        ...anchorCorners(handleSize, handleType === "circle" ? circleOffset : pillOffset),
        ...pillHandleStyle,
    };

    return {
        highlightColor: HIGHLIGHT_COLOR,
        ...buildBaseKit(config, handleSize, resizeHandleStyles),
        ...MaterialUI,
        Guides: (props) => <Guides {...props} color={GUIDES_COLOR}/>,
        Button: (props) => <MaterialButton {...props} variant={buttonsVariant}/>,
        ButtonsContainer: (props) => <MaterialButtonsContainer {...props} variant={buttonsVariant}/>
    };
}
