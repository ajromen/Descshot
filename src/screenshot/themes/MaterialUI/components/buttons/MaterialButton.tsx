import {ButtonProps} from "@/screenshot/themes/UIKit.ts";
import type {ButtonsVariant} from "@/../src-tauri/bindings/ButtonsVariant.ts";
import {ButtonVertical} from "@/screenshot/themes/MaterialUI/components/buttons/ButtonVertical.tsx";
import {ButtonHorizontal} from "@/screenshot/themes/MaterialUI/components/buttons/ButtonHorizontal.tsx";


export function MaterialButton({onAction, buttonConfig, isLast, position, menuVertical, variant, showButtonTitles}: ButtonProps & {
    variant: ButtonsVariant
}) {
    const action = buttonConfig.action;
    const title = buttonConfig.title;
    const icon = buttonConfig.icon;

    function onActionClick() {
        onAction(action, buttonConfig);
    }

    if (menuVertical) {
        return <ButtonVertical onAction={onActionClick} icon={icon} position={position} title={title} showTitle={showButtonTitles}/>
    }

    return <ButtonHorizontal onAction={onActionClick} icon={icon} position={position} title={title} isLast={isLast}
                             variant={variant} showTitle={showButtonTitles}/>

}
