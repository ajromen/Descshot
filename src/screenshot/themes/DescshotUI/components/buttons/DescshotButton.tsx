import {ButtonProps} from "@/screenshot/themes/UIKit.ts";
import {DescshotButtonsVariant} from "../../../../../../src-tauri/bindings/DescshotButtonsVariant.ts";
import {useKeyPressedStore} from "@/screenshot/stores/KeyPressedStore.ts";
import {Button} from "@/components/animate-ui/components/buttons/button.tsx";
import {MaterialIcon} from "@/screenshot/themes/shared/components/icon/MaterialIcon.tsx";


export function DescshotButton({
                                   onAction,
                                   buttonConfig,
                                   position,
                                   variant,
                                   menuVertical,
                                   showButtonTitles
                               }: ButtonProps & {
    variant: DescshotButtonsVariant
}) {
    const altPressed = useKeyPressedStore(state => state.altPressed);
    const action = buttonConfig.action;
    const title = buttonConfig.title;


    const icon = buttonConfig.icon;

    const handlePress = () => {

        setTimeout(() => {
        }, 300);// anim duration

        onAction(action, buttonConfig);
    };


    return (<Button
        onClick={handlePress}
        variant={variant}
        className={"relative" + menuVertical ? " flex justify-start" : ""}
        hoverScale={menuVertical ? 1.04 : undefined}
    >
        <MaterialIcon name={icon}/>

        {showButtonTitles ? title : ""}

        {altPressed && (
            <div className="absolute top-1 right-1 w-4 h-4 text-center text-accent-foreground text-xs"
                 style={{backgroundColor: "var(--accent)",}}>
                {position + 1}
            </div>
        )}
    </Button>)
}
