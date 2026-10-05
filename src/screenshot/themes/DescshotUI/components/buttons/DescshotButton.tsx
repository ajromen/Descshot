import {ButtonProps} from "@/screenshot/themes/UIKit.ts";
import {ButtonVertical} from "@/screenshot/themes/MaterialUI/components/buttons/ButtonVertical.tsx";
import {ButtonHorizontal} from "@/screenshot/themes/DescshotUI/components/buttons/ButtonHorizontal.tsx";
import {DescshotButtonsVariant} from "../../../../../../src-tauri/bindings/DescshotButtonsVariant.ts";


export function DescshotButton({onAction, buttonConfig, isLast, position, menuVertical, variant}: ButtonProps & {
    variant: DescshotButtonsVariant
}) {
    const action = buttonConfig.action;
    const title = buttonConfig.title;
    const icon = buttonConfig.icon;

    function onActionClick() {
        onAction(action, buttonConfig);
    }

    if (menuVertical) {
        return <ButtonVertical onAction={onActionClick} icon={icon} position={position} title={title}/>
    }

    return <ButtonHorizontal onAction={onActionClick} icon={icon} position={position} title={title} isLast={isLast}
                             variant={variant}/>

}
