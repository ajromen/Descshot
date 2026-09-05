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


    if (menuVertical) {
        return <Menu style={{
            ...compactMenuVars,
        }}>
            <MenuItem onPress={() => onAction(action, buttonConfig)} textValue={title}>
                <MaterialIcon name={icon}/>
                    {title}

                {altPressed && (
                    <div
                        className="absolute top-1 right-1 w-4 h-4 text-center text-white text-xs"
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
            "relative font-light transition-[border-radius] " +
            (pressed
                ? "rounded-[12px]!"
                : "rounded-[8px]! " + rounding)
        }
    >
        <MaterialIcon name={icon}/>
        {title}

        {altPressed && (
            <div
                className="absolute top-1 right-1 w-4 h-4 text-center text-white text-xs"
                style={{
                    backgroundColor: "var(--md-sys-color-shadow)",
                }}
            >{position + 1}</div>
        )}
    </Button>

}