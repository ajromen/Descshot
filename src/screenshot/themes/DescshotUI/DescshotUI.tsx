import {UIKit} from "@/screenshot/themes/UIKit.ts";
import {MaterialToast} from "@/screenshot/themes/MaterialUI/components/MaterialToast.tsx";
import {MaterialWaitIndicator} from "@/screenshot/themes/MaterialUI/components/MaterialLoadingIndicator.tsx";
import {Guides} from "@/screenshot/themes/shared/Guides.tsx";
import {buildBaseKit} from "@/screenshot/themes/shared/layout.ts";
import "@/App.css"
import "./DescshotUI.css"
import {DescshotThemeConfig} from "../../../../src-tauri/bindings/DescshotThemeConfig.ts";
import {FluentButton} from "@/screenshot/themes/FluentUI/components/FluentButton.tsx";
import {DescshotInnerContainer} from "@/screenshot/themes/DescshotUI/containers/DescshotInnerContainer.tsx";
import {DescshotButtonsContainer} from "@/screenshot/themes/DescshotUI/containers/DescshotButtonsContainer.tsx";
import {DescshotHandle} from "@/screenshot/themes/DescshotUI/components/DescshotHandle.tsx";
import {anchorCorners} from "@/screenshot/themes/shared/handle.tsx";
import {DescshotMagnifier} from "@/screenshot/themes/DescshotUI/components/DescshotMagnifier.tsx";

const GUIDES_COLOR = "color-mix(in srgb, var(--color-primary) 20%, transparent)";
const HIGHLIGHT_COLOR = "color-mix(in srgb, var(--descshot-accent), transparent 50%)";

const DescshotUI = {
    Toast: MaterialToast,
    Handle: DescshotHandle,
    InnerContainer: DescshotInnerContainer,
    WaitIndicator: MaterialWaitIndicator,
    Magnifier: DescshotMagnifier,
};


const OFF = 12;
const RND_HANDLE_OVERHANG = 10;

export function buildDescshotTheme(config: DescshotThemeConfig): UIKit {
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
        ...DescshotUI,
        Guides: (props) => <Guides {...props} color={GUIDES_COLOR}/>,
        Button: (props) => <FluentButton {...props} variant={buttonsVariant}/>,
        ButtonsContainer: (props) => <DescshotButtonsContainer {...props} variant={buttonsVariant}/>
    };
}
