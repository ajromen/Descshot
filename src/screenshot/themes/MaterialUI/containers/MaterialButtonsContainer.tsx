import {ButtonsContainerProps} from "@/screenshot/themes/UIKit.ts";
import type {ButtonsVariant} from "@/../src-tauri/bindings/ButtonsVariant.ts";
import {useMenuPlacement} from "@/screenshot/themes/shared/useMenuPlacement.ts";

const menuColors = {
    filled: {
        backgroundColor: "var(--md-sys-color-primary)",
        color: "var(--md-sys-color-on-primary)",
    },
    tonal: {
        backgroundColor: "var(--md-sys-color-secondary-container)",
        color: "var(--md-sys-color-on-secondary-container)",
    },
    outlined: {
        backgroundColor: "var(--md-sys-color-surface)",
        color: "var(--md-sys-color-on-surface)",
    },
    text: {
        backgroundColor: "transparent",
        color: "var(--md-sys-color-primary)",
    },
    elevated: {
        backgroundColor: "var(--md-sys-color-surface-container-low)",
        color: "var(--md-sys-color-primary)",
    },
} as const;


export function MaterialButtonsContainer({children, menuVertical, variant}: ButtonsContainerProps & {
    variant: ButtonsVariant
}) {
    const {menuRef, style, animate} = useMenuPlacement(menuVertical, children);
    const colors = menuColors[variant];

    if (menuVertical) {
        return (
            <div ref={menuRef} className="absolute z-10" style={style}>
                <div
                    className="rounded-[16px]"
                    style={{
                        transformOrigin: "bottom center",
                        animation: animate ? "material-menu-expand-up 150ms cubic-bezier(0.2, 0, 0, 1)" : "none",
                        backgroundColor: colors.backgroundColor,
                        color: colors.color,
                        ...(variant === "outlined" && {
                            border: "1px solid var(--md-sys-color-outline)",
                        }),
                        ...(variant === "elevated" && {
                            boxShadow: "var(--md-sys-elevation-level1)",
                        }),
                    }}
                >
                    {children}
                </div>
            </div>
        );
    }

    return (
        <div ref={menuRef} className="absolute z-10 rounded-full font-light" style={style}>
            <div
                className="flex items-center gap-0.5 py-2"
                style={{
                    transformOrigin: "top center",
                    animation: animate ? "material-menu-expand-down 150ms cubic-bezier(0.2, 0, 0, 1)" : "none"
                }}
            >
                {children}
            </div>
        </div>
    );
}
