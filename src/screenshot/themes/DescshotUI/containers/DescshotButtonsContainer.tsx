import {ButtonsContainerProps} from "@/screenshot/themes/UIKit.ts";
import {useMenuPlacement} from "@/screenshot/themes/shared/useMenuPlacement.ts";
import {DescshotButtonsVariant} from "../../../../../src-tauri/bindings/DescshotButtonsVariant.ts";

import {CSSProperties} from "react";

type MenuColors = Pick<CSSProperties, "backgroundColor" | "color">;

const menuColors: Record<DescshotButtonsVariant, MenuColors> = {
    default: {
        backgroundColor: "var(--foreground)",
        color: "var(--background)",
    },
    secondary: {
        backgroundColor: "var(--secondary)",
        color: "var(--secondary-foreground)",
    },
    link: {
        backgroundColor: "var(--background)",
        color: "var(--foreground)",
    },
    ghost: {
        backgroundColor: "transparent",
        color: "var(--primary)",
    },
    outline: {
        backgroundColor: "transparent",
        color: "var(--primary)",
    },
    destructive: {
        backgroundColor: "transparent",
        color: "var(--primary)",
    }, accent: {
        backgroundColor: "transparent",
        color: "var(--primary)",
    },
};

export function DescshotButtonsContainer({children, menuVertical, variant,}: ButtonsContainerProps & {
    variant: DescshotButtonsVariant;
}) {
    const {menuRef, style, animate} = useMenuPlacement(menuVertical, children);
    const colors = menuColors[variant];

    if (menuVertical) {
        return (
            <div ref={menuRef} className="absolute z-10" style={style}>
                <div
                    className="rounded-[12px] flex flex-col gap-1 p-0.5 shadow-md"
                    style={{
                        transformOrigin: "bottom center",
                        animation: animate
                            ? "descshot-menu-expand-up 150ms cubic-bezier(0.2, 0, 0, 1)"
                            : "none",
                        backgroundColor: colors.backgroundColor,
                        color: colors.color,

                        ...(variant === "outline" && {
                            border: "1px solid var(--border)",
                        }),
                    }}>
                    {children}
                </div>
            </div>
        );
    }

    return (
        <div ref={menuRef} className="absolute z-10  " style={style}>
            <div
                className="flex items-center gap-1"
                style={{
                    transformOrigin: "top center",
                    animation: animate
                        ? "descshot-menu-expand-down 150ms cubic-bezier(0.2, 0, 0, 1)"
                        : "none",
                }}>
                {children}
            </div>
        </div>
    );
}