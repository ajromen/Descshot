import {MaterialButtonProps} from "@/screenshot/themes/MaterialUI/components/buttons/MaterialButtonProps.tsx";
import {Menu, MenuItem} from "actify";
import {MaterialIcon} from "@/screenshot/themes/shared/components/icon/MaterialIcon.tsx";
import {useKeyPressedStore} from "@/screenshot/stores/KeyPressedStore.ts";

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

export function ButtonVertical({onAction, icon, title, position, showTitle}: MaterialButtonProps) {
    const altPressed = useKeyPressedStore(state => state.altPressed);

    return <Menu style={{
        ...compactMenuVars,
    }}>
        <MenuItem onPress={() => onAction()} textValue={title}>
            <MaterialIcon name={icon}/>
            {showTitle ? title : ""}

            {altPressed && (
                <div className="absolute top-1 right-1 w-4 h-4 text-center text-white text-xs"
                     style={{backgroundColor: "var(--md-sys-color-shadow)",}}>
                    {position + 1}
                </div>
            )}
        </MenuItem>
    </Menu>
}