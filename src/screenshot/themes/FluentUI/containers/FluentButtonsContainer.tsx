import {useMenuPlacement} from "@/screenshot/themes/shared/useMenuPlacement.ts";
import type {ButtonsContainerProps} from "@/screenshot/themes/UIKit.ts";

export function FluentButtonsContainer({children, menuVertical}: ButtonsContainerProps) {
    const {menuRef, style, animate} = useMenuPlacement(menuVertical, children);

    return (
        <div ref={menuRef} className="absolute z-10" style={style}>
            <div className="fluent-menu" data-vertical={menuVertical} data-animate={animate}>
                {children}
            </div>
        </div>
    );
}
