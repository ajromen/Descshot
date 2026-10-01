import {ButtonsContainerProps} from "@/screenshot/themes/UIKit.ts";
import {useMenuPlacement} from "@/screenshot/themes/shared/useMenuPlacement.ts";
import {FluentButtonsVariant} from "../../../../../src-tauri/bindings/FluentButtonsVariant.ts";

const menuColors = {
    standard: {
        backgroundColor: "var(--primary)",
        color: "var(--primary-foreground)",
    },
    accent: {
        backgroundColor: "var(--secondary)",
        color: "var(--secondary-foreground)",
    },
    outline: {
        backgroundColor: "var(--background)",
        color: "var(--foreground)",
    },
    text: {
        backgroundColor: "transparent",
        color: "var(--primary)",
    },
} as const;

export function DescshotButtonsContainer({children, menuVertical, variant,}: ButtonsContainerProps & {
    variant: FluentButtonsVariant;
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
                        animation: animate
                            ? "descshot-menu-expand-up 150ms cubic-bezier(0.2, 0, 0, 1)"
                            : "none",
                        backgroundColor: colors.backgroundColor,
                        color: colors.color,

                        ...(variant === "outline" && {
                            border: "1px solid var(--border)",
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
                    animation: animate
                        ? "descshot-menu-expand-down 150ms cubic-bezier(0.2, 0, 0, 1)"
                        : "none",
                }}
            >
                {children}
            </div>
        </div>
    );
}