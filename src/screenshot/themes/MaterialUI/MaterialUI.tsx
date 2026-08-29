import {Material} from "./variables.ts";
import {UIKit} from "@/screenshot/themes/UIKit.ts";
import {MaterialButton} from "@/screenshot/themes/MaterialUI/MaterialButton.tsx";
import {MaterialButtonsContainer} from "@/screenshot/themes/MaterialUI/MaterialButtonsContainer.tsx";
import {MaterialHandle} from "@/screenshot/themes/MaterialUI/MaterialHandle.tsx";
import handleType = Material.handleType;
import {MaterialInnerContainer} from "@/screenshot/themes/MaterialUI/MaterialInnerContainer.tsx";
import {MaterialOcrBoxContainer} from "@/screenshot/themes/MaterialUI/MaterialOcrBoxContainer.tsx";
import {MaterialToast} from "@/screenshot/themes/MaterialUI/MaterialToast.tsx";
import "./MaterialUI.css";


const MaterialUI: UIKit = {
        borderRadius: Material.r,
        menuVertical: Material.menuVertical,


        handleSettings: {
            handleType: handleType,
            handleWidth: Material.w,
            handleSize: Material.handleSize,
            resizeHandleStyles: Material.resizeHandleStyles,
            allAxesResize: Material.allAxesResize
        },

        // components
        Toast: MaterialToast,
        Handle: MaterialHandle,
        Button: MaterialButton,
        ButtonsContainer: MaterialButtonsContainer,
        InnerContainer: MaterialInnerContainer,
        OcrBoxContainer: MaterialOcrBoxContainer,
    }
;

export default MaterialUI;