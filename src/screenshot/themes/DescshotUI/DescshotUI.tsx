import {DescshotInnerContainer} from "@/screenshot/themes/DescshotUI/containers/DescshotInnerContainer.tsx";
import {MaterialWaitIndicator} from "@/screenshot/themes/shared/components/MaterialLoadingIndicator.tsx";
import {DescshotMagnifier} from "@/screenshot/themes/DescshotUI/components/DescshotMagnifier.tsx";
import {DescshotThemeConfig} from "../../../../src-tauri/bindings/DescshotThemeConfig.ts";
import {UIKit} from "@/screenshot/themes/UIKit.ts";
import {buildBaseKit} from "@/screenshot/themes/shared/layout.ts";
import {Guides} from "@/screenshot/themes/shared/components/Guides.tsx";
import {DescshotButtonsContainer} from "@/screenshot/themes/DescshotUI/containers/DescshotButtonsContainer.tsx";
import {buildHandleLayout} from "@/screenshot/themes/shared/components/handles/layout.tsx";
import {SharedHandle} from "@/screenshot/themes/shared/components/handles/SharedHandle.tsx";
import {DescshotButton} from "@/screenshot/themes/DescshotUI/components/buttons/DescshotButton.tsx";
import {DescshotToast} from "@/screenshot/themes/DescshotUI/components/DescshotToast.tsx";
import "./DescshotUI.css"
import {SizeIndicator} from "@/screenshot/themes/shared/components/SizeIndicator.tsx";
import {MaterialWebSearchTopBar} from "@/screenshot/themes/MaterialUI/components/MaterialWebSearchTopBar.tsx";

const DescshotUI = {
    Toast: DescshotToast,
    InnerContainer: DescshotInnerContainer,
    Magnifier: DescshotMagnifier,
    WebSearchTopBar: MaterialWebSearchTopBar
};

const GUIDES_COLOR = "color-mix(in srgb, var(--color-primary) 20%, transparent)";
const HIGHLIGHT_COLOR = "color-mix(in srgb, var(--primary), transparent 50%)";
const HANDLE_COLOR = "color-mix(in srgb, var(--handle-primary) 90%, transparent)";

export function buildDescshotTheme(config: DescshotThemeConfig): UIKit {
    const {buttonsVariant} = config;
    const {handleSize, resizeHandleStyles} = buildHandleLayout(config);

    return {
        highlightColor: HIGHLIGHT_COLOR,
        ...buildBaseKit(config, handleSize, resizeHandleStyles),
        ...DescshotUI,
        Guides: (props) => <Guides {...props} color={GUIDES_COLOR}/>,
        Button: (props) => <DescshotButton {...props} variant={buttonsVariant}/>,
        Handle: (props) => <SharedHandle {...props} color={HANDLE_COLOR}/>,
        ButtonsContainer: (props) => <DescshotButtonsContainer {...props} variant={buttonsVariant}/>,
        WaitIndicator: (props) => <MaterialWaitIndicator {...props} color="--color-primary"/>,
        SizeIndicator: (props) => <SizeIndicator {...props} style={{
            backgroundColor: "var(--color-foreground)",
            color: "var(--color-background)",
            borderRadius: "8px",
            padding: "4px 6px",
            minWidth: "90px",
        }} showLocation={config.sizeIndicator.show_location}/>,
    };
}