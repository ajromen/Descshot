import {MaterialIcon} from "@/screenshot/themes/MaterialUI/MaterialIcon.tsx";
import {ButtonProps} from "@/screenshot/themes/UIKit.ts";
import {Menu, Button, MenuItem} from "actify"
import React, {useState} from "react";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";

const compactMenuVars = {
    paddingBlock: "2px",

    "--md-menu-gap": "2px",
    "--md-menu-group-padding": "2px",
    "--md-menu-container-elevation": "0px",

    "--md-menu-item-top-space": "8px",
    "--md-menu-item-bottom-space": "8px",
    "--md-menu-item-leading-space": "16px",
    "--md-menu-item-trailing-space": "16px",
    "--md-menu-item-between-space": "12px",

    "--md-menu-item-one-line-container-height": "44px",

    "--md-menu-item-leading-icon-size": "20px",
    "--md-menu-item-trailing-icon-size": "20px",
} as React.CSSProperties;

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

export function MaterialButton({onAction, buttonConfig, isLast, position, menuVertical, buttonsVariant}: ButtonProps) {
    const action = buttonConfig.action;
    const title = buttonConfig.title;
    const icon = buttonConfig.icon;

    const [pressed, setPressed] = useState(false);
    const handlePress = () => {
        setPressed(true);

        setTimeout(() => {
            setPressed(false);
        }, 300);

        onAction(action, buttonConfig);
    };


    const {altPressed} = useResizableBounds();
    const colors = menuColors[buttonsVariant as keyof typeof menuColors];


    if (menuVertical) {
        return <Menu style={{
            ...compactMenuVars,
            backgroundColor: colors.backgroundColor,
            color: colors.color,
            ...(buttonsVariant === "outlined" && {
                border: "1px solid var(--md-sys-color-outline)",
            }),
            ...(buttonsVariant === "elevated" && {
                boxShadow: "var(--md-sys-elevation-level1)",
            }),
        }}>
            <MenuItem onPress={() => onAction(action, buttonConfig)} textValue={title}>
                <MaterialIcon name={icon}/>
                    {title}

                {altPressed && (
                    <div
                        className="absolute top-1 right-1 w-4 h-4 rounded-2 text-center text-white text-xs"
                        style={{
                            backgroundColor: "var(--md-sys-color-shadow)",
                        }}
                    >{position + 1}</div>
                )}
            </MenuItem>
        </Menu>
    }

    let rounding = ""
    if (position == 0) {
        rounding += " rounded-r-[20px]!"
    }
    if (isLast) {
        rounding = " rounded-l-[20px]!"
    }
    return <Button
        onPress={handlePress}
        variant={buttonsVariant}
        className={
            "relative font-light transition-[border-radius] duration-150 " +
            (pressed
                ? "rounded-[20px]!"
                : "rounded-[8px]! " + rounding)
        }
    >
        <MaterialIcon name={icon}/>
        {title}

        {altPressed && (
            <div
                className="absolute top-1 right-1 w-4 h-4 rounded-2 text-center text-white text-xs"
                style={{
                    backgroundColor: "var(--md-sys-color-shadow)",
                }}
            >{position + 1}</div>
        )}
    </Button>

}