import type {DescshotButtonsVariant} from "@/../src-tauri/bindings/DescshotButtonsVariant.ts";
import {useMenuPlacement} from "@/screenshot/themes/shared/useMenuPlacement.ts";
import type {ButtonsContainerProps} from "@/screenshot/themes/UIKit.ts";
import {classNames} from "@/screenshot/themes/UserDefinedUI/classNames.ts";
import {cn} from "cn";

export function UserDefinedButtonsContainer({children, menuVertical, variant}: ButtonsContainerProps & {
    variant: DescshotButtonsVariant;
}) {
    const {menuRef, style, animate} = useMenuPlacement(menuVertical, children);

    return (
        <div ref={menuRef} className={cn("absolute z-10", classNames.buttonsContainer)} style={style}>
            <div
                className={classNames.buttonsMenu}
                data-vertical={menuVertical}
                data-animate={animate}
                data-variant={variant}
            >
                {children}
            </div>
        </div>
    );
}
