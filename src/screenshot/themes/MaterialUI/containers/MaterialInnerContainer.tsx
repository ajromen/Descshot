import {InnerContainerProps} from "@/screenshot/themes/UIKit.ts";
import {useSelectionRadius} from "@/screenshot/themes/shared/useSelectionRadius.ts";

export function MaterialInnerContainer({children, borderRadius, handleType}: InnerContainerProps) {
    const radius = useSelectionRadius(borderRadius);

    const borderColor: string = handleType == "none" ?
        "var(--md-sys-color-secondary)"
        : "color-mix(in srgb, var(--md-sys-color-outline) 20%, transparent)"

    return (
        <div
            className="relative w-full h-full rounded-[20px] border-2"
            style={{
                borderRadius: radius,
                borderColor,
            }}
        >
            {children}
        </div>
    );
}
