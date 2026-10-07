import type {BaseThemeConfig} from "@/../src-tauri/bindings/BaseThemeConfig.ts";
import type {resizeHandleStylesType} from "@/screenshot/themes/shared/components/handles/handle.tsx";
import type {UIKit} from "@/screenshot/themes/UIKit.ts";

export function buildBaseKit(
    base: BaseThemeConfig,
    handleSize: number,
    resizeHandleStyles: resizeHandleStylesType,
): Pick<UIKit, "borderRadius" | "menuVertical" | "showGuides" | "handleSettings" | "showBlurred" | "showButtonTitles" | "showSizeIndicator" | "sizeIndicatorPosition"> {
    return {
        borderRadius: base.borderRadius,
        menuVertical: base.menuVertical,
        showBlurred: base.blurBackground,
        showGuides: base.showGuides,
        showButtonTitles: base.showButtonTitles,
        showSizeIndicator: base.sizeIndicator.show,
        sizeIndicatorPosition: base.sizeIndicator.position,
        handleSettings: {
            handleType: base.handleType,
            r: base.borderRadius,
            w: base.handleWidth,
            handleSize,
            pillLength: base.pillLength,
            pillThickness: base.pillThickness,
            resizeHandleStyles,
            allAxesResize: base.allAxesResize,
        },
    };
}
