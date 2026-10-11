import {useSelectionRadius} from "@/screenshot/themes/shared/useSelectionRadius.ts";
import type {InnerContainerProps} from "@/screenshot/themes/UIKit.ts";
import {classNames} from "@/screenshot/themes/UserDefinedUI/classNames.ts";
import {cn} from "cn";
import React from "react";

export function UserDefinedInnerContainer({children, borderRadius, handleType}: InnerContainerProps) {
    const radius = useSelectionRadius(borderRadius);

    return (
        <div
            className={cn("relative h-full w-full", classNames.innerContainer)}
            data-handle-type={handleType}
            style={{"--inner-container-radius": `${radius}px`} as React.CSSProperties}
        >
            {children}
        </div>
    );
}
