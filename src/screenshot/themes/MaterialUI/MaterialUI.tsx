import {Material} from "./variables.ts";
import {UIKit} from "@/screenshot/themes/UIKit.ts";
import {MaterialButton} from "@/screenshot/themes/MaterialUI/MaterialButton.tsx";
import {MaterialButtonsContainer} from "@/screenshot/themes/MaterialUI/MaterialButtonsContainer.tsx";
import {MaterialHandle} from "@/screenshot/themes/MaterialUI/MaterialHandle.tsx";
import handleType = Material.handleType;

const MaterialUI: UIKit = {
        borderRadius: Material.r,
        handleSettings: {
            handleType: handleType,
            handleWidth: Material.w,
            handleSize: Material.handleSize,
            resizeHandleStyles: Material.resizeHandleStyles,
            allAxesResize: Material.allAxesResize
        },

        // components
        Handle: MaterialHandle,
        Button: MaterialButton,
        ButtonsContainer: MaterialButtonsContainer
    }
;

export default MaterialUI;