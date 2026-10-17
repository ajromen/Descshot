import type {UserDefinedThemeConfig} from "@/../src-tauri/bindings/UserDefinedThemeConfig.ts";
import {Guides} from "@/screenshot/themes/shared/components/Guides.tsx";
import {SharedHandle} from "@/screenshot/themes/shared/components/handles/SharedHandle.tsx";
import {buildHandleLayout} from "@/screenshot/themes/shared/components/handles/layout.tsx";
import {SizeIndicator} from "@/screenshot/themes/shared/components/SizeIndicator.tsx";
import {buildBaseKit} from "@/screenshot/themes/shared/layout.ts";
import type {UIKit} from "@/screenshot/themes/UIKit.ts";
import {classNames} from "@/screenshot/themes/UserDefinedUI/classNames.ts";
import {UserDefinedButton} from "@/screenshot/themes/UserDefinedUI/components/UserDefinedButton.tsx";
import {UserDefinedDefaultMessage} from "@/screenshot/themes/UserDefinedUI/components/UserDefinedDefaultMessage.tsx";
import {UserDefinedMagnifier} from "@/screenshot/themes/UserDefinedUI/components/UserDefinedMagnifier.tsx";
import {UserDefinedToast} from "@/screenshot/themes/UserDefinedUI/components/UserDefinedToast.tsx";
import {UserDefinedWaitIndicator} from "@/screenshot/themes/UserDefinedUI/components/UserDefinedWaitIndicator.tsx";
import {UserDefinedButtonsContainer} from "@/screenshot/themes/UserDefinedUI/containers/UserDefinedButtonsContainer.tsx";
import {UserDefinedInnerContainer} from "@/screenshot/themes/UserDefinedUI/containers/UserDefinedInnerContainer.tsx";
import {UserDefinedWebSearchTopBar} from "@/screenshot/themes/UserDefinedUI/components/UserDefinedWebSearchTopBar.tsx";

const HIGHLIGHT_COLOR = "var(--highlight-color, color-mix(in srgb, var(--primary), transparent 50%))";
const HANDLE_COLOR = "var(--handle-color, var(--handle-primary))";

const UserDefinedUI = {
    InnerContainer: UserDefinedInnerContainer,
    Magnifier: UserDefinedMagnifier,
    WaitIndicator: UserDefinedWaitIndicator,
    WebSearchTopBar: UserDefinedWebSearchTopBar
};

export function buildUserDefinedTheme(config: UserDefinedThemeConfig): UIKit {
    const {buttonsVariant, showDefaultMessage} = config;
    const {handleSize, resizeHandleStyles} = buildHandleLayout(config);

    return {
        highlightColor: HIGHLIGHT_COLOR,
        ...buildBaseKit(config, handleSize, resizeHandleStyles),
        ...UserDefinedUI,
        Toast: () => (
            <>
                <UserDefinedToast/>
                {showDefaultMessage && <UserDefinedDefaultMessage/>}
            </>
        ),
        Guides: (props) => <Guides {...props} lineClassName={classNames.guideLine}/>,
        Button: (props) => <UserDefinedButton {...props} variant={buttonsVariant}/>,
        ButtonsContainer: (props) => <UserDefinedButtonsContainer {...props} variant={buttonsVariant}/>,
        Handle: (props) => <SharedHandle {...props} color={HANDLE_COLOR}/>,
        SizeIndicator: (props) => (
            <SizeIndicator {...props} className={classNames.sizeIndicator}
                           showLocation={config.sizeIndicator.show_location}/>
        ),
    };
}
