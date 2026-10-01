import {useSelectionRadius} from "@/screenshot/themes/shared/useSelectionRadius.ts";
import type {InnerContainerProps} from "@/screenshot/themes/UIKit.ts";

export function FluentInnerContainer({children, borderRadius}: InnerContainerProps) {
    const radius = useSelectionRadius(borderRadius);

    return (
        <div className="fluent-selection relative h-full w-full" style={{borderRadius: radius}}>
            {children}
        </div>
    );
}
