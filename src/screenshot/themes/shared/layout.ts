import type {BaseThemeConfig} from "@/../src-tauri/bindings/BaseThemeConfig.ts";
import type {resizeHandleStylesType} from "@/screenshot/themes/shared/handles/handle.tsx";
import type {UIKit} from "@/screenshot/themes/UIKit.ts";

export function buildBaseKit(
    base: BaseThemeConfig,
    handleSize: number,
    resizeHandleStyles: resizeHandleStylesType,
): Pick<UIKit, "borderRadius" | "menuVertical" | "showGuides" | "handleSettings" | "showBlurred" | "showButtonTitles"> {
    return {
        borderRadius: base.borderRadius,
        menuVertical: base.menuVertical,
        showBlurred: base.blurBackground,
        showGuides: base.showGuides,
        showButtonTitles: base.showButtonTitles,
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
