import {UIKit} from "@/screenshot/themes/UIKit.ts";
import {MaterialButton} from "@/screenshot/themes/MaterialUI/components/buttons/MaterialButton.tsx";
import {MaterialButtonsContainer} from "@/screenshot/themes/MaterialUI/containers/MaterialButtonsContainer.tsx";
import {MaterialInnerContainer} from "@/screenshot/themes/MaterialUI/containers/MaterialInnerContainer.tsx";
import {MaterialToast} from "@/screenshot/themes/MaterialUI/components/MaterialToast.tsx";
import {MaterialThemeConfig} from "@/../src-tauri/bindings/MaterialThemeConfig.ts";
import {MaterialWaitIndicator} from "@/screenshot/themes/MaterialUI/components/MaterialLoadingIndicator.tsx";
import {MaterialMagnifier} from "@/screenshot/themes/MaterialUI/components/MaterialMagnifier.tsx";
import {Guides} from "@/screenshot/themes/shared/Guides.tsx";
import {buildBaseKit} from "@/screenshot/themes/shared/layout.ts";
import "./MaterialUI.css"
import {SharedHandle} from "@/screenshot/themes/shared/handles/SharedHandle.tsx";
import {buildHandleLayout} from "@/screenshot/themes/shared/handles/layout.tsx";

const HIGHLIGHT_COLOR = "color-mix(in srgb, var(--md-sys-color-primary), transparent 50%)";
const GUIDES_COLOR = "color-mix(in srgb, var(--md-sys-color-secondary) 20%, transparent)";
const HANDLE_COLOR = "var(--md-sys-color-secondary)";


const MaterialUI = {
    Toast: MaterialToast,
    InnerContainer: MaterialInnerContainer,
    WaitIndicator: MaterialWaitIndicator,
    Magnifier: MaterialMagnifier,
};


export function buildMaterialTheme(config: MaterialThemeConfig): UIKit {
    const {buttonsVariant} = config;
    const {handleSize, resizeHandleStyles} = buildHandleLayout(config);

    return {
        ...buildBaseKit(config, handleSize, resizeHandleStyles),
        ...MaterialUI,
        highlightColor: HIGHLIGHT_COLOR,
        Guides: (props) => <Guides {...props} color={GUIDES_COLOR}/>,
        Button: (props) => <MaterialButton {...props} variant={buttonsVariant}/>,
        ButtonsContainer: (props) => <MaterialButtonsContainer {...props} variant={buttonsVariant}/>,
        Handle: (props) => <SharedHandle {...props} color={HANDLE_COLOR}/>,
    };
}