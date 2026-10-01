import {InnerContainerProps} from "@/screenshot/themes/UIKit.ts";
import {useSelectionRadius} from "@/screenshot/themes/shared/useSelectionRadius.ts";

export function DescshotInnerContainer({children, borderRadius, handleType}: InnerContainerProps) {
    const radius = useSelectionRadius(borderRadius);

    const borderColor: string = handleType == "none" ?
        "var(--color-ring)"
        : "color-mix(in srgb, var(--color-border) 20%, transparent)"

    return (
        <div
            className="relative w-full h-full border-2"
            style={{
                borderRadius: radius,
                borderColor,
            }}
        >
            {children}
        </div>
    );
}
