import {MaterialIcon} from "@/screenshot/themes/MaterialUI/MaterialIcon.tsx";
import {ButtonProps} from "@/screenshot/themes/UIKit.ts";
import {Material} from "@/screenshot/themes/MaterialUI/variables.ts";
import {Menu, Button, MenuItem} from "actify"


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

export function MaterialButton({onAction, isLast, icon, title, action, position}: ButtonProps) {

    if (Material.menuVertical) {
        return <Menu style={compactMenuVars}>
            <MenuItem onPress={() => onAction(action)} textValue={title}>
                <MaterialIcon name={icon}/>
                <div style={{color: "var(--md-sys-color-on-primary)"}}>
                    {title}
                </div>
            </MenuItem>
        </Menu>
    }

    let rounding = ""
    if (position == 0) {
        rounding = " rounded-l-[20px]!"
    }
    if (isLast) {
        rounding += " rounded-r-[20px]!"
    }
    return <Button onPress={() => onAction(action)} variant="filled"
                   className={"rounded-[8px]! " + rounding}>
        <MaterialIcon name={icon}/>
        {title}
    </Button>

}